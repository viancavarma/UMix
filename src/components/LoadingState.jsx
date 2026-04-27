const QUIPS = [
  'Raiding the dining hall…',
  'Consulting the chef AI…',
  'Mixing and matching stations…',
  'Building your perfect plate…',
  'Taste-testing virtually…',
];

export default function LoadingState() {
  const quip = QUIPS[Math.floor(Math.random() * QUIPS.length)];

  return (
    <div className="flex flex-col items-center justify-center py-24 gap-8">
      <div className="relative w-16 h-16">
        <div
          className="absolute inset-0 rounded-full border-4 border-t-transparent animate-spin"
          style={{ borderColor: '#9D2235', borderTopColor: 'transparent' }}
        />
      </div>

      <p className="text-base font-semibold" style={{ color: '#9D2235' }}>{quip}</p>

      <div className="w-full max-w-2xl grid gap-4 mt-4">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="rounded-xl p-5 animate-pulse border"
            style={{ background: 'white', borderColor: 'rgba(0,0,0,0.08)' }}
          >
            <div className="h-5 rounded mb-3 w-2/5 bg-gray-100" />
            <div className="flex gap-2 mb-3">
              {[1, 2, 3].map(j => (
                <div key={j} className="h-6 w-24 rounded-full bg-gray-100" />
              ))}
            </div>
            <div className="h-4 rounded mb-2 w-full bg-gray-100" />
            <div className="h-4 rounded w-3/4 bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
