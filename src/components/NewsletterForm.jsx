import React from 'react';
import { newsletterConfig } from './siteData';

function NewsletterForm() {
  return (
    <div className="newsletter_shell">
      <div className="eyebrow">{newsletterConfig.eyebrow}</div>
      <h3>{newsletterConfig.heading}</h3>
      <p className="newsletter_description">{newsletterConfig.description}</p>

      <form className="newsletter_form" action={newsletterConfig.actionUrl} method="post">
        <label className="newsletter_label" htmlFor="home-email">
          <span className="sr_only">{newsletterConfig.inputLabel}</span>
          <input
            id="home-email"
            className="newsletter_input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={newsletterConfig.placeholder}
            required
          />
        </label>
        <input type="hidden" name="tag" value="website" />
        <input type="hidden" name="embed" value="1" />
        <button className="button button-primary newsletter_button" type="submit">
          {newsletterConfig.submitLabel}
        </button>
      </form>
    </div>
  );
}

export default NewsletterForm;
