import React from 'react';
import ActionLink from './ActionLink';
import { getVideoLink, getVideoThumbnail } from './siteData';

function VideoGrid({ videos }) {
  return (
    <div className="video_grid">
      {videos.map((video) => (
        <ActionLink
          key={video.videoId}
          className={`video_card video_card-${video.thumbnailCrop}`}
          href={getVideoLink(video.videoId)}
          style={{ backgroundImage: `url(${getVideoThumbnail(video.videoId)})` }}
        >
          <span>{video.type}</span>
          <strong>{video.title}</strong>
          <p>{video.note}</p>
        </ActionLink>
      ))}
    </div>
  );
}

export default VideoGrid;
