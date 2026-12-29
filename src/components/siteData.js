// Every word a visitor sees lives in this file, except the title and description in index.html.

const bookingEmail = 'ekke.music.gh@gmail.com';

export const musicLink = 'https://open.spotify.com/artist/5PLFMpk4XHu8rdpKu4dIta';

// The id picks the icon in PillLinks.jsx.
export const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/itsekke/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@itsekke?lang=en' },
  { id: 'soundcloud', label: 'SoundCloud', href: 'https://soundcloud.com/itsekke' },
  { id: 'spotify', label: 'Spotify', href: musicLink },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@itsekke' },
  {
    id: 'apple',
    label: 'Apple Music',
    href: 'https://music.apple.com/ca/artist/ekke/1223175655?app=music&ign-mpt=uo%3D4',
  },
];

const getSocialLink = (id) => socialLinks.find((link) => link.id === id);

export const platformLinks = ['spotify', 'apple', 'soundcloud', 'youtube'].map(getSocialLink);

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/music', label: 'Music' },
  { href: '/videos', label: 'Videos' },
  { href: '/shows', label: 'Shows' },
  { href: '/press', label: 'Press' },
  { href: '/contact', label: 'Contact' },
];

export const footerLinks = navItems.filter((item) => item.href !== '/');

export const headerCopy = {
  brand: 'Ekke',
  brandLabel: 'Ekke home',
  logoAlt: 'Ekke logo',
  navLabel: 'Primary',
  listen: 'Listen',
  socialLabel: 'Streaming and social links',
};

export const footerCopy = {
  navLabel: 'Footer',
  updates: 'Get updates',
  owner: 'HTOP2',
};

const photos = {
  hero: {
    src: '/images/2026-refresh/neon-portrait-blue.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke posed in front of a bright neon sign.',
  },
  hdkn: {
    src: '/images/2026-refresh/live-stage-point.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke performing on stage and pointing into the crowd.',
  },
  featured: {
    src: '/images/2026-refresh/neon-window-reflection.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke turning away from a glowing neon storefront window.',
  },
  musicHero: {
    src: '/images/2026-refresh/teal-portrait-shades.jpg',
    width: 1080,
    height: 1080,
    alt: 'Ekke in octagonal sunglasses against a bright teal background.',
  },
  forecast: {
    src: '/images/2026-refresh/orange-room-plants.jpg',
    width: 1080,
    height: 1080,
    alt: 'Ekke sitting in a dim room lit orange, surrounded by plants.',
  },
  bke: {
    src: '/images/2026-refresh/live-arm-stretch.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke mid-move on stage with one arm stretched out.',
  },
  cameraz: {
    src: '/images/2026-refresh/black-portrait-shades.jpg',
    width: 1080,
    height: 1080,
    alt: 'Close-up of Ekke in sunglasses against a black background.',
  },
  showsHero: {
    src: '/images/2026-refresh/live-light-beams.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke rapping on stage with beams of light behind.',
  },
  pressLeft: {
    src: '/images/2026-refresh/skyline-portrait-haze.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke leaning on a wall with a hazy city skyline behind.',
  },
  pressRight: {
    src: '/images/2026-refresh/live-mic-beams.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke rapping into a mic under white stage beams.',
  },
  contactHero: {
    src: '/images/2026-refresh/live-mic-purple.jpg',
    width: 897,
    height: 1119,
    alt: 'Ekke holding a microphone under purple stage lighting.',
  },
  pressHero: {
    src: '/images/2026-refresh/live-closeup-red.jpg',
    width: 897,
    height: 1119,
    alt: 'Ekke performing close to the camera under red and pink lighting.',
  },
};

// Each photo also exists as <name>-480.jpg and <name>-720.jpg next to the original.
export function getPhoto(id) {
  const photo = photos[id];
  const name = photo.src.replace('.jpg', '');

  return {
    ...photo,
    srcSet: `${name}-480.jpg 480w, ${name}-720.jpg 720w, ${photo.src} ${photo.width}w`,
  };
}

