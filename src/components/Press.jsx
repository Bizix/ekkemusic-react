import React from 'react';
import ActionRow from './ActionRow';
import HeroCard from './HeroCard';
import InfoCard from './InfoCard';
import PageIntro from './PageIntro';
import Photo from './Photo';
import PillLinks from './PillLinks';
import SectionHeading from './SectionHeading';
import { pageCopy } from './siteData';
import usePageTitle from './usePageTitle';

const { press: copy } = pageCopy;
const wideHeading = 'section_heading-wide';

function Press() {
  usePageTitle(copy.tabTitle);

  return (
    <section className="page">
      <PageIntro copy={copy.intro} actionsClassName="press_intro_actions">
        <HeroCard card={copy.intro.card} imageId="liveCloseup" />
      </PageIntro>

      <div className="content_frame section_shell">
        <SectionHeading copy={copy.visuals} className={wideHeading} />
        <div className="press_visual_split">
          {['daylight', 'livePrimary'].map((id) => (
            <div className="feature_media" key={id}>
              <Photo id={id} size="pair" />
            </div>
          ))}
        </div>
      </div>

      <div className="content_frame section_shell">
        <SectionHeading copy={copy.facts} />
        <div className="card_grid card_grid-tight">
          {copy.facts.items.map((fact) => (
            <article className="info_card compact" key={fact}>
              <strong>{fact}</strong>
            </article>
          ))}
        </div>
      </div>

      <div className="content_frame section_shell booking_section">
        <SectionHeading copy={copy.bios} className={wideHeading} />
        <div className="booking_split">
          {copy.bios.items.map((bio) => (
            <InfoCard key={bio.label} copy={bio} />
          ))}
        </div>
      </div>

      <div className="content_frame section_shell">
        <SectionHeading copy={copy.quickAccess} className={wideHeading} />
        <PillLinks links={copy.quickAccess.links} />
        <ActionRow
          actions={copy.quickAccess.actions}
          className="live_archive_cta press_quick_actions"
        />
      </div>
    </section>
  );
}

export default Press;
