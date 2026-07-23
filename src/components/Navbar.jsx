import { barberData } from "../data/barberData";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-brand">
        {barberData.businessName}
      </a>

      <nav className="navbar-links" aria-label="Primary navigation">
        <a href="#services">Services</a>
        <a href="#gallery">Work</a>
        <a href="#location">Location</a>
        <a href="#book" className="navbar-book-button">
          Book
        </a>
      </nav>
    </header>
  );
}

export default Navbar;