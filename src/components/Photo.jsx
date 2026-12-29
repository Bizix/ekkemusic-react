import React from 'react';
import { getPhoto } from './siteData';

// Just over the widest rendered width, so the browser never stretches a smaller photo.
const sizes = {
  large: '(max-width: 1100px) calc(100vw - 3rem), 660px',
  card: '(max-width: 1100px) calc(100vw - 3rem), 230px',
  // Two side by side at every width; 230px covers the height crop on phones.
  pair: '(max-width: 1100px) max(50vw, 230px), 600px',
};

function Photo({ id, size = 'large', loading }) {
  const { alt, ...photo } = getPhoto(id);

  // loading comes first: React sets attributes in order, and src starts the download.
  return <img loading={loading} {...photo} sizes={sizes[size]} alt={alt} />;
}

export default Photo;
