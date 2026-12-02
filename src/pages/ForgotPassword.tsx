import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, KeyRound, MailCheck } from 'lucide-react';
import AuthLayout from '@/components/AuthLayout';
import { useAuth } from '@/lib/auth';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter the email you registered with.');
      return;
    }
    setError(null);
    setBusy(true);
    const { error: err } = await resetPassword(email.trim());
    setBusy(false);
    if (err) setError(err);
    else setSent(true);
  };

  return (
    <AuthLayout>
      <div className="card p-6 sm:p-8">
        {sent ? (
          <>
            <div className="flex items-center gap-2 text-green-700">
              <MailCheck className="h-6 w-6" />
              <h1 className="text-xl font-bold">Reset link sent</h1>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              If an account exists for <span className="font-semibold text-neutral-900">{email}</span>,
              we just emailed a password reset link. Open it to choose a new password.
            </p>
            <p className="mt-2 text-xs text-neutral-400">Cannot find it? Check your spam folder.</p>
            <Link to="/login" className="btn-secondary mt-5 w-full justify-center">
              Back to sign in
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-neutral-900">Forgot password</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Enter your email and we will send you a link to reset your password.
            </p>

            {error && (
              <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="f-email" className="label">Email</label>
                <input
                  id="f-email"
                  type="email"
                  autoComplete="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@business.com"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center" disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                Send reset link
              </button>
            </form>

            <p className="mt-5 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
              Remembered it?{' '}
              <Link to="/login" className="font-medium text-[#128C7E] hover:underline">
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
