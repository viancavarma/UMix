import * as cheerio from 'cheerio';

const DINING_URLS = {
  hampshire: 'https://www.umassdining.com/locations-menus/hampshire/menu',
  berkshire: 'https://www.umassdining.com/locations-menus/berkshire/menu',
  franklin:  'https://www.umassdining.com/locations-menus/franklin/menu',
  worcester: 'https://www.umassdining.com/locations-menus/worcester/menu',
};

const HALL_NAMES = {
  hampshire: 'Hampshire',
  berkshire:  'Berkshire',
  franklin:   'Franklin',
  worcester:  'Worcester',
};

// Positive dietary attributes from icon filenames
const ICON_TAGS = {
  'icon-vegan':   ['vegan', 'vegetarian'],
  'icon-veg':     ['vegetarian'],
  'icon-hal':     ['halal'],
  'icon-kos':     ['kosher'],
};

// Allergen icons — items containing these are NOT free of that allergen
const ALLERGEN_ICONS = {
  'icon-cr-a': 'peanuts',
  'icon-cr-b': 'tree-nuts',
  'icon-cr-c': 'dairy',
  'icon-cr-d': 'eggs',
  'icon-cr-e': 'gluten',
  'icon-cr-f': 'fish',
  'icon-cr-g': 'shellfish',
  'icon-cr-h': 'soy',
};

function getMealPeriodFromTime() {
  const hour = new Date().getUTCHours() - 4; // EDT offset
  if (hour >= 7 && hour < 11)  return 'breakfast';
  if (hour >= 11 && hour < 16) return 'lunch';
  if (hour >= 16 && hour < 21) return 'dinner';
  return 'lunch';
}

function extractIconKeys(imgTags) {
  const keys = [];
  imgTags.each((_, img) => {
    const src = img.attribs?.src || '';
    const match = src.match(/icon-[\w-]+/);
    if (match) keys.push(match[0]);
  });
  return keys;
}

function buildDietaryTags(iconKeys, allAllergenIconKeys) {
  const tags = new Set();
  const allergensPresentOnItem = new Set();

  for (const key of iconKeys) {
    if (ICON_TAGS[key]) ICON_TAGS[key].forEach(t => tags.add(t));
    if (ALLERGEN_ICONS[key]) allergensPresentOnItem.add(key);
  }

  // Derive "free-from" tags only when the full allergen icon set is known
  // (i.e., the page uses them consistently)
  if (allAllergenIconKeys.size > 0) {
    if (!allergensPresentOnItem.has('icon-cr-e')) tags.add('gluten-free');
    if (!allergensPresentOnItem.has('icon-cr-c')) tags.add('dairy-free');
    if (!allergensPresentOnItem.has('icon-cr-a') && !allergensPresentOnItem.has('icon-cr-b')) {
      tags.add('nut-free');
    }
  }

  return [...tags];
}

function parseMenu($, targetMeal, hallName, date) {
  const stations = [];
  let inTargetMeal = false;
  let currentStation = null;

  // Collect all allergen icon keys used anywhere on the page to determine
  // whether the page tags allergens consistently
  const allAllergenIconKeys = new Set();
  $('img').each((_, img) => {
    const src = img.attribs?.src || '';
    const match = src.match(/icon-cr-[a-h]/);
    if (match) allAllergenIconKeys.add(match[0]);
  });

  // Walk the DOM sequentially — h2 = meal period, h3 = station, li = item
  $('h2, h3, li').each((_, el) => {
    const tag = el.tagName.toLowerCase();
    const $el = $(el);

    if (tag === 'h2') {
      const text = $el.text().trim().toLowerCase();
      const mealNormalized = targetMeal.toLowerCase().replace(/-/g, ' ');
      inTargetMeal = text.includes(mealNormalized);
      currentStation = null;
      return;
    }

    if (!inTargetMeal) return;

    if (tag === 'h3') {
      if (currentStation && currentStation.items.length > 0) {
        stations.push(currentStation);
      }
      currentStation = { name: $el.text().trim(), items: [] };
      return;
    }

    if (tag === 'li' && currentStation) {
      // Clone so we can extract text without img alt text polluting the name
      const $clone = $el.clone();
      $clone.find('img').remove();
      const name = $clone.text().trim();
      if (!name) return;

      const imgTags = $el.find('img');
      const iconKeys = extractIconKeys(imgTags);
      const dietary_tags = buildDietaryTags(iconKeys, allAllergenIconKeys);

      currentStation.items.push({ name, dietary_tags, description: '' });
    }
  });

  // Flush last station
  if (currentStation && currentStation.items.length > 0) {
    stations.push(currentStation);
  }

  return {
    dining_hall: hallName,
    meal_period: targetMeal.charAt(0).toUpperCase() + targetMeal.slice(1),
    date,
    stations,
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const location = (req.query?.location || '').toLowerCase();
  const meal     = (req.query?.meal || getMealPeriodFromTime()).toLowerCase();

  if (!DINING_URLS[location]) {
    return res.status(400).json({ error: `Unknown location: ${location}` });
  }

  const url      = DINING_URLS[location];
  const hallName = HALL_NAMES[location];
  const date     = new Date().toISOString().split('T')[0];

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache',
        'Referer': 'https://www.umassdining.com/',
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) throw new Error(`UMass dining returned ${response.status}`);

    const html = await response.text();
    const $ = cheerio.load(html);
    const menu = parseMenu($, meal, hallName, date);

    if (menu.stations.length === 0) {
      return res.status(200).json({
        ...menu,
        _noMenuForPeriod: true,
        message: `No menu found for ${meal} at ${hallName} today.`,
      });
    }

    return res.status(200).json(menu);
  } catch (err) {
    return res.status(502).json({ error: err.message });
  }
}
