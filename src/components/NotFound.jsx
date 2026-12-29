import React from 'react';
import { Link } from 'react-router-dom';
import usePageTitle from './usePageTitle';

function NotFound() {
  usePageTitle('Page not found | Ekke');

  return (
    <section className="page">
      <div className="content_frame section_shell">
        <div className="section_heading section_heading-centered">
          <h1>Page not found</h1>
          <p>That link does not lead anywhere on this site.</p>
        </div>

        <div className="cta_row live_archive_cta">
          <Link className="button button-primary" to="/">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
