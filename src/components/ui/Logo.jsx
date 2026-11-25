export default function Logo({ large = false }) {
  return <span className={`logo ${large ? "logo--lg" : ""}`}>CHILL</span>;
}
