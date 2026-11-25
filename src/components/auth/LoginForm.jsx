import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import Input from "../ui/Input";
import AuthDivider from "./AuthDivider";
import SocialButton from "./SocialButton";

export default function LoginForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <Input id="email" label="Username / Email" type="email" placeholder="Masukkan email" required />
      <Input id="password" label="Kata Sandi" type="password" placeholder="Masukkan kata sandi" required />

      <div className="form__row">
        <span>
          Belum punya akun?{" "}
          <Link to="/register" className="form__link">
            Daftar
          </Link>
        </span>
        <a href="#">Lupa kata sandi?</a>
      </div>

      <Button type="submit" full>
        Masuk
      </Button>
      <AuthDivider />
      <SocialButton>Masuk dengan Google</SocialButton>
    </form>
  );
}
