import mockMenu from '../data/mockMenu.json';
import { getCurrentMealPeriod } from '../utils/mealPeriod';

const HALL_NAMES = {
  hampshire: 'Hampshire',
  berkshire:  'Berkshire',
  franklin:   'Franklin',
  worcester:  'Worcester',
};

export async function fetchMenu(location, meal = null) {
  const mealPeriod = meal || getCurrentMealPeriod();
  const today      = new Date().toISOString().split('T')[0];

  try {
    const url = `/api/menu?location=${encodeURIComponent(location)}&meal=${encodeURIComponent(mealPeriod)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) });

    if (!res.ok) throw new Error(`Menu API responded ${res.status}`);

    const json = await res.json();

    if (json.error) throw new Error(json.error);

    // Fall back to mock if the scrape returned no usable items
    const hasItems = json.stations?.some(s => s.items?.length > 0);
    if (!hasItems) throw new Error('No menu items found for this period');

    return json;
  } catch (err) {
    console.warn('Menu API unavailable, using mock data:', err.message);
    return {
      ...mockMenu,
      dining_hall: HALL_NAMES[location] || location,
      meal_period: capitalize(mealPeriod),
      date: today,
      _usingMock: true,
    };
  }
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
