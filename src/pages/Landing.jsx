import DiningHallSelector from '../components/DiningHallSelector';
import DietaryFilterToggle from '../components/DietaryFilterToggle';

const MEAL_PERIODS = ['Lunch', 'Dinner', 'Late Night'];

export default function Landing({ selectedHall, onSelectHall, selectedMeal, onSelectMeal, dietaryFilters, onToggleFilter, onSubmit }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="px-6 pt-8 pb-2 flex items-center gap-3">
        <span className="text-5xl font-bold tracking-tight" style={{ color: '#9D2235' }}>UMix</span>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 text-center">
        <h1 className="font-display text-4xl md:text-5xl leading-tight mb-4 text-black">
          Your dining hall,<br />
          <span style={{ color: '#9D2235' }}>remixed.</span>
        </h1>
        <p className="text-base md:text-lg max-w-md mb-12" style={{ color: '#555555' }}>
          AI-powered meal combos built from what's actually on the line today.
        </p>

        {/* Hall Selector */}
        <section className="w-full max-w-2xl mb-10">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-4 text-left"
            style={{ color: '#9D2235' }}
          >
            Pick a dining hall
          </h2>
          <DiningHallSelector selected={selectedHall} onSelect={onSelectHall} />
        </section>

        {/* Meal Period */}
        <section className="w-full max-w-2xl mb-10">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-4 text-left"
            style={{ color: '#9D2235' }}
          >
            Meal period{' '}
            <span className="normal-case font-normal text-xs" style={{ color: '#555555' }}>
              {selectedMeal ? '' : '(auto-detected)'}
            </span>
          </h2>
          <div className="flex gap-3">
            {MEAL_PERIODS.map(meal => {
              const isOn = selectedMeal === meal;
              return (
                <button
                  key={meal}
                  onClick={() => onSelectMeal(isOn ? null : meal)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-150"
                  style={{
                    borderColor: '#9D2235',
                    background: isOn ? '#9D2235' : 'white',
                    color: isOn ? 'white' : '#9D2235',
                  }}
                >
                  {meal}
                </button>
              );
            })}
          </div>
        </section>

        {/* Dietary Filters */}
        <section className="w-full max-w-2xl mb-12">
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-4 text-left"
            style={{ color: '#9D2235' }}
          >
            Dietary restrictions{' '}
            <span className="normal-case font-normal text-xs" style={{ color: '#555555' }}>
              (optional)
            </span>
          </h2>
          <DietaryFilterToggle selected={dietaryFilters} onToggle={onToggleFilter} />
        </section>

        {/* CTA */}
        <button
          onClick={onSubmit}
          disabled={!selectedHall}
          className="px-10 py-4 rounded-xl text-lg font-bold text-white transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: '#9D2235',
            boxShadow: selectedHall ? '0 4px 20px rgba(157,34,53,0.3)' : 'none',
          }}
          onMouseEnter={e => { if (selectedHall) e.currentTarget.style.background = '#7a1a28'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#9D2235'; }}
        >
          Find My Meals →
        </button>

        {!selectedHall && (
          <p className="mt-3 text-sm" style={{ color: '#555555' }}>Select a dining hall to continue</p>
        )}
      </main>

      <footer className="text-center py-6 text-xs border-t" style={{ color: '#555555', borderColor: 'rgba(0,0,0,0.08)' }}>
        Built for UMass Amherst · Menus sourced from{' '}
        <span style={{ color: '#9D2235' }}>UMass Dining</span>
      </footer>
    </div>
  );
}
