import React from 'react';

function pauseOtherClips(event) {
  document.querySelectorAll('.clip_video').forEach((clip) => {
    if (clip !== event.currentTarget) {
      clip.pause();
    }
  });
}

function LiveClipVideo({ clip }) {
  return (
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
      Your browser does not support the video tag.
    </video>
  );
}

export default LiveClipVideo;
