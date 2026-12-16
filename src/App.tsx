import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import Auth from './pages/Auth';
import { supabase } from './lib/supabase';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) console.error('Unable to restore the Supabase session:', error.message);
      setSession(data.session);
      setReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setReady(true);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (!ready) {
    return <main className="min-h-screen flex items-center justify-center text-sm text-brand-inkLight">Connecting securely…</main>;
  }

  return (
    <Auth session={session} />
  );
}
