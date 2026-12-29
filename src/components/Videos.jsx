import React, { useState } from 'react';
import ActionRow from './ActionRow';
import HeroCard from './HeroCard';
import PageIntro from './PageIntro';
import SectionHeading from './SectionHeading';
import VideoGrid from './VideoGrid';
import { featuredVideo, getVideoThumbnail, pageCopy, supportingVideos } from './siteData';
import usePageTitle from './usePageTitle';

const { videos: copy } = pageCopy;

function Videos() {
  usePageTitle(copy.tabTitle);
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(false);

  return (
    <section className="page">
      <PageIntro copy={copy.intro} actionsClassName="video_intro_actions">
        <HeroCard card={copy.intro.card}>
          {isHeroVideoPlaying ? (
            <iframe
              className="hero_visual_frame"
              src={`https://www.youtube.com/embed/${featuredVideo.videoId}?autoplay=1&rel=0`}
              title={copy.preview.playerTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={`hero_visual_preview hero_visual_preview-${featuredVideo.thumbnailCrop}`}
              onClick={() => setIsHeroVideoPlaying(true)}
              aria-label={copy.preview.playLabel}
            >
              <img
                loading="lazy"
                src={getVideoThumbnail(featuredVideo.videoId)}
                alt={copy.preview.thumbnailAlt}
                width={1280}
                height={720}
              />
              <span className="hero_visual_preview_button" aria-hidden="true" />
            </button>
          )}
        </HeroCard>
      </PageIntro>

      <div className="content_frame section_shell">
        <SectionHeading
          copy={copy.support}
          className="section_heading-watch"
        />
        <VideoGrid videos={supportingVideos} />
        <ActionRow actions={copy.support.actions} className="live_archive_cta" primaryCount={0} />
      </div>
    </section>
  );
}

export default Videos;
