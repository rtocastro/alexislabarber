import { barberData } from "../data/barberData";

function Services() {
  return (
    <section id="services" className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Choose your service</h2>
      </div>

      <div className="services-grid">
        {barberData.services.map((service) => (
          <article className="service-card" key={service.id}>
            <div className="service-card-heading">
              <h3>{service.name}</h3>
              <span>{service.price}</span>
            </div>

            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;