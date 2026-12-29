import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faApple,
  faInstagram,
  faSoundcloud,
  faSpotify,
  faTiktok,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import ActionLink from './ActionLink';

export const platformIcons = {
  instagram: faInstagram,
  tiktok: faTiktok,
  soundcloud: faSoundcloud,
  spotify: faSpotify,
  youtube: faYoutube,
  apple: faApple,
};

function PillLinks({ links, ariaLabel }) {
  return (
    <div className="pill_row home_platform_row" aria-label={ariaLabel}>
      {links.map((link) => (
        <ActionLink key={link.label} className="pill_link" href={link.href}>
          {link.id ? (
            <FontAwesomeIcon
              className="pill_link_icon"
              icon={platformIcons[link.id]}
              aria-hidden="true"
            />
          ) : null}
          {link.label}
        </ActionLink>
      ))}
    </div>
  );
}

export default PillLinks;
