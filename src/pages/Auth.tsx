import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export default function Auth({ session }: { session: Session | null }) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  if (!supabase) {
    return (
      <main className="min-h-screen flex items-center justify-center p-5">
        <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
          <div className="mb-5 flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="h-14 w-14" />
            <p className="font-display text-xl font-extrabold text-brand-purple">JAMII ONE</p>
          </div>
          <h1 className="font-display text-xl font-bold text-brand-ink">Sign-in setup is not finished</h1>
          <p className="mt-3 text-sm leading-6 text-brand-inkLight">
            The app is not accepting accounts yet. The site owner must configure the Supabase project URL and publishable key in the hosting settings, then run the database setup script. No account data is being collected.
          </p>
        </section>
      </main>
    );
  }

  const client = supabase;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setNotice('');

    if (mode === 'signup') {
      const [year, month, day] = birthDate.split('-').map(Number);
      const today = new Date();
      const isUnder18 = !year || year > today.getFullYear() - 18
        || (year === today.getFullYear() - 18
          && (month > today.getMonth() + 1
            || (month === today.getMonth() + 1 && day > today.getDate())));
      if (!name.trim() || !/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
        setError('Enter your name and a username (3–24 letters, numbers, or underscores).');
        return;
      }
      if (isUnder18) {
        setError('Sign-up is currently limited to adults (18+). Child accounts are unavailable until verified parental consent is in place.');
        return;
      }
    }

    if (mode === 'signup' && password.length < 12) {
      setError('Use a password with at least 12 characters.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'login') {
        const { error: authError } = await client.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
      } else {
        const { data, error: authError } = await client.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: name.trim(),
              username: username.trim().toLowerCase(),
              date_of_birth: birthDate,
            },
          },
        });
        if (authError) throw authError;
        if (!data.session) setNotice('Check your email for the verification link, then return here to sign in.');
      }
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (session) {
    return (
      <main className="min-h-screen flex items-center justify-center p-5">
        <section className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-card">
          <div className="mb-6 flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="h-14 w-14" />
            <div>
              <p className="font-display text-xl font-extrabold text-brand-purple">JAMII ONE</p>
              <p className="text-sm text-brand-inkLight">Account verification complete</p>
            </div>
          </div>
          <p className="font-semibold text-brand-ink">You’re signed in.</p>
          <p className="mt-2 text-sm leading-6 text-brand-inkLight">
            This confirms Supabase authentication is connected. The social feed, messaging, uploads, moderation, and child-safety systems are not connected to the live database yet. We’re keeping demo content hidden so it can’t be mistaken for real users or real activity.
          </p>
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              setError('');
              setNotice('');
              if (newPassword.length < 12) {
                setError('Use a new password with at least 12 characters.');
                return;
              }
              setBusy(true);
              const { error: updateError } = await client.auth.updateUser({ password: newPassword });
              setBusy(false);
              if (updateError) setError(updateError.message);
              else { setNewPassword(''); setNotice('Password updated.'); }
            }}
            className="mt-5 space-y-3"
          >
            <label className="block text-sm font-medium text-brand-ink">
              Set or change password
              <input required minLength={12} type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="mt-1.5 w-full rounded-xl bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-brand-purple/30" />
            </label>
            <button disabled={busy} className="w-full rounded-2xl border border-brand-purple py-3 font-semibold text-brand-purple disabled:opacity-60">
              Update password
            </button>
          </form>
          {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="mt-3 rounded-xl bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
          <button
            onClick={() => void client.auth.signOut()}
            className="mt-6 w-full rounded-2xl bg-brand-purple py-3 font-semibold text-white"
          >
            Sign out
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-7 shadow-card sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <img src="/favicon.svg" alt="JAMII ONE app icon" className="h-14 w-14" />
          <div>
            <p className="font-display text-xl font-extrabold text-brand-purple">JAMII ONE</p>
            <p className="text-sm text-brand-inkLight">One family across the world</p>
          </div>
        </div>
        <h1 className="font-display text-2xl font-bold text-brand-ink">
          {mode === 'signup' ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-2 text-sm text-brand-inkLight">
          {mode === 'signup' ? 'Start with a verified email. Adult sign-up only for now.' : 'Sign in with your verified email.'}
        </p>
        <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <>
              <Field label="Your name" value={name} onChange={setName} autoComplete="name" />
              <Field label="Username" value={username} onChange={(v) => setUsername(v.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 24))} autoComplete="username" />
              <label className="block text-sm font-medium text-brand-ink">
                Date of birth — 18+ only
                <input required type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} max={new Date().toISOString().slice(0, 10)} className="mt-1.5 w-full rounded-xl bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-brand-purple/30" />
              </label>
            </>
          )}
          <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" />
          <label className="block text-sm font-medium text-brand-ink">
            Password (12+ characters)
            <input required minLength={mode === 'signup' ? 12 : undefined} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="mt-1.5 w-full rounded-xl bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-brand-purple/30" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
          <button disabled={busy} className="w-full rounded-2xl bg-brand-purple py-3.5 font-semibold text-white transition-colors hover:bg-brand-purple-dark disabled:opacity-60">
            {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <button
          onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError(''); setNotice(''); }}
          className="mt-5 w-full text-center text-sm font-semibold text-brand-purple"
        >
          {mode === 'signup' ? 'Already have an account? Sign in' : 'New to JAMII ONE? Create an account'}
        </button>
        {mode === 'login' && (
          <button
            onClick={async () => {
              if (!email.trim()) { setError('Enter your email first, then request a reset link.'); return; }
              const { error: resetError } = await client.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
              if (resetError) setError(resetError.message);
              else setNotice('If an account exists for that email, a password reset link will be sent.');
            }}
            className="mt-3 w-full text-center text-sm text-brand-inkLight"
          >
            Forgot password?
          </button>
        )}
        <p className="mt-6 text-center text-xs leading-5 text-brand-inkLight">
          Under-18 accounts are disabled until verified parental consent and child-safety systems are ready.
        </p>
      </section>
    </main>
  );
}

function Field({ label, value, onChange, type = 'text', autoComplete }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-medium text-brand-ink">
      {label}
      <input required type={type} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} className="mt-1.5 w-full rounded-xl bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-brand-purple/30" />
    </label>
  );
}
