export default function Section({title, icon, children, id}) {
  return (
    <section id={id} className="py-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30" aria-hidden>
          {icon}
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}
