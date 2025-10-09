
export default function Profile() {
  return (
    <div className="flex items-center gap-4">
      <img
        src="/images/profile-avatar.jpg"
        alt="Tamana Majedi portrait"
        className="w-20 h-20 rounded-full object-cover border border-[var(--border)]"
        loading="lazy"
      />
      <div>
        <div className="text-lg font-semibold text-[var(--text)]">Tamana Majedi</div>
        <div className="text-sm text-[var(--muted)]">Frontend Developer</div>
      </div>
    </div>
  );
}
