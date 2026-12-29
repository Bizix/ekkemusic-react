import React from 'react';
import FeaturedRelease from './FeaturedRelease';
import HeroCard from './HeroCard';
import PageIntro from './PageIntro';
import PillLinks from './PillLinks';
import SectionHeading from './SectionHeading';
import TrackGrid from './TrackGrid';
import { pageCopy, platformLinks } from './siteData';
import usePageTitle from './usePageTitle';

const { music: copy } = pageCopy;

function Music() {
  usePageTitle(copy.tabTitle);

  return (
    <section className="page">
      <PageIntro copy={copy.intro} actionsClassName="music_intro_actions">
        <HeroCard card={copy.intro.card} imageId="heroSupport" />
      </PageIntro>

      <div className="content_frame section_shell feature_section">
        <SectionHeading copy={copy.featured} />
        <FeaturedRelease />
      </div>

      <div className="content_frame section_shell">
        <SectionHeading
          copy={copy.tracks}
          className="section_heading-music"
        />
        <TrackGrid />
      </div>

      <div className="content_frame section_shell platforms_section">
        <SectionHeading copy={copy.platforms} />
        <PillLinks links={platformLinks} ariaLabel={copy.platforms.platformsLabel} />
      </div>
    </section>
  );
}

export default Music;
