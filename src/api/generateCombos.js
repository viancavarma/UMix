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

export async function generateCombos(menuData, dietaryFilters = []) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('API key not configured. Add VITE_ANTHROPIC_API_KEY to your .env file.');
  }

  const restrictionLine = dietaryFilters.length > 0
    ? dietaryFilters.join(', ')
    : 'none';

  const userMessage = `Here is today's menu at ${menuData.dining_hall} (${menuData.meal_period}):
${JSON.stringify(menuData.stations, null, 2)}

Dietary restrictions to respect: ${restrictionLine}

Generate 6 creative meal combinations that:
1. Mix items from at least 2 different stations
2. Are actually appetizing and make culinary sense
3. Respect ALL of the dietary restrictions listed (exclude any combo containing a restricted ingredient)
4. Have fun, campus-flavored names`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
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
    throw new Error(err.error?.message || `Anthropic API error ${response.status}`);
  }

  const data = await response.json();
  const raw = data.content[0].text.trim();
  const clean = raw.replace(/```json|```/g, '').trim();

  try {
    return JSON.parse(clean);
  } catch {
    throw new Error('AI returned malformed JSON. Please try again.');
  }
}
