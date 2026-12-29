import React, { useState } from 'react';
import { newsletterConfig } from './siteData';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ status: 'idle', message: '' });
  const isLoading = state.status === 'loading';

  async function handleSubmit(event) {
    event.preventDefault();

    if (!emailPattern.test(email)) {
      setState({ status: 'error', message: newsletterConfig.invalidMessage });
      return;
    }

    setState({ status: 'loading', message: newsletterConfig.loadingMessage });

    try {
      const response = await fetch(newsletterConfig.actionUrl, {
        method: 'POST',
        body: new URLSearchParams({ email, tag: 'website', embed: '1' }),
      });

      if (!response.ok) {
        throw new Error(`Signup rejected with status ${response.status}`);
      }

      setState({ status: 'success', message: newsletterConfig.successMessage });
      setEmail('');
    } catch {
      setState({ status: 'error', message: newsletterConfig.errorMessage });
    }
  }

  return (
    <div className="newsletter_shell">
      <div className="eyebrow">{newsletterConfig.eyebrow}</div>
      <h3>{newsletterConfig.heading}</h3>
      <p className="newsletter_description">{newsletterConfig.description}</p>

      <form className="newsletter_form" onSubmit={handleSubmit}>
        <label className="newsletter_label" htmlFor="home-email">
          <span className="sr_only">{newsletterConfig.inputLabel}</span>
          <input
            id="home-email"
            className="newsletter_input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={newsletterConfig.placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <button
          className="button button-primary newsletter_button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? newsletterConfig.loadingLabel : newsletterConfig.submitLabel}
        </button>
      </form>

      {state.message ? (
        <p
          className={`newsletter_status newsletter_status-${state.status}`}
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

export default NewsletterForm;
