import Logo from "../ui/Logo";

const columns = {
  Genre: ["Aksi", "Anak-anak", "Anime", "Britania", "Drama"],
  Bantuan: ["FAQ", "Kontak Kami", "Privasi", "Syarat & Ketentuan"],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__copy">Hak Cipta © 2023 Chill. All Rights Reserved.</p>
        </div>
        {Object.entries(columns).map(([heading, items]) => (
          <div key={heading}>
            <h4 className="footer__heading">{heading}</h4>
            <ul className="footer__list">
              {items.map((i) => (
                <li key={i}>
                  <a href="#">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
