import Image from "next/image";
import Link from "next/link";
import { Icon } from "./components/ui-icon";
import { PerformanceVideo } from "./components/performance-video";
import { Recording } from "./content";

export type FeaturedRecording = Recording & {
  credit: string;
  description: string;
};

export default function HomePage() {
  const featured: FeaturedRecording = {
    title: "Carnival of the Animals", 
    composer: "Camille Saint-Saëns", 
    year: "2026", 
    embedUrl: "https://www.youtube.com/embed/fTW3JiRWQfY?si=XAu967mMU_v4pXd5&amp;start=1678",
    credit: "Clemson University Symphony Orchestra, conducted by Dr. Kimberly Souther",
    description: "Jackson Porter performs the final four movements of Camille Saint-Saëns' <em>Carnival of the Animals</em> (1886) in a 2026 recital at Clemson University.",
  };

  return (
    <>
      <section className="hero" aria-labelledby="home-heading">
        <div className="hero-visual">
          <Image
            src="/banner.jpg"
            alt="Jackson Porter performing at a Steinway grand piano"
            fill
            preload
            sizes="(max-width: 760px) 100vw, 66vw"
          />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Pianist &amp; Multi-Instrumentalist</p>
            <h1 id="home-heading">Jackson<br /> Porter</h1>
            <p className="hero-tagline">World premiere of <em>Romanze in D</em> (2026) <span className="tagline-divider">|</span>{" "}
              <span className="tagline-award">MTAC Sonata/Sonatina Competition 1st Place.</span>
            </p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/music">Watch &amp; Listen <Icon name="arrow" /></Link>
              <Link className="button button-ghost" href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell featured" aria-labelledby="featured-heading">
        <div className="featured-copy">
          <p className="eyebrow">Featured Performance</p>
          <h2 id="featured-heading">{featured.title}</h2>
          <p className="featured-credit">{featured.credit}</p>
          <p className="featured-description" dangerouslySetInnerHTML={{ __html: featured.description }} />
          <Link className="text-link" href="/music">Explore recordings <Icon name="arrow" /></Link>
        </div>
        <PerformanceVideo recording={featured} poster="/banner.jpg" />
      </section>
    </>
  );
}
