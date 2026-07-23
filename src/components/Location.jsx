import { barberData } from "../data/barberData";

function Location() {
  const { location, hours } = barberData;

  return (
    <section id="location" className="page-section location-section">
      <div className="section-heading">
        <p className="eyebrow">Visit</p>
        <h2>{location.shopName}</h2>
      </div>

      <address>
        {location.street}
        <br />
        {location.city}, {location.state} {location.zip}
      </address>

      <div className="hours-list">
        {hours.map((schedule) => (
          <div className="hours-row" key={schedule.days}>
            <span>{schedule.days}</span>
            <strong>{schedule.hours}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Location;