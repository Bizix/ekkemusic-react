import React from 'react';
import ActionRow from './ActionRow';

function PageIntro({ copy, actions = copy.actions, actionsClassName, children }) {
  return (
    <div className="content_frame section_shell page_intro page_intro_shell">
      <div className="page_intro_split">
        <div className="page_intro_copy">
          <div className="eyebrow">{copy.eyebrow}</div>
          <h1>
            {/* Hyphenated words stay on one line. */}
            {copy.title.split(/(\S+-\S+)/).map((part, index) =>
              index % 2 ? (
                <span key={part} className="nowrap">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </h1>
          <p className="lead">{copy.description}</p>
          <p className="hero_subcopy">{copy.note}</p>
          <ActionRow actions={actions} className={`hero_cta_row ${actionsClassName}`} />
        </div>

        {children}
      </div>
    </div>
  );
}

export default PageIntro;
