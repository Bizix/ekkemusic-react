import React from 'react';

function SectionHeading({ copy, centered = true, className = '' }) {
  const alignment = centered ? 'section_heading-centered ' : '';

  return (
    <div className={`section_heading ${alignment}${className}`.trim()}>
      <div className="eyebrow">{copy.eyebrow}</div>
      {copy.title ? <h2>{copy.title}</h2> : null}
      {copy.description ? <p>{copy.description}</p> : null}
    </div>
  );
}

export default SectionHeading;
