import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Clock, Zap, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api';
import Navbar from '../components/Navbar';

const ChallengeSubmissions = () => {
  const { id } = useParams();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const res = await api.get(`/challenges/${id}/submissions`);
        setSubmissions(res.data);
      } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || 'Failed to load submissions');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, [id, navigate]);

  const isGraded = (s) => s.status === 'REVIEWED' || s.status === 'LOCAL_GRADED';

  return (
    <div className="min-h-screen cosmic-bg relative pb-20">
      <div className="relative z-10">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 mb-5 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to dashboard
          </button>
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Student submissions</h1>
              <p className="text-slate-600 mt-2">Review what students submitted for this challenge.</p>
            </div>
            {!loading && submissions.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2">
                <Users className="w-4 h-4 text-blue-600" /> {submissions.length}
              </span>
            )}
          </div>

          {loading && <div className="space-y-4">{[0, 1].map((n) => <div key={n} className="skeleton h-44 rounded-2xl" />)}</div>}

          {!loading && submissions.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-14 text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-slate-300" />
              <p className="font-semibold text-slate-900">No submissions yet</p>
              <p className="text-sm text-slate-500 mt-1">When students submit their work for this challenge, it will show up here.</p>
            </div>
          )}

          <div className="space-y-5">
            {submissions.map((sub) => (
              <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0">
                      {sub.user.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-slate-900 truncate">{sub.user.name}</h2>
                      <p className="text-xs text-slate-500 truncate">{sub.user.email} · <Zap className="w-3 h-3 inline -mt-0.5 text-amber-500" /> {sub.user.xp} XP</p>
                    </div>
                  </div>
                  <span className="text-sm text-slate-500 flex-shrink-0">{new Date(sub.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl mb-4 border border-slate-200">
                  <p className="text-xs text-slate-500 mb-2 font-semibold">Student's work</p>
                  <pre className="text-sm text-slate-800 whitespace-pre-wrap font-mono">{sub.content}</pre>
                </div>

                {isGraded(sub) ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> {sub.status === 'LOCAL_GRADED' ? 'Instant grade (provisional)' : 'AI reviewed'}
                      </span>
                      <span className="text-lg font-extrabold text-slate-900">{sub.score}<span className="text-sm font-semibold text-slate-500">/100</span></span>
                    </div>
                    <p className="text-sm text-slate-700">{sub.feedback}</p>
                  </div>
                ) : (
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-2 text-sm text-amber-700 font-medium">
                    <Clock className="w-4 h-4" /> Pending AI review
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeSubmissions;
