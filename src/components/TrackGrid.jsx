import React from 'react';
import ActionLink from './ActionLink';
import Photo from './Photo';
import { topTracks } from './siteData';

function TrackGrid() {
  return (
    <div className="card_grid">
      {topTracks.map((track) => (
        <ActionLink key={track.title} className="info_card track_card" href={track.href}>
          <div className="media_thumb">
            <Photo id={track.imageId} size="card" />
          </div>
          <span>{track.tag}</span>
          <strong>{track.title}</strong>
          <p>{track.note}</p>
        </ActionLink>
      ))}
    </div>
  );
}

export default TrackGrid;
