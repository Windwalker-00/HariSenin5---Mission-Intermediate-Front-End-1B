import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

export default function Login() {
  return (
    <AuthLayout title="Masuk" background="/images/bg-login.jpg" subtitle="Selamat datang kembali!">
      <LoginForm />
    </AuthLayout>
  );
}
