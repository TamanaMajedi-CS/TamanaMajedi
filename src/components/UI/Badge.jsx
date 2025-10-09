export default function Badge({children, className = ''}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-indigo-500/30 px-2 py-0.5 text-xs tracking-wide ${className}`}
      style={{ boxShadow: '0 0 10px rgba(79,70,229,.25)' }}
    >
      {children}
    </span>
  );
}
