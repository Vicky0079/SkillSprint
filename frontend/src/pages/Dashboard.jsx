import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import Roadmap from '../components/Roadmap';
import { Zap, Users, Trophy, TrendingUp, Code2, PenTool, Palette, Layers, Lock, CheckCircle2, Play, Crown, Briefcase, Sparkles } from 'lucide-react';

const CATEGORIES = [
  { id: 'ALL', label: 'All', icon: Sparkles },
  { id: 'CODING', label: 'Coding', icon: Code2 },
  { id: 'DESIGN', label: 'Design', icon: Palette },
  { id: 'WRITING', label: 'Writing', icon: PenTool },
];

const DIFFICULTIES = ['ALL', 'VERY BASIC', 'EASY', 'NORMAL', 'HARD'];

const sentenceCase = (s = '') => s.charAt(0) + s.slice(1).toLowerCase();

const TONES = {
  amber: 'bg-amber-50 text-amber-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  blue: 'bg-blue-50 text-blue-600',
  slate: 'bg-slate-100 text-slate-600',
};

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [challenges, setChallenges] = useState([]);
  const [progress, setProgress] = useState({ completedIds: [], unlockedIds: [], nextId: null, passScore: 70 });
  const [rank, setRank] = useState('...');
  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeDifficulty, setActiveDifficulty] = useState('ALL');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [challengesRes, rankRes, progressRes] = await Promise.all([
          api.get('/challenges'),
          api.get('/users/rank'),
          api.get('/challenges/progress') // completed + unlocked steps (decided by the server)
        ]);
        setChallenges(challengesRes.data);
        setRank(`#${rankRes.data.rank}`);
        setProgress(progressRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Completed / locked state comes from the server, so it can't be bypassed
  const isChallengePassed = (challengeId) => progress.completedIds.includes(challengeId);
  const isChallengeLocked = (challenge) => !progress.unlockedIds.includes(challenge.id);

  const filteredChallenges = challenges.filter(c => {
    const matchCategory = activeCategory === 'ALL' || c.category === activeCategory;
    const matchDifficulty = activeDifficulty === 'ALL' || c.difficulty === activeDifficulty;
    return !c.isPremium && matchCategory && matchDifficulty; // premium questions live on the Interview Prep page
  });

  const difficultyStyle = (level) => {
    switch (level) {
      case 'VERY BASIC': return 'text-sky-700 bg-sky-50 border-sky-200';
      case 'EASY': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'NORMAL': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'HARD': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  const totalPath = challenges.filter((c) => !c.isPremium).length;
  const firstName = (user?.name || '').split(' ')[0];

  const stats = [
    { icon: Zap, label: 'Total XP', value: (user?.xp || 0).toLocaleString(), sub: 'Earned by passing challenges', tone: 'amber' },
    { icon: CheckCircle2, label: 'Completed', value: `${progress.completedIds.length} / ${totalPath}`, sub: 'Challenges passed', tone: 'emerald' },
    { icon: TrendingUp, label: 'Rank', value: rank, sub: 'On the leaderboard', tone: 'blue' },
    { icon: Trophy, label: 'Account', value: sentenceCase(user?.role || ''), sub: 'Account type', tone: 'slate' },
  ];

  return (
    <div className="min-h-screen cosmic-bg relative pb-20">
      <div className="relative z-10">
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Welcome back, {firstName}</h1>
            <p className="text-slate-600 text-lg mt-1">Pick up where you left off, or choose a topic and difficulty below.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${TONES[stat.tone]}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight truncate">{stat.value}</p>
                  <p className="hidden sm:block text-xs text-slate-500 mt-0.5 truncate">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Roadmap */}
          <Roadmap
            steps={challenges.filter((ch) => !ch.creatorId && !ch.isPremium)}
            completedIds={progress.completedIds}
            unlockedIds={progress.unlockedIds}
            nextId={progress.nextId}
            onOpen={(chId) => navigate(`/challenge/${chId}`)}
          />

          {/* Interview Prep teaser */}
          {user?.role !== 'COMPANY' && (
            <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5 mb-10 flex flex-col md:flex-row md:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0"><Briefcase className="w-6 h-6" /></div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">Interview Prep <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">Premium</span></h3>
                <p className="text-sm text-slate-600">Company-style questions (TCS, Infosys, Amazon, Google...) and bonus challenges.</p>
              </div>
              <button onClick={() => navigate(user?.isPremium ? '/interview' : '/premium')} className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-400 hover:bg-amber-500 text-slate-900 flex items-center justify-center gap-2 transition-colors">
                <Crown className="w-4 h-4" /> {user?.isPremium ? 'Open Interview Prep' : 'Unlock with Premium'}
              </button>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-blue-600" /> Learning path
              <span className="text-sm font-medium text-slate-500">{filteredChallenges.length} challenges</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      activeCategory === cat.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" /> {cat.label}
                  </button>
                ))}
              </div>
              <select
                value={activeDifficulty}
                onChange={(e) => setActiveDifficulty(e.target.value)}
                aria-label="Filter by difficulty"
                className="bg-white border border-slate-300 hover:border-slate-400 rounded-xl text-sm font-semibold text-slate-700 px-3.5 py-2.5 cursor-pointer focus:outline-none focus:border-blue-600"
              >
                {DIFFICULTIES.map((diff) => (
                  <option key={diff} value={diff}>{diff === 'ALL' ? 'All difficulties' : sentenceCase(diff)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Challenge grid */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2].map((n) => <div key={n} className="skeleton h-56 rounded-2xl" />)}
            </div>
          )}
          {!loading && filteredChallenges.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Layers className="w-10 h-10 mx-auto mb-3 text-slate-300" />
              <p className="font-semibold text-slate-900 mb-1">No challenges match these filters</p>
              <p className="text-sm text-slate-500 mb-4">Try a different category or difficulty.</p>
              <button onClick={() => { setActiveCategory('ALL'); setActiveDifficulty('ALL'); }} className="text-sm font-semibold text-blue-600 hover:text-blue-700">Reset filters</button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredChallenges.map((challenge) => {
              const isLocked = isChallengeLocked(challenge);
              const isPassed = isChallengePassed(challenge.id);

              return (
                <div
                  key={challenge.id}
                  className={`rounded-2xl border p-5 h-full flex flex-col transition-shadow ${
                    isLocked
                      ? 'bg-slate-50 border-slate-200'
                      : isPassed
                        ? 'bg-white border-emerald-200 hover:shadow-md hover:shadow-slate-900/5'
                        : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md hover:shadow-slate-900/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-slate-500">Step {challenge.order} · {challenge.topic}</p>
                    {isPassed && <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-label="Completed" />}
                    {isLocked && <Lock className="w-4 h-4 text-slate-400" aria-label="Locked" />}
                  </div>

                  <h3 className={`text-lg font-bold mb-2 ${isLocked ? 'text-slate-500' : 'text-slate-900'}`}>{challenge.title}</h3>
                  <p className={`text-sm mb-4 line-clamp-3 flex-1 ${isLocked ? 'text-slate-400' : 'text-slate-600'}`}>{challenge.description}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${isLocked ? 'text-slate-500 bg-slate-100 border-slate-200' : difficultyStyle(challenge.difficulty)}`}>
                      {sentenceCase(challenge.difficulty)}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">{sentenceCase(challenge.category)}</span>
                    <span className={`ml-auto text-sm font-bold flex items-center gap-1 ${isLocked ? 'text-slate-400' : 'text-amber-600'}`}><Zap className="w-4 h-4" /> {challenge.xpReward} XP</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      disabled={isLocked}
                      onClick={() => navigate(`/challenge/${challenge.id}`)}
                      className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 ${
                        isLocked
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          : isPassed
                            ? 'bg-white border border-slate-300 hover:bg-slate-50 text-slate-800'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {isLocked ? 'Locked' : isPassed ? 'Review challenge' : 'Start challenge'}
                      {!isLocked && !isPassed && <Play className="w-4 h-4" />}
                    </button>

                    {challenge.creatorId === user?.id && (
                      <button onClick={() => navigate(`/challenge/${challenge.id}/submissions`)} className="p-2.5 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors" title="View submissions" aria-label="View submissions">
                        <Users className="w-4 h-4 text-slate-600" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
