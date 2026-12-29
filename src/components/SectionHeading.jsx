import React from 'react';

function SectionHeading({ copy, className = '' }) {
  return (
    <div className={`section_heading section_heading-centered ${className}`.trim()}>
      <div className="eyebrow">{copy.eyebrow}</div>
      {copy.title ? <h2>{copy.title}</h2> : null}
      {copy.description ? <p>{copy.description}</p> : null}
    </div>
  );
}

export default SectionHeading;
