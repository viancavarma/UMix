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
    if (json._noMenuForPeriod) {
      return { ...json, _usingMock: false };
    }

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
