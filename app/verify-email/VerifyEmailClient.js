'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { verifyEmail } from '@/api/auth.api';
import AuthWindow from '@/components/auth/AuthWindow';
import SetupTasks from '@/components/auth/SetupTasks';

const primary =
  'cursor-pointer rounded-full bg-white px-8 py-4 text-lg font-semibold text-night transition-colors hover:bg-mist/85';
const secondary =
  'rounded-full border border-white/30 px-6 py-4 text-lg font-medium text-white transition-colors hover:bg-white/10';

const newLink = 'To get a new one, create your account again with the same email.';

const screens = {
  loading: { title: 'Confirming your email', text: 'This only takes a moment.' },
  success: { title: 'Your email is confirmed', text: 'Your desk is ready. Taking you to log in…' },
  expired: { title: 'This link has expired', text: `Links work for 24 hours. ${newLink}` },
  invalid: { title: 'This link doesn’t work', text: `It may be incomplete. Open it from the email again. ${newLink}` },
  offline: {
    title: 'We couldn’t confirm your email',
    text: 'MiniDesk didn’t respond. Check your connection and try again.',
  },
};

function Dots() {
  return (
    <div aria-hidden="true" className="mt-9 flex h-15 items-center gap-2">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="think-dot h-3 w-3 rounded-full bg-white"
          style={{ animationDelay: `${dot * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export function VerifyScreen({ status, onRetry }) {
  const { title, text } = screens[status];

  return (
    <AuthWindow aside={<SetupTasks email password confirmed={status === 'success'} />}>
      <div role="status">
        <h1 className="text-balance font-display text-5xl font-semibold leading-none tracking-[-0.035em] text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-haze">{text}</p>
      </div>

      {status === 'loading' ? (
        <Dots />
      ) : (
        <div className="mt-9 flex flex-wrap gap-3">
          {status === 'success' && (
            <Link href="/login" className={primary}>
              Log in
            </Link>
          )}
          {status === 'offline' && (
            <button type="button" onClick={onRetry} className={primary}>
              Try again
            </button>
          )}
          {(status === 'expired' || status === 'invalid') && (
            <>
              <Link href="/signup" className={primary}>
                Get a new link
              </Link>
              <Link href="/login" className={secondary}>
                Log in
              </Link>
            </>
          )}
        </div>
      )}
    </AuthWindow>
  );
}

export default function VerifyEmailClient() {
  const token = useSearchParams().get('token');
  const router = useRouter();
  const [status, setStatus] = useState(token ? 'loading' : 'invalid');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;

    verifyEmail(token)
      .then(() => active && setStatus('success'))
      .catch((err) => {
        if (!active) return;
        const code = err.response?.status;
        if (!code || code >= 500) setStatus('offline');
        else setStatus(err.response.data?.error === 'Verification token expired' ? 'expired' : 'invalid');
      });

    return () => {
      active = false;
    };
  }, [token, attempt]);

  useEffect(() => {
    if (status !== 'success') return undefined;
    const timer = setTimeout(() => router.push('/login'), 4000);
    return () => clearTimeout(timer);
  }, [status, router]);

  const retry = () => {
    setStatus('loading');
    setAttempt((value) => value + 1);
  };

  return <VerifyScreen status={status} onRetry={retry} />;
}
