import { useState } from 'react';
import Landing from './pages/Landing';
import Results from './pages/Results';
import { fetchMenu } from './api/fetchMenu';
import { generateCombos } from './api/generateCombos';

export default function App() {
  const [page, setPage] = useState('landing');
  const [selectedHall, setSelectedHall] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [dietaryFilters, setDietaryFilters] = useState([]);
  const [menuData, setMenuData] = useState(null);
  const [combos, setCombos] = useState([]);
  const [error, setError] = useState(null);

  function handleToggleFilter(id) {
    setDietaryFilters(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }

  async function handleSubmit() {
    if (!selectedHall) return;
    setPage('loading');
    setError(null);
    setCombos([]);
    setMenuData(null);

    try {
      const meal = selectedMeal ? selectedMeal.toLowerCase().replace(' ', '-') : null;
      const menu = await fetchMenu(selectedHall, meal);
      setMenuData(menu);
      const result = await generateCombos(menu, dietaryFilters);
      setCombos(result);
      setPage('results');
    } catch (err) {
      setError(err.message);
      setPage('results');
    }
  }

  async function handleRemix() {
    if (!menuData) return;
    setPage('loading');
    setError(null);
    setCombos([]);

    try {
      const result = await generateCombos(menuData, dietaryFilters);
      setCombos(result);
      setPage('results');
    } catch (err) {
      setError(err.message);
      setPage('results');
    }
  }

  function handleBack() {
    setPage('landing');
    setError(null);
    setCombos([]);
  }

  if (page === 'landing') {
    return (
      <Landing
        selectedHall={selectedHall}
        onSelectHall={setSelectedHall}
        selectedMeal={selectedMeal}
        onSelectMeal={setSelectedMeal}
        dietaryFilters={dietaryFilters}
        onToggleFilter={handleToggleFilter}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <Results
      page={page}
      selectedHall={selectedHall}
      menuData={menuData}
      combos={combos}
      error={error}
      onBack={handleBack}
      onRemix={handleRemix}
    />
  );
}