// thumbnailCrop hides what is baked into a thumbnail: 'widescreen' black bars, 'framed' a white
// border, 'full' nothing. 'raised' keeps lettering in the picture clear of the card's text.
export const featuredVideo = {
  title: 'HDKN',
  videoId: 'wfmNJaa9FYg',
  thumbnailCrop: 'widescreen',
  type: 'MV',
  note: 'The official video.',
};

const collabVideo = {
  title: '4CAST feat. Lil B',
  videoId: 'zVYdPjNh5VU',
  thumbnailCrop: 'raised',
  type: 'COLLAB',
  note: 'The weather channel, but better.',
};

// Home shows the first three.
export const supportingVideos = [
  {
    title: 'CAMERAZ',
    videoId: 'jynFGRlWTBU',
    thumbnailCrop: 'framed',
    type: 'MV',
    note: 'Neon on, camera on.',
  },
  collabVideo,
  {
    title: 'Show and Prove Podcast',
    videoId: 'aubsAGgbldI',
    thumbnailCrop: 'full',
    type: 'PODCAST',
    note: 'Episode 4, with Shyang and Gold Kid.',
  },
  {
    title: 'Beat Street Cypher',
    videoId: 'KHLK5E5Kf78',
    thumbnailCrop: 'full',
    type: 'CYPHER',
    note: 'No hook. Just bars.',
  },
];

