export default function Resume() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-4 text-[var(--text)]">Resume</h1>
      <p className="mb-4 text-[var(--muted)]">Download my latest CV:</p>
      <a className="btn" href="/resume.pdf" download>
        Download PDF
      </a>
      <p className="text-sm text-[var(--muted)] mt-3">
      </p>
    </div>
  );
}
