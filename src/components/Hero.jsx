import { barberData } from "../data/barberData";

function Hero() {
  const smsLink = barberData.phone
    ? `sms:${barberData.phone}`
    : "#book";

  return (
    <section id="home" className="hero">
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-image-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-location">
          Van Nuys, California
        </p>

        <h1>{barberData.businessName}</h1>

        <p className="hero-tagline">
          {barberData.tagline}
        </p>

        <p className="hero-availability">
          Tuesday–Saturday
          <span aria-hidden="true">•</span>
          10:00 AM–6:00 PM
        </p>

        <div className="hero-actions">
          <a href="#book" className="primary-button">
            Request Appointment
          </a>

          <a href="#services" className="secondary-button">
            View Services
          </a>
        </div>

        <div className="hero-quick-links">
          {barberData.instagram.url && (
            <a
              href={barberData.instagram.url}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          )}

          <a href={smsLink}>
            Call / Text
          </a>

          <a href={`mailto:${barberData.email}`}>
            Email
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="hero-scroll-cue"
        aria-label="Scroll to services"
      >
        <span>Services</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Hero;