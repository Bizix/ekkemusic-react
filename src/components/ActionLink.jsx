import React from 'react';
import { Link } from 'react-router-dom';

// Opens a page of this site in place, an email link as is, and anything else in a new tab.
function ActionLink({ href, ...props }) {
  if (href.startsWith('/')) {
    return <Link to={href} {...props} />;
  }

  const newTab = href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' };

  return <a href={href} {...newTab} {...props} />;
}

export default ActionLink;
