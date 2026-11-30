import type { Metadata } from "next";
import { Icon } from "../components/ui-icon";
import { testimonials } from "../content";

export const metadata: Metadata = {
  title: "Press Kit",
  description: "Download Jackson Porter's résumé, biographies, press photo, and one-sheet for bookings and programs.",
};

const downloads = [
  { title: "Résumé", description: "Training, awards, and performance experience", format: "PDF", href: "/assets/jackson-porter-resume.pdf" },
  { title: "Short Bio", description: "A 50-word biography for programs and listings", format: "PDF", href: "/assets/jackson-porter-short-bio.pdf" },
  { title: "Long Bio", description: "A full biography for presenters and press", format: "PDF", href: "/assets/jackson-porter-long-bio.pdf" },
  { title: "High-Resolution Photos", description: "Original recital photograph · 1214 x 911 px", format: "JPG", href: "/banner.jpg", filename: "jackson-porter-recital.jpg" },
  { title: "One-Sheet", description: "A one-page overview for booking and programming", format: "PDF", href: "/assets/jackson-porter-one-sheet.pdf" },
];

export default function PressKitPage() {
  return (
    <div className="shell interior">
      <header className="page-heading">
        <h1>Press Kit</h1>
        <p className="lede">Download materials for booking, concert programs, and publicity.</p>
      </header>

      <ul className="download-list" aria-label="Press downloads">
        {downloads.map(({ title, description, format, href, filename }) => (
          <li key={title}>
            <div><h2>{title}</h2><p>{description}</p></div>
            <a className="button button-outline" href={href} download={filename ?? true} aria-label={`Download ${title} (${format})`}>
              <Icon name="download" /> {format}
            </a>
          </li>
        ))}
      </ul>

      {/* <section className="split-section testimonials" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading">Testimonials</h2>
        <div>
          {testimonials.length > 0 ? testimonials.map(({ quote, attribution }) => (
            <figure key={quote}><blockquote>{quote}</blockquote><figcaption>{attribution}</figcaption></figure>
          )) : <p>Testimonials from teachers and directors are forthcoming.</p>}
        </div>
      </section> */}
    </div>
  );
}
