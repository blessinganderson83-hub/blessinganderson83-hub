import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import AuthLayout from '@/components/AuthLayout';
import { useAuth } from '@/lib/auth';

export default function ResetPassword() {
  const { updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setError(null);
    setBusy(true);
    const { error: err } = await updatePassword(password);
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    setDone(true);
    setTimeout(() => navigate('/dashboard', { replace: true }), 1500);
  };

  return (
    <AuthLayout>
      <div className="card p-6 sm:p-8">
        {done ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-green-600" />
            <h1 className="mt-2 text-xl font-bold text-neutral-900">Password updated</h1>
            <p className="mt-2 text-sm text-neutral-500">Taking you to your dashboard…</p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-neutral-900">Choose a new password</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Enter a new password for your account.
            </p>

            {error && (
              <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="p-password" className="label">New password</label>
                <input
                  id="p-password"
                  type="password"
                  autoComplete="new-password"
                  className="input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
              </div>
              <div>
                <label htmlFor="p-confirm" className="label">Confirm new password</label>
                <input
                  id="p-confirm"
                  type="password"
                  autoComplete="new-password"
                  className="input"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Type the same password again"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center" disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                Update password
              </button>
            </form>

            <p className="mt-5 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
              Link expired or already used?{' '}
              <Link to="/forgot-password" className="font-medium text-[#128C7E] hover:underline">
                Request a new one
              </Link>
            </p>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
