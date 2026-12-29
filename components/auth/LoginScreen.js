'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { login } from '@/api/auth.api';
import { getTokenFromCookie, setTokenCookie } from '@/api/client';
import AuthForm from './AuthForm';
import AuthWindow from './AuthWindow';

const errors = {
  'Invalid credentials': 'That email and password don’t match. Try again.',
  'Email not verified':
    'Confirm your email first, using the link we sent you. To get a new link, create your account again with the same email.',
};

function Chat({ loading }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-white px-5 py-3 text-lg font-medium text-night">
        Where did I leave off?
      </p>
      <div className="flex gap-3">
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-night">
          <Sparkles className="h-4 w-4" />
        </span>
        {loading ? (
          <span className="flex h-10 items-center gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="think-dot h-2 w-2 rounded-full bg-haze"
                style={{ animationDelay: `${dot * 0.15}s` }}
              />
            ))}
          </span>
        ) : (
          <p className="pt-1 text-xl leading-relaxed">
            Log in and ask me. I’ll check your tasks, notes and work logs.
          </p>
        )}
      </div>
    </div>
  );
}

export default function LoginScreen() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (getTokenFromCookie()) router.replace('/dashboard');
    else if (new URLSearchParams(window.location.search).has('expired')) {
      setError('You’ve been logged out because your login expired. Log in again.');
    }
  }, [router]);

  const change = (next) => {
    setError('');
    setValues(next);
  };

  const submit = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await login(values.email.trim(), values.password);
      const token = data?.token || data?.data?.token;
      if (token) setTokenCookie(token);
      // Stay in the loading state until the dashboard replaces this page.
      router.replace('/dashboard');
    } catch (err) {
      const reason = err.response?.data?.error;
      setError(errors[reason] || reason || 'Couldn’t reach MiniDesk. Check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <AuthWindow aside={<Chat loading={loading} />}>
      <h1 className="font-display text-5xl font-semibold leading-none tracking-[-0.035em] text-white sm:text-6xl">
        Welcome back
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-haze">Log in to get back to your desk.</p>
      <AuthForm
        values={values}
        onChange={change}
        onSubmit={submit}
        loading={loading}
        serverError={error}
        submitLabel="Log in"
        loadingLabel="Logging in…"
        passwordAutoComplete="current-password"
      />
    </AuthWindow>
  );
}
