import React from 'react';
import HeroCard from './HeroCard';
import InfoCard from './InfoCard';
import PageIntro from './PageIntro';
import PillLinks from './PillLinks';
import SectionHeading from './SectionHeading';
import { joinListAction, newsletterConfig, pageCopy, socialLinks } from './siteData';
import usePageTitle from './usePageTitle';

const { contact: copy } = pageCopy;

function Contact() {
  usePageTitle(copy.tabTitle);
  const [sendEmail, readPress] = copy.intro.actions;

  return (
    <section className="page">
      <PageIntro
        copy={copy.intro}
        actions={
          newsletterConfig.actionUrl ? [sendEmail, joinListAction, readPress] : copy.intro.actions
        }
        actionsClassName="contact_intro_actions"
      >
        <HeroCard
          card={copy.intro.card}
          imageId="contactHero"
          className="contact_visual_card"
        />
      </PageIntro>

      <div className="content_frame section_shell booking_section">
        <SectionHeading
          copy={copy.prepare}
          className="section_heading-booking"
        />
        <div className="booking_split contact_details">
          {copy.prepare.cards.map((card) => (
            <InfoCard key={card.label} copy={card} />
          ))}
        </div>
      </div>

      <div className="content_frame section_shell">
        <SectionHeading
          copy={copy.elsewhere}
          className="section_heading-wide"
        />
        <PillLinks links={socialLinks} />
      </div>
    </section>
  );
}

export default Contact;
