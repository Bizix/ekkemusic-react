import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LiveClipVideo from './LiveClipVideo';
import {
  bookingInfo,
  imageAssignments,
  imageSizes,
  liveClips,
  pageCopy,
  pastShows,
  upcomingShows,
} from './siteData';
import usePageTitle from './usePageTitle';

const imageMap = Object.fromEntries(imageAssignments.map((image) => [image.id, image]));

function Shows() {
  usePageTitle('Shows | Ekke');
  const [showArchiveView, setShowArchiveView] = useState('upcoming');

  const renderClip = (clip) => (
    <article className="live_clip_card" key={clip.id}>
      <LiveClipVideo clip={clip} />
      <div className="clip_copy">
        <strong>{clip.title}</strong>
      </div>
    </article>
  );

  const visibleShows = showArchiveView === 'previous' ? pastShows : upcomingShows;

  const renderShow = (show) => (
    <article className="info_card show_card" key={show.id}>
      <span>{show.date}</span>
      <strong>{show.title}</strong>
      <p>{show.venue}</p>
      <p>{show.city}</p>
      <p>{show.note}</p>
    </article>
  );

  return (
    <section className="page">
      <div className="content_frame section_shell page_intro page_intro_shell">
        <div className="page_intro_split">
          <div className="page_intro_copy">
            <div className="eyebrow">{pageCopy.shows.intro.eyebrow}</div>
            <h1>{pageCopy.shows.intro.title}</h1>
            <p className="lead">{pageCopy.shows.intro.description}</p>
            <p className="hero_subcopy">
              Watch the clips, and reach out when the fit is real.
            </p>
            <div className="cta_row hero_cta_row shows_intro_actions">
              <a className="button button-primary" href={`mailto:${bookingInfo.email}`}>
                Email bookings
              </a>
              <Link className="button button-secondary" to="/press">
                Read press story
              </Link>
              <Link className="button button-secondary" to="/contact">
                Contact directly
              </Link>
            </div>
          </div>

          <aside className="hero_visual_card">
            <div className="hero_visual_media">
              <img
                loading="lazy"
                src={imageMap.livePrimary.src}
                srcSet={imageMap.livePrimary.srcSet}
                sizes={imageSizes.large}
                alt={imageMap.livePrimary.alt}
                width={imageMap.livePrimary.width}
                height={imageMap.livePrimary.height}
              />
            </div>
            <div className="hero_visual_copy">
              <span className="kicker">Stage proof</span>
              <strong>Live clips that show the records holding up on stage</strong>
            </div>
          </aside>
        </div>
      </div>

      <div className="content_frame section_shell">
        <div className="section_heading section_heading-centered">
          <div className="eyebrow">Schedule</div>
        </div>

        {pastShows.length > 0 ? (
          <div className="show_archive_toggle" role="tablist" aria-label="Show archive views">
            <button
              type="button"
              role="tab"
              aria-selected={showArchiveView === 'previous'}
              className={`show_archive_toggle_button${showArchiveView === 'previous' ? ' is-active' : ''}`}
              onClick={() => setShowArchiveView('previous')}
            >
              Past shows
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showArchiveView === 'upcoming'}
              className={`show_archive_toggle_button${showArchiveView === 'upcoming' ? ' is-active' : ''}`}
              onClick={() => setShowArchiveView('upcoming')}
            >
              Upcoming shows
            </button>
          </div>
        ) : null}

        {visibleShows.length > 0 ? (
          <div className="show_grid">
            {visibleShows.map(renderShow)}
          </div>
        ) : (
          <article className="info_card show_archive_empty">
            <span>Coming soon</span>
            <strong>No public dates yet.</strong>
            <p>New shows will appear here as soon as they are announced.</p>
          </article>
        )}
      </div>

      <div className="content_frame section_shell">
        <div className="section_heading section_heading-centered section_heading-live">
          <div className="eyebrow">{pageCopy.shows.clips.eyebrow}</div>
          <h2>{pageCopy.shows.clips.title}</h2>
          <p>{pageCopy.shows.clips.description}</p>
        </div>

        <div className="live_clip_grid">{liveClips.map(renderClip)}</div>
      </div>

      <div className="content_frame section_shell booking_section">
        <div className="section_heading section_heading-centered section_heading-booking">
          <div className="eyebrow">Bookings</div>
          <h2>Use the live proof, then bring a clear ask</h2>
          <p>{bookingInfo.summary}</p>
        </div>

        <div className="booking_split">
          <article className="info_card">
            <span>Booking contact</span>
            <strong>{bookingInfo.email}</strong>
            <p>{bookingInfo.note}</p>
            <div className="cta_row">
              <a className="button button-primary" href={`mailto:${bookingInfo.email}`}>
                Email bookings
              </a>
              <Link className="button button-secondary" to="/press">
                Read press story
              </Link>
            </div>
          </article>

          <article className="info_card">
            <span>What to include</span>
            <strong>Make the first message specific and easy to act on.</strong>
            <ul className="bullet_list">
              <li>Event type, venue, festival, or platform</li>
              <li>City and proposed date or date range</li>
              <li>Budget range, timeline, and important context</li>
              <li>Any supporting links or notes that help frame the ask</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Shows;
