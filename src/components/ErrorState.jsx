export default function ErrorState({ message, onRetry, onBack }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center px-4">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
        style={{ background: '#9D2235' }}
      >
        !
      </div>
      <h2 className="text-xl font-bold text-black">Something went sideways</h2>
      <p className="max-w-sm text-sm" style={{ color: '#555555' }}>
        {message || "Couldn't generate combos. The dining hall gremlins are at it again."}
      </p>
      <div className="flex gap-3 mt-4">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2.5 rounded-xl font-semibold text-white text-sm"
            style={{ background: '#9D2235' }}
          >
            Try Again
          </button>
        )}
        <button
          onClick={onBack}
          className="px-6 py-2.5 rounded-xl font-semibold text-sm border-2 text-black"
          style={{ borderColor: '#9D2235', color: '#9D2235' }}
        >
          Back
        </button>
      </div>
    </div>
  );
}
