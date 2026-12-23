export default function Logo({ large = false }) {
  return <img src="/images/logo.png" alt="Chill" className={`logo ${large ? "logo--lg" : ""}`} />;
}
