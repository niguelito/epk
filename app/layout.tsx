import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "./components/ui-icon";
import { Navigation } from "./components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Jackson Porter | Pianist & Multi-Instrumentalist",
    template: "%s | Jackson Porter",
  },
  description:
    "Official electronic press kit for Jackson Porter, classical pianist, trumpeter, and Performing Arts student at Clemson University.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="shell site-header-inner">
            <Link className="wordmark" href="/">Jackson Porter<span aria-hidden="true" /></Link>
            <Navigation />
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell">
            <div className="footer-main">
              <div>
                <Link className="wordmark" href="/">Jackson Porter<span aria-hidden="true" /></Link>
                <p>Pianist &amp; Multi-Instrumentalist</p>
              </div>
              <nav className="footer-links" aria-label="Footer">
                <Link href="/press-kit">Press Kit</Link>
                <Link href="/contact">Booking Inquiries <Icon name="arrow-up-right" /></Link>
              </nav>
            </div>
            <p className="copyright">&copy; Jackson Porter</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
