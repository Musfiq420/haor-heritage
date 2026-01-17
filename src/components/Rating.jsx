export default function Rating({ value = 0 }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < full || (i === full && half);
    return (
      <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${filled ? 'fill-yellow-500' : 'fill-zinc-300'}`}>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.035a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.035a1 1 0 00-1.175 0l-2.802 2.035c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    );
  });
  return <div className="flex items-center gap-1">{stars}<span className="ml-1 text-xs text-zinc-500">{value.toFixed(1)}</span></div>;
}
