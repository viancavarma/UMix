const TAG_COLORS = {
  vegan:        { bg: '#d1fae5', text: '#065f46' },
  vegetarian:   { bg: '#dcfce7', text: '#15803d' },
  'gluten-free':{ bg: '#fef9c3', text: '#854d0e' },
  halal:        { bg: '#e0f2fe', text: '#075985' },
  kosher:       { bg: '#ede9fe', text: '#5b21b6' },
  'nut-free':   { bg: '#ffedd5', text: '#9a3412' },
  'dairy-free': { bg: '#fce7f3', text: '#9d174d' },
};

// Distinct muted colors for station pills — black-based palette
const STATION_COLORS = ['#1a1a1a', '#9D2235', '#374151', '#4b5563', '#111827', '#6b7280'];

export default function MealComboCard({ combo, index }) {
  const stationColorMap = {};
  combo.components.forEach(c => {
    if (!stationColorMap[c.station]) {
      stationColorMap[c.station] =
        STATION_COLORS[Object.keys(stationColorMap).length % STATION_COLORS.length];
    }
  });

  return (
    <article
      className="rounded-xl p-5 md:p-6 flex flex-col gap-4 border transition-shadow duration-200 hover:shadow-md bg-white"
      style={{ borderColor: 'rgba(0,0,0,0.1)' }}
    >
      {/* Name + index */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-xl md:text-2xl leading-snug text-black">
          {combo.name}
        </h3>
        <span
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: '#9D2235' }}
        >
          {index + 1}
        </span>
      </div>

      {/* Component pills */}
      <div className="flex flex-wrap gap-2">
        {combo.components.map((c, i) => (
          <span
            key={i}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
            style={{ background: stationColorMap[c.station] }}
          >
            {c.item}
            <span className="opacity-60 ml-0.5">· {c.station}</span>
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: '#555555' }}>
        {combo.description}
      </p>

      {/* Dietary tags */}
      {combo.dietary_tags?.length > 0 && (
        <div
          className="flex flex-wrap gap-1.5 pt-3 border-t"
          style={{ borderColor: 'rgba(0,0,0,0.07)' }}
        >
          {combo.dietary_tags.map(tag => {
            const colors = TAG_COLORS[tag] || { bg: '#f3f4f6', text: '#374151' };
            return (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize"
                style={{ background: colors.bg, color: colors.text }}
              >
                {tag}
              </span>
            );
          })}
        </div>
      )}
    </article>
  );
}
