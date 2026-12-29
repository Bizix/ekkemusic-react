import React from 'react';
import Photo from './Photo';

// Shows children in place of the photo when there are any.
function HeroCard({ card, imageId, className = '', children }) {
  return (
    <aside className={`hero_visual_card ${className}`.trim()}>
      <div className="hero_visual_media">{children ?? <Photo id={imageId} loading="lazy" />}</div>
      <div className="hero_visual_copy">
        <span className="kicker">{card.kicker}</span>
        <strong>{card.title}</strong>
        {card.description ? <p>{card.description}</p> : null}
      </div>
    </aside>
  );
}

export default HeroCard;
