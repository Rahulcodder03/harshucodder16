export default function Star() {
  return (
    <div className="absolute left-96 top-45 opacity-30 animate-spin-slow pointer-events-none">
      <svg width="160" height="260" viewBox="0 0 200 200">
        <path d="M100 0C120 60 140 80 200 100C140 120 120 140 100 200C80 140 60 120 0 100C60 80 80 60 100 0Z" fill="#9ca3af"/>
      </svg>
    </div>
  );
}