import { FEEDBACK } from '../data/feedback.js';

export default function FeedbackWall(){
  return (
    <div className="max-w-6xl mx-auto px-4 pb-12 text-white">
      <h2 className="text-2xl font-semibold mb-4">Feedback</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {FEEDBACK.map(item => (
          <div key={item.id} className="rounded-2xl bg-slate-900/70 border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <b>{item.name}</b>
              <span className="text-yellow-300">{"⭐".repeat(item.rating)}</span>
            </div>
            <p className="text-slate-300 mt-2 text-sm">{item.comment}</p>
            {item.rating === 5 && <div className="mt-2 text-xs text-yellow-300">🌟 Featured</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
