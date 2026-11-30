import type { Metadata } from "next";
import { PerformanceVideo } from "../components/performance-video";
import { audioTrack, compositions, recordings } from "../content";

export const metadata: Metadata = {
  title: "Music",
  description: "Selected piano performances and original compositions by Jackson Porter.",
};

export default function MusicPage() {
  return (
    <div className="shell interior">
      <header className="page-heading">
        <p className="eyebrow">Music</p>
        <h1>Watch &amp; Listen</h1>
      </header>

      <div className="recording-grid">
        {recordings.map((recording) => (
          <article key={recording.title} className="recording">
            <PerformanceVideo recording={recording} />
            <div className="recording-info">
              <h2>{recording.title}</h2>
              <p>{recording.composer} <span aria-hidden="true">·</span> {recording.year}</p>
            </div>
          </article>
        ))}
      </div>

      {audioTrack.src && (
        <section className="split-section audio-section" aria-labelledby="audio-heading">
          <h2 id="audio-heading">Audio</h2>
          <div>
            <p>{audioTrack.title}</p>
            <audio controls preload="none" aria-label={audioTrack.title || "Performance audio"} src={audioTrack.src} />
          </div>
        </section>
      )}

      <section className="compositions-section" id="compositions" aria-labelledby="compositions-heading">
        <header className="compositions-heading">
          <p className="eyebrow">Original Works</p>
          <h2 id="compositions-heading">Compositions</h2>
          <p>Original works composed for ensemble.</p>
        </header>
        <ul className="composition-list">
          {compositions.map(({ title, description, year, instrumentation, video, recordingUrl, scoreUrl }) => (
            <li className={video ? "composition-with-video" : undefined} key={title}>
              <div className="composition-copy">
                <h3>{title}</h3>
                <p className="composition-meta">{instrumentation} <span aria-hidden="true">·</span> {year}</p>
                <p className="composition-description">{description}</p>
                {(recordingUrl || scoreUrl) && (
                  <div className="composition-links">
                    {recordingUrl && <a className="text-link" href={recordingUrl} aria-label={`Listen to ${title}`}>Listen</a>}
                    {scoreUrl && <a className="text-link" href={scoreUrl} aria-label={`View score for ${title}`}>View score</a>}
                  </div>
                )}
              </div>
              {video && <PerformanceVideo recording={video} />}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
