import AuthShell from '@/components/auth/AuthShell';
import LoginScreen from '@/components/auth/LoginScreen';

export const metadata = { title: 'Log in to MiniDesk' };

export default function LoginPage() {
  return (
    <AuthShell switchText="New to MiniDesk?" switchHref="/signup" switchLabel="Create account">
      <LoginScreen />
    </AuthShell>
  );
}
