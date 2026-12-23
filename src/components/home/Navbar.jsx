import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../ui/Logo";

const links = ["Series", "Film", "Daftar Saya"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="navbar__inner">
        <div className="navbar__left">
          <Logo />
          <ul className="navbar__links">
            {links.map((l) => (
              <li key={l}>
                <a href="#">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar__right">
          <img src="/images/avatar.png" alt="Profil" className="navbar__avatar" />
          <Link to="/login">Keluar</Link>
        </div>

        <button
          className="navbar__burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {open && (
        <ul className="navbar__mobile">
          {links.map((l) => (
            <li key={l}>
              <a href="#">{l}</a>
            </li>
          ))}
          <li>
            <Link to="/login">Keluar</Link>
          </li>
        </ul>
      )}
    </header>
  );
}
