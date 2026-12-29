import AuthShell from '@/components/auth/AuthShell';
import SignupScreen from '@/components/auth/SignupScreen';

export const metadata = { title: 'Create your MiniDesk account' };

export default function SignupPage() {
  return (
    <AuthShell switchText="Already have an account?" switchHref="/login" switchLabel="Log in">
      <SignupScreen />
    </AuthShell>
  );
}
