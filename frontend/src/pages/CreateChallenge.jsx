import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertCircle, Loader2 } from 'lucide-react';
import api from '../api';
import Navbar from '../components/Navbar';

const CreateChallenge = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'CODING', difficulty: 'EASY', xpReward: 100, deadline: '2026-12-31',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/challenges', formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  const label = 'block text-sm font-semibold text-slate-700 mb-1.5';

  return (
    <div className="min-h-screen cosmic-bg relative pb-20">
      <div className="relative z-10">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 py-10">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 mb-5 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to dashboard
          </button>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Create a new challenge</h1>
          <p className="text-slate-600 mt-2 mb-8">Describe the task students will solve. You can review their submissions afterwards.</p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            {error && (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" /> <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="title" className={label}>Title</label>
              <input id="title" type="text" name="title" value={formData.title} onChange={handleChange} className="field field-plain" placeholder="e.g. Build a responsive landing page" required />
            </div>

            <div>
              <label htmlFor="description" className={label}>Description</label>
              <textarea id="description" name="description" rows="5" value={formData.description} onChange={handleChange} className="field field-plain resize-y" placeholder="Explain what students need to do and how it will be judged." required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="category" className={label}>Category</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange} className="field field-plain">
                  <option value="CODING">Coding</option>
                  <option value="DESIGN">Design</option>
                  <option value="WRITING">Writing</option>
                </select>
              </div>
              <div>
                <label htmlFor="difficulty" className={label}>Difficulty</label>
                <select id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange} className="field field-plain">
                  <option value="EASY">Easy</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HARD">Hard</option>
                </select>
              </div>
              <div>
                <label htmlFor="xpReward" className={label}>XP reward</label>
                <input id="xpReward" type="number" min="0" name="xpReward" value={formData.xpReward} onChange={handleChange} className="field field-plain" />
              </div>
              <div>
                <label htmlFor="deadline" className={label}>Deadline</label>
                <input id="deadline" type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="field field-plain" required />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button type="button" onClick={() => navigate('/dashboard')} className="sm:w-32 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2">
                {submitting ? (<><Loader2 className="w-5 h-5 animate-spin" /> Creating…</>) : 'Create challenge'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateChallenge;
