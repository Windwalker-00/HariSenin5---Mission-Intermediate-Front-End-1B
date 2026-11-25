import Logo from "../ui/Logo";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth">
      <div className="auth__card">
        <div className="auth__header">
          <Logo large />
          <h1 className="auth__title">{title}</h1>
          <p className="auth__subtitle">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
