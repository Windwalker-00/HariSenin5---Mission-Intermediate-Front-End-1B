import AuthLayout from "../components/auth/AuthLayout";
import RegisterForm from "../components/auth/RegisterForm";

export default function Register() {
  return (
    <AuthLayout title="Daftar" background="/images/bg-register.jpg" subtitle="Buat akun untuk mulai menonton">
      <RegisterForm />
    </AuthLayout>
  );
}
