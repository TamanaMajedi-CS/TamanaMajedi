export default function ProgressBar({value}) {
  return (
    <div className="w-full h-2 rounded bg-white/10" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-2 rounded bg-indigo-500" style={{ width: `${value}%`, boxShadow: '0 0 12px var(--accent)' }} />
    </div>
  );
}
