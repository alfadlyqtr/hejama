import AdminDashboard from './AdminDashboard';
import LoginForm from './login-form';
import { auth } from '@/lib/auth';

export default async function Page() {
  const session = await auth();
  return session ? <AdminDashboard /> : <LoginForm />;
}
