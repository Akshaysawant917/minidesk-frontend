'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signup } from '@/api/auth.api';
import AuthForm, { isEmail } from './AuthForm';
import AuthWindow from './AuthWindow';
import SetupTasks from './SetupTasks';

const errors = {
  'Email or username already exists': 'This email already has an account. Log in instead.',
  'Failed to send verification email': 'We couldn’t send your confirmation email. Check the address and try again.',
};

const focusOnMount = (node) => node?.focus();

export default function SignupScreen() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const change = (next) => {
    setError('');
    setValues(next);
  };

  const submit = async () => {
    setError('');
    setLoading(true);
    try {
      await signup(values.email.trim(), values.password);
      setSent(true);
    } catch (err) {
      const reason = err.response?.data?.error;
      setError(errors[reason] || reason || 'Couldn’t reach MiniDesk. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWindow aside={<SetupTasks email={sent || isEmail(values.email)} password={sent || values.password.length > 0} />}>
      {sent ? (
        <>
          <h1
            ref={focusOnMount}
            tabIndex={-1}
            className="font-display text-5xl font-semibold leading-none tracking-[-0.035em] text-white outline-none sm:text-6xl"
          >
            Check your email
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-haze">
            We sent a link to <strong className="wrap-anywhere font-semibold text-white">{values.email.trim()}</strong>.
            Open it within 24 hours to confirm your account, then log in.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-night transition-colors hover:bg-mist/85"
            >
              Log in
            </Link>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="cursor-pointer rounded-full border border-white/30 px-6 py-4 text-lg font-medium text-white transition-colors hover:bg-white/10"
            >
              Change email
            </button>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-balance font-display text-5xl font-semibold leading-none tracking-[-0.035em] text-white sm:text-6xl">
            Set up your desk
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-haze">
            One account for your tasks, notes and work logs.
          </p>
          <AuthForm
            values={values}
            onChange={change}
            onSubmit={submit}
            loading={loading}
            serverError={error}
            submitLabel="Create account"
            loadingLabel="Creating account…"
            passwordAutoComplete="new-password"
          />
        </>
      )}
    </AuthWindow>
  );
}
