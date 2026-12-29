import React from 'react';
import ActionLink from './ActionLink';

function ActionRow({ actions, className = '', primaryCount = 1 }) {
  return (
    <div className={`cta_row ${className}`.trim()}>
      {actions.map((action, index) => (
        <ActionLink
          key={action.label}
          className={`button button-${index < primaryCount ? 'primary' : 'secondary'}`}
          href={action.href}
        >
          {action.label}
        </ActionLink>
      ))}
    </div>
  );
}

export default ActionRow;
