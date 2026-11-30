import Image from "next/image";
import type { Recording } from "../content";
import { Icon } from "./ui-icon";

export function PerformanceVideo({ recording, poster }: { recording: Recording; poster?: string }) {
  if (recording.embedUrl) {
    return (
      <div className="video-frame">
        <iframe
          src={recording.embedUrl}
          title={`${recording.composer} · ${recording.title}`}
          loading="lazy"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={poster ? "video-frame video-with-poster" : "video-frame video-placeholder"}>
      {poster && <Image src={poster} alt="" fill sizes="(max-width: 760px) 100vw, 56vw" />}
      <div className="video-status">
        <span className="video-symbol"><Icon name="play" /></span>
        <span>Recording coming soon</span>
      </div>
    </div>
  );
}
