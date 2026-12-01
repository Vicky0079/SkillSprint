import { useState, useContext } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import { Mail, Lock, User, GraduationCap, Building2, Gift, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ROLES = [
  { id: 'STUDENT', label: 'Student', hint: 'Learn and practice coding', icon: GraduationCap },
  { id: 'COMPANY', label: 'Company', hint: 'Post challenges, find talent', icon: Building2 },
];

const Signup = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'STUDENT', referralCode: (searchParams.get('ref') || '').toUpperCase() });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.role, formData.referralCode);
      toast.success('Account created. Welcome to SkillSprint!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Sign up failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-extrabold text-slate-900">Create your account</h2>
      <p className="text-slate-600 mt-2">Free to start. No credit card needed.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <span className="block text-sm font-semibold text-slate-700 mb-1.5">I am a</span>
          <div className="grid grid-cols-2 gap-3">
            {ROLES.map((role) => {
              const selected = formData.role === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, role: role.id })}
                  aria-pressed={selected}
                  className={`text-left p-3.5 rounded-xl border transition-colors ${
                    selected ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                >
                  <role.icon className={`w-5 h-5 mb-2 ${selected ? 'text-blue-600' : 'text-slate-500'}`} />
                  <p className="font-semibold text-sm text-slate-900">{role.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{role.hint}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">Full name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input id="name" type="text" name="name" autoComplete="name" onChange={handleChange} className="field" placeholder="Your full name" required />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input id="email" type="email" name="email" autoComplete="email" onChange={handleChange} className="field" placeholder="you@example.com" required />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="new-password"
              onChange={handleChange}
              className="field pr-12"
              placeholder="Create a password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-md"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {formData.role === 'STUDENT' && (
          <div>
            <label htmlFor="referralCode" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Invite code <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <div className="relative">
              <Gift className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                id="referralCode"
                type="text"
                name="referralCode"
                value={formData.referralCode}
                onChange={(e) => setFormData({ ...formData, referralCode: e.target.value.toUpperCase() })}
                className="field font-mono tracking-widest"
                placeholder="SAXXXXXX"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1.5">Got a code from a friend? You both get free Premium days.</p>
          </div>
        )}

        {error && (
          <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" /> <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          {submitting ? (<><Loader2 className="w-5 h-5 animate-spin" /> Creating account…</>) : 'Create account'}
        </button>
      </form>

      <p className="text-center text-sm mt-8 text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 font-semibold hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
