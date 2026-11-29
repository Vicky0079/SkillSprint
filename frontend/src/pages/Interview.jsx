import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Lock, Zap, CheckCircle2, Briefcase, Gift, Play, Info } from 'lucide-react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Small colored dot next to each company name
const COMPANY_DOT = {
  TCS: 'bg-blue-600',
  Infosys: 'bg-sky-500',
  Amazon: 'bg-orange-500',
  Google: 'bg-red-500',
  Flipkart: 'bg-yellow-400',
  Accenture: 'bg-indigo-500',
};

const sentenceCase = (s = '') => s.charAt(0) + s.slice(1).toLowerCase();

const difficultyStyle = (level) => {
  switch (level) {
    case 'EASY': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    case 'NORMAL': return 'text-amber-700 bg-amber-50 border-amber-200';
    case 'HARD': return 'text-red-700 bg-red-50 border-red-200';
    default: return 'text-sky-700 bg-sky-50 border-sky-200';
  }
};

const Interview = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [progress, setProgress] = useState({ completedIds: [] });
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/challenges'), api.get('/challenges/progress')])
      .then(([c, p]) => { setItems(c.data.filter((x) => x.isPremium)); setProgress(p.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const premium = !!user?.isPremium;
  const companies = [...new Set(items.filter((c) => !c.isBonus).map((c) => c.company))];
  const filters = ['ALL', ...companies, 'BONUS'];

  const shown = items.filter((c) => filter === 'ALL' || (filter === 'BONUS' ? c.isBonus : c.company === filter));
  const doneCount = items.filter((c) => progress.completedIds.includes(c.id)).length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <div className="min-h-screen cosmic-bg relative pb-20">
      <div className="relative z-10">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Briefcase className="w-6 h-6" /></span>
                Interview Prep
              </h1>
              <p className="text-slate-600 text-lg mt-3">Company-style questions plus bonus challenges, for when you are ready to move beyond the basics.</p>
            </div>

            {premium && items.length > 0 && (
              <div className="w-full md:w-64">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-slate-700">Progress</span>
                  <span className="text-slate-500">{doneCount} of {items.length} solved</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-blue-600 rounded-full" style={{ width: `${pct}%` }} /></div>
              </div>
            )}
          </div>

          {!premium && (
            <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6 mb-8 flex flex-col md:flex-row md:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0"><Crown className="w-6 h-6" /></div>
              <div className="flex-1">
                <h2 className="font-bold text-lg text-slate-900">These questions are for Premium members</h2>
                <p className="text-sm text-slate-600">You can see what is inside. Upgrade to open them, or earn free Premium days by inviting friends.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => navigate('/premium')} className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-400 hover:bg-amber-500 text-slate-900 flex items-center gap-2 transition-colors"><Crown className="w-4 h-4" /> Get Premium</button>
                <button onClick={() => navigate('/earn')} className="px-5 py-2.5 rounded-xl font-bold text-sm bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 flex items-center gap-2 transition-colors"><Gift className="w-4 h-4" /> Earn it</button>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="flex overflow-x-auto mb-8">
            <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-xl">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                    filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f === 'ALL' ? 'All' : f === 'BONUS' ? 'Bonus' : f}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {shown.map((c) => {
                const locked = !premium;
                const passed = progress.completedIds.includes(c.id);
                return (
                  <div
                    key={c.id}
                    className={`bg-white rounded-2xl border p-5 h-full flex flex-col transition-shadow hover:shadow-md hover:shadow-slate-900/5 ${passed ? 'border-emerald-200' : 'border-slate-200'}`}
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        {c.isBonus
                          ? <Gift className="w-4 h-4 text-amber-600" />
                          : <span className={`w-2.5 h-2.5 rounded-full ${COMPANY_DOT[c.company] || 'bg-slate-400'}`} />}
                        {c.isBonus ? 'Bonus' : c.company}
                      </span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${difficultyStyle(c.difficulty)}`}>{sentenceCase(c.difficulty)}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                      {c.title} {passed && <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-label="Completed" />}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 flex-1 line-clamp-3">
                      {locked ? 'Upgrade to Premium to read this question, its approach and the solution.' : c.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <span className="text-amber-600 font-bold text-sm flex items-center gap-1.5"><Zap className="w-4 h-4" /> {c.xpReward} XP</span>
                      <button
                        onClick={() => navigate(locked ? '/premium' : `/challenge/${c.id}`)}
                        className={`px-5 py-2 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                          locked ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            : passed ? 'bg-white border border-slate-300 hover:bg-slate-50 text-slate-800'
                              : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {locked ? <><Lock className="w-4 h-4" /> Unlock</> : passed ? 'Review' : <>Start <Play className="w-4 h-4" /></>}
                      </button>
                    </div>
                  </div>
                );
              })}
              {shown.length === 0 && <p className="text-slate-500 col-span-full text-center py-10">No questions here yet.</p>}
            </div>
          )}

          <p className="flex items-start gap-2 text-xs text-slate-500 mt-10 max-w-3xl">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
            These questions are inspired by interview patterns that are commonly reported for each company. They are practice material and are not official questions from the companies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Interview;
