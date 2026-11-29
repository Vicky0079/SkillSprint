import { Fragment, useEffect, useRef } from 'react';
import { Lock, Check, Play, Trophy } from 'lucide-react';

// Visual learning path: Step 1 -> Step 2 -> ... with done / current / locked states.
const Roadmap = ({ steps, completedIds, unlockedIds, nextId, onOpen }) => {
  const total = steps.length;
  const done = steps.filter((s) => completedIds.includes(s.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const nextStep = steps.find((s) => s.id === nextId);
  const currentRef = useRef(null);

  // Scroll the roadmap sideways so the current step is visible (without moving the page)
  useEffect(() => {
    const el = currentRef.current;
    const box = el?.parentElement;
    if (el && box) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
  }, [nextId, total]);

  if (total === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Your roadmap</h2>
          <p className="text-sm text-slate-500 mt-0.5">{done} of {total} steps completed · {pct}%</p>
        </div>
        {nextStep ? (
          <button
            onClick={() => onOpen(nextStep.id)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            <Play className="w-4 h-4" /> Continue: {nextStep.title}
          </button>
        ) : (
          <span className="flex items-center gap-2 text-emerald-600 font-bold text-sm"><Trophy className="w-5 h-5" /> You finished the whole path!</span>
        )}
      </div>

      <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-6">
        <div className="h-full bg-blue-600 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>

      <div className="relative flex items-start overflow-x-auto pt-3 pb-3 px-2 custom-scrollbar">
        {steps.map((step, i) => {
          const isDone = completedIds.includes(step.id);
          const isCurrent = step.id === nextId;
          const isLocked = !unlockedIds.includes(step.id);
          const prevDone = i > 0 && completedIds.includes(steps[i - 1].id);

          const circle = isDone
            ? 'bg-emerald-50 border-emerald-500 text-emerald-600'
            : isCurrent
              ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-100'
              : isLocked
                ? 'bg-slate-50 border-slate-200 text-slate-400'
                : 'bg-white border-blue-400 text-blue-600';

          return (
            <Fragment key={step.id}>
              {i > 0 && <div className={`h-0.5 flex-1 min-w-[24px] mt-[1.65rem] ${prevDone ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
              <button
                ref={isCurrent ? currentRef : null}
                disabled={isLocked}
                onClick={() => onOpen(step.id)}
                className={`flex flex-col items-center w-28 flex-shrink-0 group ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                title={isLocked ? 'Complete the previous step to unlock' : step.title}
              >
                <span className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-transform ${circle} ${!isLocked ? 'group-hover:scale-105' : ''}`}>
                  {isDone ? <Check className="w-5 h-5" /> : isLocked ? <Lock className="w-4 h-4" /> : step.order}
                </span>
                <span className={`mt-2 text-xs font-semibold text-center leading-tight ${isLocked ? 'text-slate-400' : 'text-slate-800'}`}>{step.topic}</span>
                <span className="text-[11px] text-slate-500 text-center leading-tight mt-0.5">{step.title}</span>
              </button>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Roadmap;
