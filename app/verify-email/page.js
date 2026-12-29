import { Suspense } from 'react';
import AuthShell from '@/components/auth/AuthShell';
import VerifyEmailClient, { VerifyScreen } from './VerifyEmailClient';

export const metadata = { title: 'Confirm your email for MiniDesk' };

export default function VerifyEmailPage() {
  return (
    <AuthShell switchText="Already confirmed?" switchHref="/login" switchLabel="Log in">
      <Suspense fallback={<VerifyScreen status="loading" />}>
        <VerifyEmailClient />
      </Suspense>
    </AuthShell>
  );
}
