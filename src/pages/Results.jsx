import MealComboCard from '../components/MealComboCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${m}-${d}-${y}`;
}

const HALL_LABELS = {
  hampshire: 'Hampshire',
  berkshire:  'Berkshire',
  franklin:   'Franklin',
  worcester:  'Worcester',
};

export default function Results({ page, selectedHall, menuData, combos, error, onBack, onRemix }) {
  const hallName = HALL_LABELS[selectedHall] || selectedHall;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top bar */}
      <header
        className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between border-b bg-white"
        style={{ borderColor: 'rgba(0,0,0,0.1)' }}
      >
        <span className="text-3xl font-bold tracking-tight" style={{ color: '#9D2235' }}>UMix</span>

        <div className="text-center">
          <div className="font-bold text-base text-black">{hallName} Dining</div>
          {menuData && (
            <div className="text-sm flex items-center gap-1.5 justify-center" style={{ color: '#555555' }}>
              {menuData.meal_period} · {formatDate(menuData.date)}
              {menuData._usingMock && (
                <span
                  className="px-1.5 py-0.5 rounded text-xs font-semibold"
                  style={{ background: '#fef9c3', color: '#854d0e' }}
                >
                  cached menu
                </span>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onRemix}
          disabled={page === 'loading'}
          className="text-base font-bold px-4 py-2 rounded-lg text-white disabled:opacity-40 transition-colors duration-150"
          style={{ background: '#9D2235' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#7a1a28'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#9D2235'; }}
        >
          Remix ↺
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full">
        {page === 'loading' && <LoadingState />}

        {page === 'results' && error && (
          <ErrorState message={error} onRetry={onRemix} onBack={onBack} />
        )}

        {page === 'results' && !error && combos.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
              style={{ background: '#f7f7f7' }}
            >
              🍽️
            </div>
            <h2 className="text-xl font-bold text-black">No combos found</h2>
            <p className="text-sm max-w-xs" style={{ color: '#555555' }}>
              The menu might not have enough items matching your dietary restrictions today.
            </p>
            <button
              onClick={onBack}
              className="mt-2 px-6 py-2.5 rounded-xl font-bold text-white text-sm"
              style={{ background: '#9D2235' }}
            >
              Change Filters
            </button>
          </div>
        )}

        {page === 'results' && !error && combos.length > 0 && (
          <>
            <h2 className="font-display text-2xl mb-6 text-black">Today's Remixes</h2>
            <div className="flex flex-col gap-4">
              {combos.map((combo, i) => (
                <MealComboCard key={i} combo={combo} index={i} />
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <div className="flex gap-3">
                <button
                  onClick={onBack}
                  className="px-8 py-3 rounded-xl font-bold text-base border-2 transition-colors duration-150"
                  style={{ background: 'white', borderColor: '#9D2235', color: '#9D2235' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#9D2235';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.color = '#9D2235';
                  }}
                >
                  Go Back
                </button>
                <button
                  onClick={onRemix}
                  className="px-8 py-3 rounded-xl font-bold text-base border-2 transition-colors duration-150"
                  style={{ background: 'white', borderColor: '#9D2235', color: '#9D2235' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#9D2235';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.color = '#9D2235';
                  }}
                >
                  Generate New Combos ↺
                </button>
              </div>
              <p className="text-xs" style={{ color: '#555555' }}>Same menu, fresh ideas</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
