import type { Metadata } from "next";
import { upcomingPerformances } from "../content";

export const metadata: Metadata = {
  title: "Performances",
  description: "Competition awards, premieres, ensembles, and selected repertoire for Jackson Porter.",
};

const highlights = [
  {
    date: "2026",
    title: "MTAC Sonata/Sonatina Competition · 1st Place",
    description: "Performed Beethoven's Sonata in C minor, Op. 10 No. 1, at the Music Teachers' Association of California competition.",
  },
  {
    date: "2021",
    title: "International Piano Festival in Bulgaria · 3rd Place",
    description: "Performed Mozart's Sonata in C major, K. 330, and Chopin's Polonaise in A major, Op. 40 No. 1.",
  },
    {
    date: "2026",
    title: "World premiere of Romanze in D",
    description: "Premiered Wesley Stine's duet for violin and piano at a composer-hosted event in Seneca, South Carolina.",
  }
];

const ensembles = [
  { date: "2026", title: "Clemson Tiger Band", description: "Trumpet" },
  { date: "2024-2026", title: "Eagle Rock Symphonic Band", description: "First-chair trumpet and section leader" },
  { date: "2022-2026", title: "Eagle Rock Latin Jazz Band", description: "Keyboard" },
];

const repertoire = [
  { period: "Classical", works: ["Beethoven · Sonata in C minor, Op. 10 No. 1", "Mozart · Sonata No. 11 in A Major K. 331", "Schubert · Impromptu in G-flat Major Op. 90 No. 3", "Mozart · Violin Concerto No. 4 (orchestral reduction)"] },
  { period: "Romantic", works: ["Chopin · Ballade No. 3 in A-flat Major", "Brahms · Intermezzo Op. 118 No. 2", "Chopin · Polonaise in A major, Op. 40 No. 1", 'Chopin · Etude Op. 10 No. 5 "Black Keys"'] },
  { period: "Contemporary", works: ["Wesley Stine · Romanze in D"] },
  { period: "Baroque", works: ["J.S. Bach · Prelude and Fugue in B-flat Major BWV 866"] },
];

function PerformanceList({ entries }: { entries: typeof highlights }) {
  return (
    <ul className="performance-list">
      {entries.map(({ date, title, description }) => (
        <li key={title}>
          <p className="event-date">{date}</p>
          <div><h3>{title}</h3><p>{description}</p></div>
        </li>
      ))}
    </ul>
  );
}

export default function PerformancesPage() {
  return (
    <div className="shell interior">
      <header className="page-heading"><h1>Performances</h1></header>

      {upcomingPerformances.length > 0 && (
        <section className="split-section" aria-labelledby="upcoming-heading">
          <h2 id="upcoming-heading">Upcoming Performances</h2>
          <PerformanceList entries={upcomingPerformances.map(({ date, title, venue }) => ({ date, title, description: venue }))} />
        </section>
      )}

      <section className="split-section" aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">Highlights</h2>
        <PerformanceList entries={highlights} />
      </section>

      <section className="split-section" aria-labelledby="ensembles-heading">
        <h2 id="ensembles-heading">Ensembles</h2>
        <PerformanceList entries={ensembles} />
      </section>

      <section className="split-section" aria-labelledby="repertoire-heading">
        <h2 id="repertoire-heading">Repertoire</h2>
        <div className="repertoire-grid">
          {repertoire.map(({ period, works }) => (
            <div key={period}>
              <h3>{period}</h3>
              {works.length > 0 ? <ul>{works.map((work) => <li key={work}>{work}</li>)}</ul> : <p>Selections forthcoming.</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