export function getVideoLink(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getVideoThumbnail(videoId) {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

const featuredTrack = {
  title: 'HDKN (feat. Bizix)',
  note: 'Bizix made the beat, then got on it.',
  href: 'https://soundcloud.com/itsekke/hdkn-feat-bizix',
  imageId: 'hdkn',
  tag: 'START HERE',
};

export const topTracks = [
  featuredTrack,
  {
    title: '4CAST (feat. Lil B)',
    note: 'Yes, that Lil B.',
    href: 'https://soundcloud.com/itsekke/4cast-gm-master2-48k24',
    imageId: 'forecast',
    tag: 'FEATURE',
  },
  {
    title: 'BKE',
    note: 'They not skibidi.',
    href: 'https://soundcloud.com/itsekke/bke',
    imageId: 'bke',
    tag: 'BOUNCE',
  },
  {
    title: 'CAMERAZ',
    note: "Don't play this one in traffic.",
    href: 'https://soundcloud.com/itsekke/cameraz-prod-bizix',
    imageId: 'cameraz',
    tag: 'FAST',
  },
];

// Buttons used in more than one place.
const actions = {
  listenSpotify: { label: 'Listen on Spotify', href: musicLink },
  watchHdkn: { label: 'Watch HDKN', href: getVideoLink(featuredVideo.videoId) },
  sendEmail: { label: 'Send an email', href: `mailto:${bookingEmail}` },
  emailPress: { label: 'Email for press', href: `mailto:${bookingEmail}` },
  pressInfo: { label: 'Press info', href: '/press' },
  contact: { label: 'Contact', href: '/contact' },
};

export const featuredRelease = {
  description: featuredTrack.note,
  imageId: 'featured',
  actions: [
    { label: 'Play HDKN', href: featuredTrack.href },
    { ...actions.watchHdkn, label: 'Watch the video' },
  ],
};

export const clipFallback = 'Your browser does not support the video tag.';

// Home shows the first two.
export const liveClips = [
  {
    title: 'Live clip 1',
    path: '/videos/live/ekke-live-clip-1.mp4',
    orientation: 'landscape',
    startAt: 0.1,
  },
  {
    title: 'Live clip 2',
    path: '/videos/live/ekke-live-clip-2.mp4',
    orientation: 'landscape',
  },
  {
    title: 'Live clip 3',
    path: '/videos/live/ekke-live-clip-3.mp4',
    orientation: 'landscape',
  },
  {
    title: 'Live clip 4',
    path: '/videos/live/ekke-live-clip-4.mp4',
    orientation: 'portrait',
  },
];

// Each show needs an id, title, date, venue, city and note.
export const pastShows = [];

export const upcomingShows = [];

const shortBio =
  'Ekke (pronounced AyKay) is a rapper and songwriter working between Accra and Vancouver. Start with HDKN, featuring Bizix, or 4CAST, featuring Lil B.';

// Signup is off while actionUrl is empty. The form posts straight to Buttondown, where the visitor
// finishes signing up: https://docs.buttondown.com/building-your-subscriber-base
export const newsletterConfig = {
  actionUrl: '',
  eyebrow: 'Mailing list',
  heading: 'Join the list',
  description: 'New music, videos and shows, straight to your inbox.',
  inputLabel: 'Email address',
  placeholder: 'Enter your email',
  submitLabel: 'Join the list',
};

export const joinListAction = { label: newsletterConfig.submitLabel, href: '/#newsletter' };

// Text that Home and another page share.
const hdknCard = { kicker: 'Play this first', title: featuredTrack.title };
const hdknHeading = { eyebrow: 'Start here', title: featuredTrack.title };
const tracksHeading = { title: 'Four to start with', description: 'All four produced by Bizix.' };
const platformsTitle = 'Pick your app';
const videosHeading = { eyebrow: 'Videos', title: 'Now watch it' };
const bookingHeading = { eyebrow: 'Bookings', title: 'Book Ekke' };

export const pageCopy = {
  home: {
    tabTitle: 'Ekke | Music, Videos, Live Clips',
    hero: {
      eyebrow: 'Accra | Vancouver',
      title: "It's pronounced AyKay",
      description: 'Ekke is a rapper and songwriter. New here? Start with HDKN.',
      actions: [
        { label: 'Listen', href: musicLink },
        { label: 'Watch', href: '/videos' },
        { label: 'Book Ekke', href: '/contact' },
      ],
      card: hdknCard,
    },
    featured: hdknHeading,
    watch: videosHeading,
    live: {
      eyebrow: 'Live',
      title: 'Better loud',
      actions: [{ label: 'More live clips', href: '/shows' }],
    },
    music: {
      eyebrow: 'Music',
      ...tracksHeading,
      platformsTitle,
      platformsLabel: 'Listening platforms',
    },
    booking: {
      ...bookingHeading,
      card: {
        title: 'Shows, festivals, features, interviews',
        description: 'Send the date, the city and the budget.',
        action: { label: 'Get in touch', href: '/contact' },
      },
    },
  },
  music: {
    tabTitle: 'Music | Ekke',
    intro: {
      eyebrow: 'Music',
      title: 'Press play',
      description: 'HDKN first. Then 4CAST, BKE and CAMERAZ.',
      actions: [
        actions.listenSpotify,
        actions.watchHdkn,
        { label: 'All videos', href: '/videos' },
      ],
      card: hdknCard,
    },
    featured: hdknHeading,
    tracks: { eyebrow: 'Top tracks', ...tracksHeading },
    platforms: {
      eyebrow: 'Platforms',
      title: platformsTitle,
      platformsLabel: 'Streaming platforms',
    },
  },
  videos: {
    tabTitle: 'Videos | Ekke',
    intro: {
      ...videosHeading,
      description: 'Music videos, a podcast and a cypher.',
      actions: [
        actions.watchHdkn,
        { label: 'YouTube channel', href: getSocialLink('youtube').href },
        { label: 'Live clips', href: '/shows' },
      ],
      card: {
        kicker: featuredVideo.type,
        title: featuredVideo.title,
        description: featuredVideo.note,
      },
    },
    preview: {
      playLabel: `Play ${featuredVideo.title}`,
      thumbnailAlt: `${featuredVideo.title} video thumbnail`,
      playerTitle: `${featuredVideo.title} featured video`,
    },
    support: {
      eyebrow: 'More to watch',
      title: 'Keep watching',
      actions: [actions.pressInfo],
    },
  },
  shows: {
    tabTitle: 'Shows | Ekke',
    intro: {
      eyebrow: 'Shows',
      title: 'See Ekke live',
      description: 'Clips from past sets. New dates go up here.',
      actions: [
        { ...actions.sendEmail, label: 'Book a show' },
        actions.pressInfo,
        actions.contact,
      ],
      card: { kicker: 'Live', title: 'Want this at your show?' },
    },
    schedule: {
      eyebrow: 'Schedule',
      toggleLabel: 'Show archive views',
      past: 'Past shows',
      upcoming: 'Upcoming shows',
      empty: {
        label: 'Dates',
        title: 'Nothing booked yet.',
        description: 'Check back soon.',
      },
    },
    clips: { eyebrow: 'Clips', title: 'From the stage' },
    booking: {
      ...bookingHeading,
      contact: {
        label: 'Booking contact',
        title: bookingEmail,
        description: 'Shows, festivals, features, interviews.',
      },
      actions: [actions.sendEmail, actions.pressInfo],
      include: {
        label: 'What to include',
        title: 'Put this in the email',
        points: ['The event and the venue', 'City and date', 'Budget', 'Links, if you have them'],
      },
    },
  },
  press: {
    tabTitle: 'Press | Ekke',
    intro: {
      eyebrow: 'Press',
      title: 'Writing about Ekke?',
      description: 'Bios, photos, facts and links.',
      actions: [actions.emailPress, actions.watchHdkn, actions.contact],
      card: { kicker: 'The short version', title: 'Ekke, in brief', description: shortBio },
    },
    visuals: {
      eyebrow: 'Visuals',
      title: 'Photos',
      description: 'Need them full size? Email us.',
    },
    facts: {
      eyebrow: 'Quick facts',
      title: 'The basics',
      items: [
        'Say it "AyKay"',
        'Accra and Vancouver',
        'Rapper and songwriter',
        'HDKN features Bizix',
        '4CAST features Lil B',
        'Open for shows, features and press',
      ],
    },
    bios: {
      eyebrow: 'Bios',
      title: 'Copy and paste',
      items: [
        { label: 'Short bio', title: 'For lineups and event pages', description: shortBio },
        {
          label: 'Medium bio',
          title: 'For articles and press kits',
          description:
            'Ekke (pronounced AyKay) is a rapper, songwriter and multidisciplinary artist working between Accra and Vancouver. The writing is direct and the production is dark and left-field, much of it by Bizix, who produced HDKN, 4CAST, BKE and CAMERAZ. HDKN also features Bizix on the mic, and 4CAST features Lil B. Ekke has appeared on the Show and Prove podcast and in a Beat Street Cypher.',
        },
      ],
    },
    quickAccess: {
      eyebrow: 'Quick access',
      title: 'Links',
      links: [
        actions.watchHdkn,
        { label: 'Watch 4CAST feat. Lil B', href: getVideoLink(collabVideo.videoId) },
        { label: 'Listen on SoundCloud', href: getSocialLink('soundcloud').href },
        actions.listenSpotify,
      ],
      actions: [actions.emailPress, actions.contact],
    },
  },
  contact: {
    tabTitle: 'Contact | Ekke',
    intro: {
      eyebrow: 'Contact',
      title: "What's the plan?",
      description: 'Shows, features, interviews, collabs. Send an email.',
      actions: [actions.sendEmail, actions.pressInfo],
      card: { kicker: 'Direct line', title: bookingEmail },
    },
    prepare: {
      eyebrow: 'Before you hit send',
      title: 'Give us the details',
      cards: [
        {
          label: 'Email about',
          title: 'Shows, features, press, collabs',
        },
        {
          label: 'Include',
          title: "The stuff we'll ask anyway",
          points: ['What it is', 'Where it is', 'When it is', 'Budget'],
        },
      ],
    },
    elsewhere: { eyebrow: 'Elsewhere', title: 'Follow Ekke' },
  },
  notFound: {
    tabTitle: 'Page not found | Ekke',
    title: 'Page not found',
    description: 'That link does not lead anywhere on this site.',
    actions: [{ label: 'Back to home', href: '/' }],
  },
};
