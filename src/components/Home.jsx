import React from 'react';
import { Link } from 'react-router-dom';
import LiveClipVideo from './LiveClipVideo';
import NewsletterForm from './NewsletterForm';
import StreamingPlatformLinks from './StreamingPlatformLinks';
import {
  bookingInfo,
  featuredRelease,
  getVideoThumbnail,
  heroData,
  imageAssignments,
  imageSizes,
  liveClips,
  newsletterConfig,
  pageCopy,
  topTracks,
  youtubeVideos,
} from './siteData';
import usePageTitle from './usePageTitle';

const imageMap = Object.fromEntries(imageAssignments.map((image) => [image.id, image]));

function renderAction(action) {
  const className =
    action.type === 'primary' ? 'button button-primary' : 'button button-secondary';

  if (action.external) {
    return (
      <a
        key={action.label}
        className={className}
        href={action.href}
        target="_blank"
        rel="noreferrer"
      >
        {action.label}
      </a>
    );
  }

  return (
    <Link key={action.label} className={className} to={action.href}>
      {action.label}
    </Link>
  );
}

function Home() {
  usePageTitle('Ekke | Music, Videos, Live Clips');
  const featuredYoutube = youtubeVideos.find((video) => video.featured);
  const supportingYoutube = youtubeVideos.filter((video) => !video.featured).slice(0, 3);
  const homepageClips = liveClips.filter((clip) => clip.homeCaption);

  return (
    <div className="page page-home">
      <section className="hero_section">
        <div className="content_frame hero_panel">
          <div className="hero_copy">
            <div className="eyebrow">{heroData.eyebrow}</div>
            <h1>{heroData.title}</h1>
            <p className="lead">{heroData.lead}</p>
            <p className="hero_subcopy">{heroData.location}</p>
            <div className="cta_row hero_cta_row">{heroData.ctas.map(renderAction)}</div>
          </div>

          <aside className="hero_visual_card">
            <div className="hero_visual_media">
              <img
                loading="lazy"
                src={imageMap.hero.src}
                srcSet={imageMap.hero.srcSet}
                sizes={imageSizes.large}
                alt={imageMap.hero.alt}
                width={imageMap.hero.width}
                height={imageMap.hero.height}
              />
            </div>
            <div className="hero_visual_copy">
              <span className="kicker">In focus</span>
              <strong>{featuredRelease.title}</strong>
              <p>{featuredRelease.description}</p>
            </div>
          </aside>
        </div>

      </section>

      <section className="content_frame section_shell feature_section">
        <div className="section_heading">
          <div className="eyebrow">{featuredRelease.eyebrow}</div>
          <h2>{featuredRelease.title}</h2>
          <p>The clearest record for the pressure, the chemistry, and why this release stands out.</p>
        </div>

        <div className="feature_split feature_split-featured">
          <div className="feature_media">
            <img
              src={imageMap[featuredRelease.imageId].src}
              srcSet={imageMap[featuredRelease.imageId].srcSet}
              sizes={imageSizes.large}
              alt={imageMap[featuredRelease.imageId].alt}
              width={imageMap[featuredRelease.imageId].width}
              height={imageMap[featuredRelease.imageId].height}
            />
          </div>

          <div className="feature_body">
            <p className="lead feature_lead">{featuredRelease.description}</p>
            <ul className="bullet_list">
              {featuredRelease.stats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cta_row">
              {featuredRelease.actions.map((action) => (
                <a
                  key={action.label}
                  className="button button-primary"
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="content_frame section_shell">
        <div className="section_heading section_heading-centered section_heading-watch">
          <div className="eyebrow">{pageCopy.home.watch.eyebrow}</div>
          <h2>{pageCopy.home.watch.title}</h2>
          <p>{pageCopy.home.watch.description}</p>
        </div>

        <div className="video_grid video_grid-home">
          <a
            className={`video_card video_card-lead video_card-${featuredYoutube.thumbnailCrop}`}
            href={featuredYoutube.href}
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundImage: `url(${getVideoThumbnail(featuredYoutube.videoId)})`,
            }}
          >
            <span>{featuredYoutube.type}</span>
            <strong>{featuredYoutube.title}</strong>
            <p>{featuredYoutube.note}</p>
          </a>

          {supportingYoutube.map((video) => (
            <a
              key={video.href}
              className={`video_card video_card-${video.thumbnailCrop}`}
              href={video.href}
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundImage: `url(${getVideoThumbnail(video.videoId)})`,
              }}
            >
              <span>{video.type}</span>
              <strong>{video.title}</strong>
              <p>{video.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="content_frame section_shell">
        <div className="section_heading section_heading-centered section_heading-live section_heading-live-home">
          <div className="eyebrow">{pageCopy.home.live.eyebrow}</div>
          <h2>{pageCopy.home.live.title}</h2>
          <p>{pageCopy.home.live.description}</p>
        </div>

        <div className="live_clip_grid live_clip_grid-home">
          {homepageClips.map((clip) => (
            <article className="live_clip_card" key={clip.id}>
              <LiveClipVideo clip={clip} />
              <div className="clip_copy">
                <span>{clip.homeCaption.eyebrow}</span>
                <strong>{clip.homeCaption.title}</strong>
                <p>{clip.homeCaption.note}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="cta_row live_archive_cta">
          <Link className="button button-secondary" to="/shows">
            {pageCopy.home.live.ctaLabel}
          </Link>
        </div>
      </section>

      <section className="content_frame section_shell">
        <div className="section_heading section_heading-centered section_heading-music section_heading-music-home">
          <div className="eyebrow">{pageCopy.home.music.eyebrow}</div>
          <h2>{pageCopy.home.music.title}</h2>
          <p>{pageCopy.home.music.description}</p>
        </div>

        <div className="card_grid">
          {topTracks.map((track) => (
            <a
              key={track.title}
              className="info_card track_card"
              href={track.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="media_thumb">
                <img
                  src={imageMap[track.imageId].src}
                  srcSet={imageMap[track.imageId].srcSet}
                  sizes={imageSizes.card}
                  alt={imageMap[track.imageId].alt}
                  width={imageMap[track.imageId].width}
                  height={imageMap[track.imageId].height}
                />
              </div>
              <span>{track.tag}</span>
              <strong>{track.title}</strong>
              <p>{track.note}</p>
            </a>
          ))}
        </div>

        <div className="home_platform_intro" aria-hidden="true">
          <h3>{pageCopy.home.music.platformsTitle}</h3>
        </div>

        <StreamingPlatformLinks
          ariaLabel="Listening platforms"
          className="pill_row home_platform_row"
        />
      </section>

      <section className="content_frame section_shell booking_section" id="newsletter">
        <div className="section_heading section_heading-centered section_heading-booking booking_intro">
          <div className="eyebrow">{pageCopy.home.booking.eyebrow}</div>
          <h2>{pageCopy.home.booking.title}</h2>
          <p>{pageCopy.home.booking.description}</p>
        </div>

        <div className={`booking_grid${newsletterConfig.actionUrl ? '' : ' booking_grid-single'}`}>
          {newsletterConfig.actionUrl ? <NewsletterForm /> : null}

          <article className="info_card booking_card">
            <h3>Performances, festivals, interviews, and collaborations</h3>
            <p>For bookings, interviews, features, and collaborations, reach out directly with the core details and a clear next step.</p>
            <Link className="button button-secondary" to="/contact">
              View contact details
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;
