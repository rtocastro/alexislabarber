// src/utils/bookingProvider.js

import { barberData } from "../data/barberData";

export const BOOKING_METHODS = {
  SMS: "sms",
  CALENDAR: "calendar",
  API: "api",
};

const ACTIVE_BOOKING_METHOD = BOOKING_METHODS.SMS;

function formatDate(dateValue) {
  if (!dateValue) return "Not selected";

  const [year, month, day] = dateValue.split("-").map(Number);

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

function formatTime(timeValue) {
  if (!timeValue) return "Not selected";

  const [hours, minutes] = timeValue.split(":").map(Number);

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(2000, 0, 1, hours, minutes));
}

function buildAppointmentMessage(booking) {
  return [
    `Hi ${barberData.barberName}! I'd like to request an appointment.`,
    "",
    `Name: ${booking.name}`,
    `Service: ${booking.service}`,
    `Preferred date: ${formatDate(booking.date)}`,
    `Preferred time: ${formatTime(booking.time)}`,
    `My phone number: ${booking.phone}`,
    "",
    "Additional details:",
    booking.notes?.trim() || "No additional details.",
    "",
    "I understand this appointment is not confirmed until you respond.",
  ].join("\n");
}

function submitBySms(booking) {
  if (!barberData.phone) {
    throw new Error("Alexis's phone number has not been configured.");
  }

  const message = buildAppointmentMessage(booking);
  const encodedMessage = encodeURIComponent(message);

  // This format works on most current iOS and Android devices.
  window.location.href = `sms:${barberData.phone}?body=${encodedMessage}`;
}

function submitByCalendar(booking) {
  // Later, this can redirect to Square, Calendly, Acuity, etc.
  // The booking object is already available here.
  console.log("Calendar booking data:", booking);

  throw new Error("Calendar booking has not been configured.");
}

async function submitByApi(booking) {
  // Future example:
  //
  // const response = await fetch("/api/appointments", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify(booking),
  // });
  //
  // if (!response.ok) {
  //   throw new Error("Appointment request failed.");
  // }

  console.log("API booking data:", booking);

  throw new Error("API booking has not been configured.");
}

export async function submitBooking(booking) {
  switch (ACTIVE_BOOKING_METHOD) {
    case BOOKING_METHODS.SMS:
      submitBySms(booking);
      return;

    case BOOKING_METHODS.CALENDAR:
      submitByCalendar(booking);
      return;

    case BOOKING_METHODS.API:
      await submitByApi(booking);
      return;

    default:
      throw new Error("The selected booking method is unsupported.");
  }
}