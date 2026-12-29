import React, { useState } from 'react';
import ActionRow from './ActionRow';
import HeroCard from './HeroCard';
import InfoCard from './InfoCard';
import LiveClipCard from './LiveClipCard';
import PageIntro from './PageIntro';
import SectionHeading from './SectionHeading';
import { liveClips, pageCopy, pastShows, upcomingShows } from './siteData';
import usePageTitle from './usePageTitle';

const { shows: copy } = pageCopy;

function Shows() {
  usePageTitle(copy.tabTitle);
  const [view, setView] = useState('upcoming');
  const visibleShows = view === 'past' ? pastShows : upcomingShows;

  return (
    <section className="page">
      <PageIntro copy={copy.intro} actionsClassName="shows_intro_actions">
        <HeroCard card={copy.intro.card} imageId="livePrimary" />
      </PageIntro>

      <div className="content_frame section_shell">
        <SectionHeading copy={copy.schedule} />

        {pastShows.length > 0 ? (
          <div
            className="show_archive_toggle"
            role="tablist"
            aria-label={copy.schedule.toggleLabel}
          >
            {['past', 'upcoming'].map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={view === name}
                className={`show_archive_toggle_button${view === name ? ' is-active' : ''}`}
                onClick={() => setView(name)}
              >
                {copy.schedule[name]}
              </button>
            ))}
          </div>
        ) : null}

        {visibleShows.length > 0 ? (
          <div className="show_grid">
            {visibleShows.map((show) => (
              <article className="info_card" key={show.id}>
                <span>{show.date}</span>
                <strong>{show.title}</strong>
                <p>{show.venue}</p>
                <p>{show.city}</p>
                <p>{show.note}</p>
              </article>
            ))}
          </div>
        ) : (
          <InfoCard copy={copy.schedule.empty} className="show_archive_empty" />
        )}
      </div>

      <div className="content_frame section_shell">
        <SectionHeading
          copy={copy.clips}
          className="section_heading-live"
        />
        <div className="live_clip_grid">
          {liveClips.map((clip) => (
            <LiveClipCard key={clip.path} clip={clip} />
          ))}
        </div>
      </div>

      <div className="content_frame section_shell booking_section">
        <SectionHeading
          copy={copy.booking}
          className="section_heading-booking"
        />
        <div className="booking_split">
          <InfoCard copy={copy.booking.contact}>
            <ActionRow actions={copy.booking.actions} />
          </InfoCard>
          <InfoCard copy={copy.booking.include} />
        </div>
      </div>
    </section>
  );
}

export default Shows;
