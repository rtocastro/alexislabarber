// src/components/BookingForm.jsx

import { useState } from "react";
import { barberData } from "../data/barberData";
import { submitBooking } from "../utils/bookingProvider";

const initialFormData = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  notes: "",
};

function getLocalDate() {
  const now = new Date();
  const timezoneOffset = now.getTimezoneOffset() * 60_000;

  return new Date(now.getTime() - timezoneOffset)
    .toISOString()
    .split("T")[0];
}

function BookingForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await submitBooking(formData);
    } catch (bookingError) {
      console.error(bookingError);

      setError(
        "The text message could not be opened. Please contact Alexis directly."
      );
    }
  }

  return (
    <section id="book" className="page-section booking-section">
      <div className="section-heading">
        <p className="eyebrow">Appointments</p>
        <h2>Request your next cut</h2>

        <p className="booking-intro">
          Enter your preferred appointment details. We’ll prepare a text
          message for you to review and send to Alexis.
        </p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-form-row">
          <label>
            <span>Your name</span>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </label>

          <label>
            <span>Your phone number</span>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              inputMode="tel"
              placeholder="(818) 555-1234"
              required
            />
          </label>
        </div>

        <label>
          <span>Service</span>

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Select a service</option>

            {barberData.services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name} — {service.price}
              </option>
            ))}
          </select>
        </label>

        <div className="booking-form-row">
          <label>
            <span>Preferred date</span>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={getLocalDate()}
              required
            />
          </label>

          <label>
            <span>Preferred time</span>

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              min="10:00"
              max="18:00"
              step="900"
              required
            />
          </label>
        </div>

        <label>
          <span>Anything Alexis should know?</span>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="5"
            placeholder="Haircut style, beard details, design request, or another preferred time..."
          />
        </label>

        {error && (
          <p className="booking-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="booking-submit-button">
          Continue to Text
        </button>

        <p className="booking-disclaimer">
          Your messaging app will open with the appointment details already
          filled in. Nothing is sent automatically.
        </p>

        <p className="booking-confirmation-note">
          Appointment requests are not confirmed until Alexis responds.
        </p>
      </form>
    </section>
  );
}

export default BookingForm;