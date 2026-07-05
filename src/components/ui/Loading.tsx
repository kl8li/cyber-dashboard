export default function Loading({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="loading">
        <svg width="64" height="44" viewBox="0 0 64 44" xmlns="http://www.w3.org/2000/svg">
          <polyline id="back" points="1 26 4 14 12 9 21 16 28 9 36 14 40 1 44 26 54 14 58 8 62 12 58 16 54 20 49 23 43 32 38 28 36 32 32 28 28 32 24 26 21 32 17 26 14 32 11 26 7 32 4 26" />
          <polyline id="front" points="1 26 4 14 12 9 21 16 28 9 36 14 40 1 44 26 54 14 58 8 62 12 58 16 54 20 49 23 43 32 38 28 36 32 32 28 28 32 24 26 21 32 17 26 14 32 11 26 7 32 4 26" />
          <polyline id="front2" points="1 26 4 14 12 9 21 16 28 9 36 14 40 1 44 26 54 14 58 8 62 12 58 16 54 20 49 23 43 32 38 28 36 32 32 28 28 32 24 26 21 32 17 26 14 32 11 26 7 32 4 26" />
        </svg>
      </div>
    </div>
  );
}
