import React from 'react';
import { clipFallback } from './siteData';

function pauseOtherClips(event) {
  document.querySelectorAll('.clip_video').forEach((clip) => {
    if (clip !== event.currentTarget) {
      clip.pause();
    }
  });
}

function LiveClipCard({ clip, caption = { title: clip.title } }) {
  return (
    <article className="live_clip_card">
      <video
        className={`clip_video clip_video-${clip.orientation}`}
        controls
        preload="metadata"
        onPlay={pauseOtherClips}
        onLoadedMetadata={(event) => {
          if (clip.startAt) {
            event.currentTarget.currentTime = clip.startAt;
          }
        }}
      >
        <source src={clip.path} type="video/mp4" />
        {clipFallback}
      </video>
      <div className="clip_copy">
        {caption.eyebrow ? <span>{caption.eyebrow}</span> : null}
        <strong>{caption.title}</strong>
        {caption.note ? <p>{caption.note}</p> : null}
      </div>
    </article>
  );
}

export default LiveClipCard;
