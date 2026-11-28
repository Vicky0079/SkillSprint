import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
        alert(err.response?.data?.message || 'Failed to load submissions');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, [id, navigate]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">👥 Student Submissions</h1>
        {loading && <p className="text-slate-600">Loading submissions...</p>}
        {!loading && submissions.length === 0 && (
          <div className="text-center py-16 bg-slate-100 rounded-xl border border-slate-200">
            <p className="text-slate-600 text-lg">No submissions yet for this challenge.</p>
          </div>
        )}
        <div className="space-y-6">
          {submissions.map((sub) => (
            <div key={sub.id} className="bg-slate-100 p-6 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-bold text-blue-600">{sub.user.name}</h2>
                  <p className="text-xs text-slate-500">{sub.user.email} | XP: {sub.user.xp}</p>
                </div>
                <span className="text-sm text-slate-500">{new Date(sub.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg mb-4 border border-slate-200">
                <p className="text-xs text-slate-500 mb-1 font-semibold uppercase tracking-wide">Student's Work</p>
                <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono">{sub.content}</pre>
              </div>
              {sub.status === 'REVIEWED' ? (
                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-emerald-600">✅ AI Reviewed</span>
                    <span className="text-lg font-bold text-amber-600">Score: {sub.score}/100</span>
                  </div>
                  <p className="text-sm text-slate-700">{sub.feedback}</p>
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                  <p className="text-sm text-amber-600">⏳ Pending AI Review</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChallengeSubmissions;