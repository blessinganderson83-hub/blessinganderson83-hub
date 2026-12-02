import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, BadgeCheck, Loader2, UserPlus } from 'lucide-react';
import AuthLayout from '@/components/AuthLayout';
import { useAuth } from '@/lib/auth';

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!email.trim()) errs.push('Enter your email address.');
    if (password.length < 6) errs.push('Password must be at least 6 characters.');
    if (password !== confirm) errs.push('The two passwords do not match.');
    if (errs.length > 0) {
      setError(errs.join(' '));
      return;
    }
    setError(null);
    setBusy(true);
    const { error: err, needsVerification } = await signUp(email.trim(), password);
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    if (needsVerification) {
      setDone(true);
    } else {
      navigate('/dashboard', { replace: true });
    }
  };

  if (done) {
    return (
      <AuthLayout>
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-2 text-green-700">
            <BadgeCheck className="h-6 w-6" />
            <h1 className="text-xl font-bold">Check your email</h1>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            We sent a confirmation link to <span className="font-semibold text-neutral-900">{email}</span>.
            Open it to verify your email, then sign in.
          </p>
          <p className="mt-2 text-xs text-neutral-400">
            Cannot find it? Check your spam folder, or wait a minute and try again.
          </p>
          <Link to="/login" className="btn-primary mt-5 w-full justify-center">
            Go to sign in
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900">Create your account</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Register your business to keep your catalogue, FAQs, leads and orders private to you.
        </p>

        {error && (
          <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="r-email" className="label">Business email</label>
            <input
              id="r-email"
              type="email"
              autoComplete="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@business.com"
            />
          </div>
          <div>
            <label htmlFor="r-password" className="label">Password</label>
            <input
              id="r-password"
              type="password"
              autoComplete="new-password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>
          <div>
            <label htmlFor="r-confirm" className="label">Confirm password</label>
            <input
              id="r-confirm"
              type="password"
              autoComplete="new-password"
              className="input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Type the same password again"
            />
          </div>
          <button type="submit" className="btn-primary w-full justify-center" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            Create account
          </button>
        </form>

        <p className="mt-5 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#128C7E] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
