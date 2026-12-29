import React from 'react';

function InfoCard({ copy, className = '', children }) {
  return (
    <article className={`info_card ${className}`.trim()}>
      <span>{copy.label}</span>
      <strong>{copy.title}</strong>
      {copy.description ? <p>{copy.description}</p> : null}
      {copy.points ? (
        <ul className="bullet_list">
          {copy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
      {children}
    </article>
  );
}

export default InfoCard;
