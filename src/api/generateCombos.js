export async function generateCombos(menuData, dietaryFilters = []) {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ menuData, dietaryFilters }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || `Server error ${response.status}`);
  }

  if (!Array.isArray(data)) {
    throw new Error('AI returned malformed JSON. Please try again.');
  }

  return data;
}
