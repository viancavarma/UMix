const FILTERS = [
  { id: 'vegan',       label: 'Vegan' },
  { id: 'vegetarian',  label: 'Vegetarian' },
  { id: 'gluten-free', label: 'Gluten-Free' },
  { id: 'halal',       label: 'Halal' },
  { id: 'kosher',      label: 'Kosher' },
  { id: 'nut-free',    label: 'Nut-Free' },
  { id: 'dairy-free',  label: 'Dairy-Free' },
];

export default function DietaryFilterToggle({ selected, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map(filter => {
        const isOn = selected.includes(filter.id);
        return (
          <button
            key={filter.id}
            onClick={() => onToggle(filter.id)}
            className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-150"
            style={{
              borderColor: '#9D2235',
              background: isOn ? '#9D2235' : 'white',
              color: isOn ? 'white' : '#9D2235',
            }}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
