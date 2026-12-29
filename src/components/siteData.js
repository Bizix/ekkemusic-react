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
  heroSupport: {
    src: '/images/2026-refresh/neon-window-reflection.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke framed by a glowing neon window reflection.',
  },
  featured: {
    src: '/images/2026-refresh/neon-window-reflection.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke turning away from a glowing neon storefront window.',
  },
  daylight: {
    src: '/images/2026-refresh/daylight-portrait-cream.jpg',
    width: 1080,
    height: 1350,
    alt: 'Ekke standing in a bright all-cream outfit outdoors.',
  },
  livePrimary: {
    src: '/images/2026-refresh/live-stage-point.jpg',
    width: 1080,
    height: 1349,
    alt: 'Ekke performing on stage and pointing into the crowd.',
  },
  liveSecondary: {
    src: '/images/2026-refresh/live-mic-purple.jpg',
    width: 897,
    height: 1119,
    alt: 'Ekke holding a microphone under purple stage lighting.',
  },
  liveCloseup: {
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
// border, 'full' nothing.
export const featuredVideo = {
  title: 'HDKN',
  videoId: 'wfmNJaa9FYg',
  thumbnailCrop: 'widescreen',
  type: 'MV',
  note: 'The visual that sets the tone fastest: dark, tense, and fully locked into the world of the record.',
};

const collabVideo = {
  title: '4CAST feat. Lil B',
  videoId: 'zVYdPjNh5VU',
  thumbnailCrop: 'full',
  type: 'COLLAB',
  note: "A collaboration piece with wider reach, anchored by Ekke's writing and presence at the center of it.",
};

// Home shows the first three.
export const supportingVideos = [
  {
    title: 'CAMERAZ',
    videoId: 'jynFGRlWTBU',
    thumbnailCrop: 'framed',
    type: 'MV',
    note: 'A faster, more aggressive visual that pushes the pace up and keeps the Bizix connection moving.',
  },
  collabVideo,
  {
    title: 'Show and Prove Podcast',
    videoId: 'aubsAGgbldI',
    thumbnailCrop: 'full',
    type: 'CONVO',
    note: 'A conversation-led watch for people who want more voice, personality, and context around the artist.',
  },
  {
    title: 'Cypher appearance',
    videoId: 'KHLK5E5Kf78',
    thumbnailCrop: 'full',
    type: 'Bars first',
    note: 'For listeners who want the bars with no extra framing. Straight proof of pen, delivery, and presence.',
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
  note: 'Dark, tense, and fully locked in. The quickest way to hear Ekke and Bizix hit their stride together.',
  href: 'https://soundcloud.com/itsekke/hdkn-feat-bizix',
  imageId: 'heroSupport',
  tag: 'START HERE',
};

export const topTracks = [
  featuredTrack,
  {
    title: '4CAST (feat. Lil B)',
    note: "A heavier, more reflective cut. The Lil B feature adds reach, but Ekke's writing is what gives the record its weight.",
    href: 'https://soundcloud.com/itsekke/4cast-gm-master2-48k24',
    imageId: 'livePrimary',
    tag: 'FEATURE',
  },
  {
    title: 'BKE',
    note: 'A rhythm-first switch-up with real bounce. It shows how easily Ekke can move into a different pocket without losing sharpness.',
    href: 'https://soundcloud.com/itsekke/bke',
    imageId: 'daylight',
    tag: 'RANGE',
  },
  {
    title: 'CAMERAZ',
    note: 'Fast, urgent, and built to move. Hit this next if you want more pace, more attack, and more of the Bizix connection.',
    href: 'https://soundcloud.com/itsekke/cameraz-prod-bizix',
    imageId: 'liveSecondary',
    tag: 'ENERGY',
  },
];

// Buttons used in more than one place.
const actions = {
  playCatalog: { label: 'Play the catalog', href: musicLink },
  watchHdkn: { label: 'Watch HDKN', href: getVideoLink(featuredVideo.videoId) },
  emailBookings: { label: 'Email bookings', href: `mailto:${bookingEmail}` },
  emailPress: { label: 'Email for press', href: `mailto:${bookingEmail}` },
  readPress: { label: 'Read press story', href: '/press' },
  contactDetails: { label: 'View contact details', href: '/contact' },
};

export const featuredRelease = {
  eyebrow: 'Featured release',
  title: featuredTrack.title,
  description:
    'HDKN locks into a dark beat and keeps the tension high from the first bar. Ekke and Bizix sound sharp, fully in sync, and the visual gives the record the same controlled intensity.',
  imageId: 'featured',
  points: [
    'Dark production with real pressure from the first seconds',
    'Ekke and Bizix at their most locked in',
    'A video that matches the record bar for bar',
  ],
  actions: [{ label: 'Play HDKN', href: featuredTrack.href }, actions.watchHdkn],
};

export const clipFallback = 'Your browser does not support the video tag.';

export const liveClips = [
  {
    title: 'Live clip 1',
    path: '/videos/live/ekke-live-clip-1.mp4',
    orientation: 'landscape',
    startAt: 0.1,
    homeCaption: {
      eyebrow: 'Stage proof',
      title: 'Control and presence',
      note: 'A quick look at the command, pace, and focus behind the live set.',
    },
  },
  {
    title: 'Live clip 2',
    path: '/videos/live/ekke-live-clip-2.mp4',
    orientation: 'landscape',
    homeCaption: {
      eyebrow: 'Live energy',
      title: 'How the records land',
      note: 'A short clip that shows the pressure and momentum carrying into the room.',
    },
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
  'Ekke is a rapper, songwriter, and multidisciplinary artist moving between Accra and Vancouver with sharp writing, dark production choices, and a live presence that carries the records off the screen and onto the stage.';

const bookingSummary =
  'Include the city, date, budget range, and a short brief so the next step is easy to make.';

const bookingContact = {
  title: bookingEmail,
  description:
    'For venue bookings, festival slots, media requests, or collaborations, send the core details clearly so the reply can move fast.',
};

// Signup is off while actionUrl is empty. Before setting it, read
// https://docs.buttondown.com/building-your-subscriber-base: Buttondown says to post its embed form
// as a plain HTML form and not with fetch, because a visitor may have to answer a CAPTCHA.
export const newsletterConfig = {
  actionUrl: '',
  eyebrow: 'Mailing list',
  heading: 'Join the list before the next drop lands',
  description:
    'Get release drops, live updates, and first notice when new music, videos, and shows are on the way.',
  inputLabel: 'Email address',
  placeholder: 'Enter your email',
  submitLabel: 'Join the list',
  loadingLabel: 'Working...',
  loadingMessage: 'Connecting to the mailing list...',
  invalidMessage: 'Enter a valid email address before joining the list.',
  successMessage: 'Almost there. Check your inbox to confirm your signup.',
  errorMessage: 'That signup did not go through. Please try again.',
};

export const joinListAction = { label: newsletterConfig.submitLabel, href: '/#newsletter' };

const recordsTitle = 'Four records that show what Ekke does best';
const platformsTitle = 'Pick your platform and keep listening';

export const pageCopy = {
  home: {
    tabTitle: 'Ekke | Music, Videos, Live Clips',
    hero: {
      eyebrow: 'Accra | Vancouver',
      title: 'Sharp writing, dark pressure, and a live presence that carries',
      description:
        'Pronounced AyKay, Ekke is a rapper, songwriter, and multidisciplinary artist building across records, videos, cyphers, and live sets. From Bizix-linked records to 4CAST featuring Lil B, the writing stays front and center.',
      note: 'Rap-first music with a visual world that moves between Accra and Vancouver.',
      actions: [
        actions.playCatalog,
        { label: 'Watch the vids', href: '/videos' },
        { label: 'Press + contact', href: '/contact' },
      ],
      card: {
        kicker: 'In focus',
        title: featuredRelease.title,
        description: featuredRelease.description,
      },
    },
    featured: {
      eyebrow: featuredRelease.eyebrow,
      title: featuredRelease.title,
      description:
        'The clearest record for the pressure, the chemistry, and why this release stands out.',
    },
    watch: {
      eyebrow: 'Watch',
      title: 'Watch the world take shape',
      description:
        'Start with HDKN, then move to CAMERAZ, 4CAST featuring Lil B, and the podcast appearance to see the music, the personality, and the visual range behind the project.',
    },
    live: {
      eyebrow: 'Live proof',
      title: 'The records hold up live too',
      description: 'A quick look at how the music lands once it hits the room.',
      actions: [{ label: 'See the live clips', href: '/shows' }],
    },
    music: {
      eyebrow: 'Music',
      title: recordsTitle,
      description:
        'Start with HDKN for the pressure and Bizix chemistry, then move through 4CAST, BKE, and CAMERAZ for reflection, range, and pace.',
      platformsTitle,
      platformsLabel: 'Listening platforms',
    },
    booking: {
      eyebrow: 'Bookings',
      title: 'Stay close to the next move',
      description: 'Reach out directly for bookings, press, features, and real opportunities.',
      card: {
        title: 'Performances, festivals, interviews, and collaborations',
        description:
          'For bookings, interviews, features, and collaborations, reach out directly with the core details and a clear next step.',
        action: actions.contactDetails,
      },
    },
  },
  music: {
    tabTitle: 'Music | Ekke',
    intro: {
      eyebrow: 'Music',
      title: recordsTitle,
      description:
        'Begin with HDKN for the pressure and Bizix chemistry, move to 4CAST featuring Lil B for a more reflective turn, then hit BKE and CAMERAZ for bounce, pace, and attack.',
      note: 'If HDKN lands, the rest of this page shows how the catalog opens up from there.',
      actions: [
        actions.playCatalog,
        actions.watchHdkn,
        { label: 'Watch more vids', href: '/videos' },
      ],
      card: {
        kicker: 'In rotation',
        title: featuredRelease.title,
        description: featuredRelease.description,
      },
    },
    featured: {
      eyebrow: featuredRelease.eyebrow,
      title: featuredRelease.title,
      description:
        'If you play one record first, make it this one. It captures the pressure, the Bizix chemistry, and the visual identity in one shot.',
    },
    tracks: {
      eyebrow: 'Top tracks',
      title: 'The four records to play first',
      description:
        'These four tracks cover the core of the catalog: pressure, reflection, rhythmic range, and pure momentum.',
    },
    platforms: {
      eyebrow: 'Platforms',
      title: platformsTitle,
      description: 'Spotify, Apple Music, SoundCloud, and YouTube are all linked here.',
      platformsLabel: 'Streaming platforms',
    },
  },
  videos: {
    tabTitle: 'Videos | Ekke',
    intro: {
      eyebrow: 'Videos',
      title: "The visual entry point into Ekke's world",
      description:
        'HDKN is the first watch. After that, move to CAMERAZ, 4CAST featuring Lil B, the podcast appearance, and the cypher for collaboration, personality, and straight bars.',
      note: 'Together, these visuals show Ekke looking just as convincing in a rollout, a conversation, or a bars-first setting.',
      actions: [
        actions.watchHdkn,
        { label: 'Open YouTube', href: getSocialLink('youtube').href },
        { label: 'See live proof', href: '/shows' },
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
      title: 'The rest of the archive shows the full scope',
      description:
        'These videos show Ekke from more angles: sharper collaborations, stronger presence on camera, and bars that do not need extra framing. Together, they make it clear this is a full world, not a one-off release.',
      actions: [{ label: 'Open press info', href: '/press' }],
    },
  },
  shows: {
    tabTitle: 'Shows | Ekke',
    intro: {
      eyebrow: 'Shows',
      title: 'Live proof that the records carry',
      description:
        'These clips show Ekke bringing the same pressure, control, and presence from the records onto the stage.',
      note: 'Watch the clips, and reach out when the fit is real.',
      actions: [
        actions.emailBookings,
        actions.readPress,
        { label: 'Contact directly', href: '/contact' },
      ],
      card: {
        kicker: 'Stage proof',
        title: 'Live clips that show the records holding up on stage',
      },
    },
    schedule: {
      eyebrow: 'Schedule',
      toggleLabel: 'Show archive views',
      past: 'Past shows',
      upcoming: 'Upcoming shows',
      empty: {
        label: 'Coming soon',
        title: 'No public dates yet.',
        description: 'New shows will appear here as soon as they are announced.',
      },
    },
    clips: {
      eyebrow: 'Clips',
      title: 'Live clips that show the records working in the room',
      description:
        'Short performance clips that show crowd energy, command, and how the records land once they hit the room.',
    },
    booking: {
      eyebrow: 'Bookings',
      title: 'Use the live proof, then bring a clear ask',
      description: bookingSummary,
      contact: { label: 'Booking contact', ...bookingContact },
      actions: [actions.emailBookings, actions.readPress],
      include: {
        label: 'What to include',
        title: 'Make the first message specific and easy to act on.',
        points: [
          'Event type, venue, festival, or platform',
          'City and proposed date or date range',
          'Budget range, timeline, and important context',
          'Any supporting links or notes that help frame the ask',
        ],
      },
    },
  },
  press: {
    tabTitle: 'Press | Ekke',
    intro: {
      eyebrow: 'Press',
      title: 'The press-ready version of the project',
      description:
        'The clearest read on Ekke: the voice, the strongest proof points, the core bio, and the fastest way to reach out.',
      note: 'Built for writers, curators, and bookers who need the project quickly and without filler.',
      actions: [
        actions.emailPress,
        actions.watchHdkn,
        { label: 'View contact', href: '/contact' },
      ],
      card: {
        kicker: 'Fast read',
        title: 'The core story, the essentials, and the contact point in one place',
        description: shortBio,
      },
    },
    visuals: {
      eyebrow: 'Visuals',
      title: 'The strongest stills to lead with',
      description: 'Use these when the image needs to carry as much weight as the copy.',
    },
    facts: {
      eyebrow: 'Quick facts',
      title: 'The essentials, without the filler',
      description:
        'Use these for lineup blurbs, media summaries, and fast background on the project.',
      items: [
        'Pronounced AyKay',
        'Built between Accra and Vancouver',
        'Rap-first writing with dark, left-field production choices',
        '4CAST features Lil B',
        'Available for bookings, collaborations, and media opportunities',
      ],
    },
    bios: {
      eyebrow: 'Bios',
      title: 'Two bio lengths, same point of view',
      description:
        'Use the short version for blurbs and lineups, or the fuller read when the page needs more context and detail.',
      items: [
        {
          label: 'Short bio',
          title: 'For event pages, blurbs, and lineup copy',
          description: shortBio,
        },
        {
          label: 'Medium bio',
          title: 'For press decks, media outreach, and context-heavy pages',
          description:
            'Ekke makes rap that hits with direct writing, dark pressure, and a visual sense that gives the project real identity. Built between Accra and Vancouver, the catalog moves from Bizix-linked records like HDKN and CAMERAZ to 4CAST featuring Lil B, with the writing staying front and center throughout. Videos, cyphers, podcast appearances, and live clips all point to the same throughline: a voice with presence, control, and records that do not blur into the background.',
        },
      ],
    },
    quickAccess: {
      eyebrow: 'Quick access',
      title: 'The fastest way to hear it, watch it, and reach out',
      description: 'Use these links when someone needs the project in a few clean moves.',
      links: [
        actions.watchHdkn,
        { label: 'Watch 4CAST feat. Lil B', href: getVideoLink(collabVideo.videoId) },
        { label: 'Listen on SoundCloud', href: getSocialLink('soundcloud').href },
        { label: 'Listen on Spotify', href: musicLink },
      ],
      actions: [actions.emailPress, actions.contactDetails],
    },
  },
  contact: {
    tabTitle: 'Contact | Ekke',
    intro: {
      eyebrow: 'Contact',
      title: 'Bookings, press, features, and real opportunities',
      description:
        'For shows, festival slots, interviews, features, and focused collaborations, reach out directly here.',
      note: bookingSummary,
      actions: [{ label: 'Send an email', href: `mailto:${bookingEmail}` }, actions.readPress],
      card: { kicker: 'Direct line', ...bookingContact },
    },
    prepare: {
      eyebrow: 'Before you send it',
      // The no-break space keeps "message" from sitting alone on a line on phones.
      title: 'Make the first message\u00a0easy to act on',
      description: 'The clearer the details, the faster the conversation can move.',
      cards: [
        {
          label: 'Best for',
          title: 'Bookings, features, press, and serious collaborations',
          description: 'Use this page when the ask is clear and there is a real next step attached.',
          points: [
            'Live shows, festivals, and venue bookings',
            'Features, collaborations, and creative partnerships',
            'Interviews, press asks, and media requests',
          ],
        },
        {
          label: 'Include',
          title: 'Put the key details in the first message.',
          points: [
            'Event or project type',
            'City, venue, or platform',
            'Target date or release window',
            'Budget range and any important context',
          ],
        },
      ],
    },
    elsewhere: {
      eyebrow: 'Elsewhere',
      title: 'Follow the project where it moves',
      description:
        'Use these links to stay close to releases, visuals, and updates across every platform.',
    },
  },
  notFound: {
    tabTitle: 'Page not found | Ekke',
    title: 'Page not found',
    description: 'That link does not lead anywhere on this site.',
    actions: [{ label: 'Back to home', href: '/' }],
  },
};
