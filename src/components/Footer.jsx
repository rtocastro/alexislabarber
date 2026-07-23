import { barberData } from "../data/barberData";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {currentYear} {barberData.businessName}
      </p>

      <p>Built with care by Rick Torres</p>
    </footer>
  );
}

export default Footer;