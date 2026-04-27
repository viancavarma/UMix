const HALLS = [
  { id: 'hampshire', name: 'Hampshire Dining Commons' },
  { id: 'berkshire', name: 'Berkshire Dining Commons' },
  { id: 'franklin',  name: 'Franklin Dining Commons' },
  { id: 'worcester', name: 'Worcester Dining Commons' },
];

export default function DiningHallSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {HALLS.map(hall => {
        const isSelected = selected === hall.id;
        return (
          <button
            key={hall.id}
            onClick={() => onSelect(hall.id)}
            className="relative flex flex-col items-start gap-1 p-4 rounded-xl border-2 text-left transition-all duration-150"
            style={{
              borderColor: isSelected ? '#9D2235' : 'rgba(0,0,0,0.12)',
              background: isSelected ? 'rgba(157,34,53,0.06)' : 'white',
              boxShadow: isSelected
                ? '0 0 0 3px rgba(157,34,53,0.12)'
                : '0 1px 4px rgba(0,0,0,0.07)',
            }}
          >
            <span
              className="font-semibold text-sm"
              style={{ color: isSelected ? '#9D2235' : '#000000' }}
            >
              {hall.name}
            </span>
            {isSelected && (
              <span
                className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: '#9D2235' }}
              >
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
