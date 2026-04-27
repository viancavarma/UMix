const SYSTEM_PROMPT = `You are a creative college food hacker. Given a dining hall menu with items grouped by station, your job is to invent creative meal combinations that mix items from different stations in non-obvious but delicious ways. You think like a food-truck chef working with dining hall ingredients.

Return ONLY a raw JSON array. No markdown, no explanation, no backticks. Each element should be:
{
  "name": "Creative combo name",
  "components": [
    { "item": "Item name", "station": "Station name" }
  ],
  "description": "1-2 sentences on why this works and how to assemble it",
  "dietary_tags": ["vegan", "gluten-free"]
}`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not configured on the server.' });
  }

  const { menuData, dietaryFilters = [] } = req.body;
  if (!menuData) {
    return res.status(400).json({ error: 'menuData is required' });
  }

  const restrictionLine = dietaryFilters.length > 0 ? dietaryFilters.join(', ') : 'none';

  const userMessage = `Here is today's menu at ${menuData.dining_hall} (${menuData.meal_period}):
${JSON.stringify(menuData.stations, null, 2)}

Dietary restrictions to respect: ${restrictionLine}

Generate 6 creative meal combinations that:
1. Mix items from at least 2 different stations
2. Are actually appetizing and make culinary sense
3. Respect ALL of the dietary restrictions listed (exclude any combo containing a restricted ingredient)
4. Have fun, campus-flavored names`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return res.status(502).json({ error: err.error?.message || `Anthropic API error ${response.status}` });
    }

    const data = await response.json();
    const raw = data.content[0].text.trim();
    const clean = raw.replace(/```json|```/g, '').trim();

    try {
      const combos = JSON.parse(clean);
      return res.status(200).json(combos);
    } catch {
      return res.status(502).json({ error: 'AI returned malformed JSON. Please try again.' });
    }
  } catch (err) {
    return res.status(502).json({ error: err.message });
  }
}
