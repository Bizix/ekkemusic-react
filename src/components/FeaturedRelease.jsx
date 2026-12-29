import React from 'react';
import ActionRow from './ActionRow';
import Photo from './Photo';
import { featuredRelease } from './siteData';

function FeaturedRelease() {
  return (
    <div className="feature_split feature_split-featured">
      <div className="feature_media">
        <Photo id={featuredRelease.imageId} />
      </div>

      <div className="feature_body">
        <p className="lead feature_lead">{featuredRelease.description}</p>
        <ul className="bullet_list">
          {featuredRelease.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ActionRow actions={featuredRelease.actions} primaryCount={2} />
      </div>
    </div>
  );
}

export default FeaturedRelease;
