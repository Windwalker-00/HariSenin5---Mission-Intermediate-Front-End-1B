import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import Input from "../ui/Input";
import AuthDivider from "./AuthDivider";
import SocialButton from "./SocialButton";

const fields = [
  { id: "name", label: "Nama Lengkap", type: "text", placeholder: "Masukkan nama lengkap" },
  { id: "email", label: "Email", type: "email", placeholder: "Masukkan email" },
  { id: "phone", label: "No. HP", type: "tel", placeholder: "Masukkan no. HP" },
  { id: "password", label: "Kata Sandi", type: "password", placeholder: "Masukkan kata sandi" },
];

export default function RegisterForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {fields.map((f) => (
        <Input key={f.id} required {...f} />
      ))}

      <Button type="submit" full>
        Daftar
      </Button>
      <AuthDivider />
      <SocialButton>Daftar dengan Google</SocialButton>

      <p className="form__footer">
        Sudah punya akun?{" "}
        <Link to="/login" className="form__link">
          Masuk
        </Link>
      </p>
    </form>
  );
}
