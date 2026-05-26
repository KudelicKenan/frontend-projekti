import "../styles/Header.css";

function Header() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        F1 SpeedZone
      </div>

      <ul className="navbar-links">
        <li><a href="#hero">Početna</a></li>
        <li><a href="#about">O nama</a></li>
        <li><a href="#drivers">Vozači</a></li>
        <li><a href="#contact">Kontakt</a></li>
      </ul>

    </nav>
  );
}

export default Header;