import React from 'react';
import ActionLink from './ActionLink';
import ActionRow from './ActionRow';
import FeaturedRelease from './FeaturedRelease';
import HeroCard from './HeroCard';
import LiveClipCard from './LiveClipCard';
import NewsletterForm from './NewsletterForm';
import PillLinks from './PillLinks';
import SectionHeading from './SectionHeading';
import TrackGrid from './TrackGrid';
import VideoGrid from './VideoGrid';
import {
  featuredVideo,
  liveClips,
  newsletterConfig,
  pageCopy,
  platformLinks,
  supportingVideos,
} from './siteData';
import usePageTitle from './usePageTitle';

const { home: copy } = pageCopy;

function Home() {
  usePageTitle(copy.tabTitle);
  const homepageClips = liveClips.filter((clip) => clip.homeCaption);

  return (
    <div className="page">
      <section className="hero_section">
        <div className="content_frame hero_panel">
          <div className="hero_copy">
            <div className="eyebrow">{copy.hero.eyebrow}</div>
            <h1>{copy.hero.title}</h1>
            <p className="lead">{copy.hero.description}</p>
            <p className="hero_subcopy">{copy.hero.note}</p>
            <ActionRow actions={copy.hero.actions} className="hero_cta_row" />
          </div>

          <HeroCard card={copy.hero.card} imageId="hero" />
        </div>
      </section>

      <section className="content_frame section_shell feature_section">
        <SectionHeading copy={copy.featured} centered={false} />
        <FeaturedRelease />
      </section>

      <section className="content_frame section_shell">
        <SectionHeading
          copy={copy.watch}
          className="section_heading-watch"
        />
        <VideoGrid
          videos={[featuredVideo, ...supportingVideos.slice(0, 3)]}
          className="video_grid-home"
        />
      </section>

      <section className="content_frame section_shell">
        <SectionHeading
          copy={copy.live}
          className="section_heading-live section_heading-live-home"
        />
        <div className="live_clip_grid live_clip_grid-home">
          {homepageClips.map((clip) => (
            <LiveClipCard key={clip.path} clip={clip} caption={clip.homeCaption} />
          ))}
        </div>
        <ActionRow actions={copy.live.actions} className="live_archive_cta" primaryCount={0} />
      </section>

      <section className="content_frame section_shell">
        <SectionHeading
          copy={copy.music}
          className="section_heading-music section_heading-music-home"
        />
        <TrackGrid />

        <div className="home_platform_intro" aria-hidden="true">
          <h3>{copy.music.platformsTitle}</h3>
        </div>

        <PillLinks links={platformLinks} ariaLabel={copy.music.platformsLabel} />
      </section>

      <section className="content_frame section_shell booking_section" id="newsletter">
        <SectionHeading
          copy={copy.booking}
          className="section_heading-booking booking_intro"
        />

        <div className={`booking_grid${newsletterConfig.actionUrl ? '' : ' booking_grid-single'}`}>
          {newsletterConfig.actionUrl ? <NewsletterForm /> : null}

          <article className="info_card booking_card">
            <h3>{copy.booking.card.title}</h3>
            <p>{copy.booking.card.description}</p>
            <ActionLink className="button button-secondary" href={copy.booking.card.action.href}>
              {copy.booking.card.action.label}
            </ActionLink>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;
