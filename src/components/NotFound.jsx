import React from 'react';
import ActionRow from './ActionRow';
import { pageCopy } from './siteData';
import usePageTitle from './usePageTitle';

const { notFound: copy } = pageCopy;

function NotFound() {
  usePageTitle(copy.tabTitle);

  return (
    <section className="page">
      <div className="content_frame section_shell">
        <div className="section_heading section_heading-centered">
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>

        <ActionRow actions={copy.actions} className="live_archive_cta" />
      </div>
    </section>
  );
}

export default NotFound;
