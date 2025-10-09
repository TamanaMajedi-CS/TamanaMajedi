export default function LaptopHero() {
  // path we expect in /public/images
  const heroPath = "/images/hero-laptop.png";

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Try to render an image first */}
      <img
        src={heroPath}
        alt="Laptop with code on screen"
        className="w-full h-auto block rounded-2xl border border-[var(--border)] shadow-2xl"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = "none";
          const fallback = e.currentTarget.nextElementSibling;
          if (fallback) fallback.style.display = "block";
        }}
      />

      {/* Fallback: your original code-styled card (hidden if image loads) */}
      <div
        style={{ display: "none" }}
        className="aspect-[16/10] rounded-2xl border border-[var(--border)] overflow-hidden shadow-2xl"
      >
        <div className="h-6 flex items-center gap-1 px-3"
             style={{ background: "color-mix(in oklab, var(--surface) 85%, transparent)" }}>
          <span className="inline-block w-3 h-3 rounded-full bg-red-400/70"></span>
          <span className="inline-block w-3 h-3 rounded-full bg-yellow-400/70"></span>
          <span className="inline-block w-3 h-3 rounded-full bg-green-400/70"></span>
        </div>
        <pre className="p-4 text-[12px] leading-5"
             style={{ color: "color-mix(in oklab, var(--accent) 75%, white)" }}>
{`const me = {
  name: "Tamana Majedi",
  role: "Frontend Developer",
  stack: ["React", "Tailwind", "JS"],
  status: "Open to opportunities"
};`}
        </pre>
      </div>

      {/* Glow orbs (work for both image + fallback) */}
      <div className="absolute -z-10 blur-3xl w-72 h-72 bg-indigo-600/20 rounded-full -top-8 -left-8"></div>
      <div className="absolute -z-10 blur-3xl w-72 h-72 bg-sky-400/20 rounded-full -bottom-8 -right-8"></div>
    </div>
  );
}
