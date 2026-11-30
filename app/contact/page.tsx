import type { Metadata } from "next";
import { Icon } from "../components/ui-icon";
import { availability, booking } from "../content";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Inquire about solo recitals, accompanying, and new music collaboration with Jackson Porter.",
};

export default function ContactPage() {
  return (
    <section className="shell interior contact-layout" aria-labelledby="booking-heading">
      <div>
        <header className="page-heading">
          <p className="eyebrow">Booking &amp; Inquiries</p>
          <h1 id="booking-heading">Contact</h1>
          <p className="lede">{availability}</p>
        </header>

        <div className="contact-details">
          <h2 className="eyebrow">Email</h2>
          {booking.email ? <a className="text-link" href={`mailto:${booking.email}`}>{booking.email}</a> : <p>your-email@example.com</p>}
          <div className="social-links">
            <a href={booking.instagram}>Instagram <Icon name="arrow-up-right" /></a>
            <a href={booking.youtube}>YouTube <Icon name="arrow-up-right" /></a>
          </div>
        </div>
      </div>
      <ContactForm email={booking.email} />
    </section>
  );
}
