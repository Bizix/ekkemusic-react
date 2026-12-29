import React from 'react';
import { readFileSync, readdirSync } from 'node:fs';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import App from './App';
import {
  featuredRelease,
  featuredVideo,
  footerCopy,
  footerLinks,
  headerCopy,
  joinListAction,
  liveClips,
  navItems,
  newsletterConfig,
  pageCopy,
  pastShows,
  socialLinks,
  supportingVideos,
  topTracks,
  upcomingShows,
} from './components/siteData';

// Addresses are written out here so that a wrong one in siteData.js fails.
// Labels and copy are read from siteData.js, so a rewrite only touches the literal checks.
const bookingEmail = 'ekke.music.gh@gmail.com';
const spotifyArtistUrl = 'https://open.spotify.com/artist/5PLFMpk4XHu8rdpKu4dIta';

const profiles = {
  instagram: 'https://www.instagram.com/itsekke/',
  tiktok: 'https://www.tiktok.com/@itsekke?lang=en',
  soundcloud: 'https://soundcloud.com/itsekke',
  spotify: spotifyArtistUrl,
  youtube: 'https://www.youtube.com/@itsekke',
  apple: 'https://music.apple.com/ca/artist/ekke/1223175655?app=music&ign-mpt=uo%3D4',
};

// Read before any test turns signup on.
const defaultSignupUrl = newsletterConfig.actionUrl;

const email = `mailto:${bookingEmail}`;
const watch = {
  hdkn: 'https://www.youtube.com/watch?v=wfmNJaa9FYg',
  cameraz: 'https://www.youtube.com/watch?v=jynFGRlWTBU',
  forecast: 'https://www.youtube.com/watch?v=zVYdPjNh5VU',
  podcast: 'https://www.youtube.com/watch?v=aubsAGgbldI',
  cypher: 'https://www.youtube.com/watch?v=KHLK5E5Kf78',
};
const hdknTrack = 'https://soundcloud.com/itsekke/hdkn-feat-bizix';

function HistoryControls() {
  const navigate = useNavigate();

  return (
    <button type="button" onClick={() => navigate(-1)}>
      History back
    </button>
  );
}

function renderAt(...initialEntries) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
      <HistoryControls />
    </MemoryRouter>
  );
}

// jsdom ignores media queries, so apply the stylesheet as a phone would see it.
function applyPhoneStyles() {
  const style = document.createElement('style');
  style.textContent = readFileSync('src/styles/index.css', 'utf8');
  document.head.append(style);
  const rules = [...style.sheet.cssRules].flatMap((rule) =>
    rule.media ? [...rule.cssRules] : [rule]
  );
  style.textContent = rules.map((rule) => rule.cssText).join('\n');
  return style;
}

beforeEach(() => {
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  newsletterConfig.actionUrl = '';
  pastShows.length = 0;
  upcomingShows.length = 0;
  window.innerWidth = 1024;
  vi.restoreAllMocks();
});

test('the header Listen link opens the Spotify artist page', () => {
  renderAt('/');

  const nav = within(screen.getByRole('navigation', { name: headerCopy.navLabel }));
  expect(nav.getByRole('link', { name: headerCopy.listen })).toHaveAttribute(
    'href',
    spotifyArtistUrl
  );
});

describe('phone header', () => {
  test('takes the logo and social links out of the focus order once they scroll away', () => {
    window.innerWidth = 375;
    renderAt('/');
    const brand = screen.getByRole('link', { name: headerCopy.brandLabel });
    const nav = screen.getByRole('navigation', { name: headerCopy.navLabel });
    const social = screen.getByLabelText(headerCopy.socialLabel);
    nav.getBoundingClientRect = () => ({ bottom: 100 });

    social.getBoundingClientRect = () => ({ bottom: 90 });
    fireEvent.scroll(window);
    expect(brand).toHaveAttribute('inert');
    expect(social).toHaveAttribute('inert');
    expect(nav).not.toHaveAttribute('inert');

    social.getBoundingClientRect = () => ({ bottom: 160 });
    fireEvent.scroll(window);
    expect(brand).not.toHaveAttribute('inert');
    expect(social).not.toHaveAttribute('inert');
  });

  test('keeps the logo and social links usable on desktop', () => {
    renderAt('/');
    const brand = screen.getByRole('link', { name: headerCopy.brandLabel });
    const nav = screen.getByRole('navigation', { name: headerCopy.navLabel });
    const social = screen.getByLabelText(headerCopy.socialLabel);
    nav.getBoundingClientRect = () => ({ bottom: 80 });
    social.getBoundingClientRect = () => ({ bottom: 75 });

    fireEvent.scroll(window);
    expect(brand).not.toHaveAttribute('inert');
    expect(social).not.toHaveAttribute('inert');
  });

  test('brings the logo and social links back when a phone turns into a wide screen', () => {
    window.innerWidth = 375;
    renderAt('/');
    const brand = screen.getByRole('link', { name: headerCopy.brandLabel });
    const social = screen.getByLabelText(headerCopy.socialLabel);
    fireEvent.scroll(window);
    expect(brand).toHaveAttribute('inert');

    window.innerWidth = 1024;
    fireEvent(window, new Event('resize'));
    expect(brand).not.toHaveAttribute('inert');
    expect(social).not.toHaveAttribute('inert');
  });
});

describe('scroll position on navigation', () => {
  const primaryLink = (href) =>
    within(screen.getByRole('navigation', { name: headerCopy.navLabel }))
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === href);

  test('opens a new page at the top and leaves back navigation to the browser', async () => {
    const user = userEvent.setup();
    renderAt('/');
    expect(window.scrollTo).not.toHaveBeenCalled();

    await user.click(primaryLink('/music'));
    expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    window.scrollTo.mockClear();
    await user.click(screen.getByRole('button', { name: 'History back' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(pageCopy.home.hero.title);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  test('scrolls to the section when the address itself has a hash', () => {
    renderAt('/#newsletter');

    expect(Element.prototype.scrollIntoView.mock.contexts[0]).toHaveAttribute('id', 'newsletter');
  });

  test('scrolls to the section named by a hash link', async () => {
    newsletterConfig.actionUrl = 'https://example.com/subscribe';
    const user = userEvent.setup();
    renderAt('/contact');

    await user.click(screen.getByRole('link', { name: newsletterConfig.submitLabel }));
    expect(Element.prototype.scrollIntoView.mock.contexts[0]).toHaveAttribute('id', 'newsletter');
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

describe('mailing list signup', () => {
  const signupUrl = 'https://example.com/subscribe';
  const emailBox = () => screen.getByRole('textbox', { name: newsletterConfig.inputLabel });

  test('is off by default', () => {
    expect(defaultSignupUrl).toBe('');
  });

  test('is hidden everywhere until a signup service is set', () => {
    const home = renderAt('/');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: newsletterConfig.submitLabel })).not.toBeInTheDocument();
    expect(screen.queryByText(footerCopy.updates)).not.toBeInTheDocument();
    home.unmount();

    renderAt('/contact');
    expect(screen.queryByText(newsletterConfig.submitLabel)).not.toBeInTheDocument();
  });

  test('is linked from the contact page and the footer when a signup service is set', () => {
    newsletterConfig.actionUrl = signupUrl;
    const contact = renderAt('/contact');
    expect(screen.getByRole('link', { name: newsletterConfig.submitLabel })).toHaveAttribute(
      'href',
      joinListAction.href
    );
    expect(screen.getByRole('link', { name: footerCopy.updates })).toHaveAttribute(
      'href',
      joinListAction.href
    );
    contact.unmount();

    renderAt(joinListAction.href);
    expect(emailBox().closest('#newsletter')).toBeInTheDocument();
  });

  test('hands the visitor to the signup service with a plain form', async () => {
    newsletterConfig.actionUrl = signupUrl;
    const user = userEvent.setup();
    renderAt('/');
    const { form } = emailBox();

    await user.type(emailBox(), 'fan@example.com');
    expect(form).toHaveAttribute('action', signupUrl);
    expect(form).toHaveAttribute('method', 'post');
    expect(Object.fromEntries(new FormData(form))).toEqual({
      email: 'fan@example.com',
      tag: 'website',
      embed: '1',
    });
    expect(
      within(form).getByRole('button', { name: newsletterConfig.submitLabel })
    ).toHaveAttribute('type', 'submit');
    // True means nothing on the page stops the browser from sending the form itself.
    expect(fireEvent.submit(form)).toBe(true);
  });

  test('needs a valid email address', async () => {
    newsletterConfig.actionUrl = signupUrl;
    const user = userEvent.setup();
    renderAt('/');

    expect(emailBox()).toBeInvalid();
    await user.type(emailBox(), 'fan');
    expect(emailBox()).toBeInvalid();
    await user.type(emailBox(), '@example.com');
    expect(emailBox()).toBeValid();
    expect(emailBox().form).not.toHaveAttribute('novalidate');
  });
});

test('shows the booking email address on the contact page on phones', () => {
  const style = applyPhoneStyles();
  renderAt('/contact');

  expect(screen.getByText(bookingEmail)).toBeVisible();
  style.remove();
});

test.each(['/', '/shows'])('starting a live clip on %s pauses the others', (path) => {
  const paused = [];
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function pause() {
    paused.push(this);
  });
  const { container } = renderAt(path);
  const clips = [...container.querySelectorAll('video')];
  expect(clips.length).toBeGreaterThan(1);

  fireEvent.play(clips[1]);
  expect(paused).toEqual(clips.filter((clip) => clip !== clips[1]));
});

test.each([
  ['/', 'Ekke | Music, Videos, Live Clips'],
  ['/music', 'Music | Ekke'],
  ['/videos', 'Videos | Ekke'],
  ['/shows', 'Shows | Ekke'],
  ['/press', 'Press | Ekke'],
  ['/about', 'Press | Ekke'],
  ['/contact', 'Contact | Ekke'],
  ['/no-such-page', 'Page not found | Ekke'],
])('%s sets the tab title to "%s"', (path, title) => {
  renderAt(path);

  expect(document.title).toBe(title);
});

test('an unknown address shows a page with a way home', async () => {
  const user = userEvent.setup();
  renderAt('/no-such-page');

  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByText('That link does not lead anywhere on this site.')).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: pageCopy.notFound.actions[0].label }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(pageCopy.home.hero.title);
});

describe('shows schedule', () => {
  const show = (title) => ({
    id: title,
    title,
    date: '1 May 2026',
    venue: `${title} venue`,
    city: `${title} city`,
    note: `${title} note`,
  });
  const { past: pastLabel, upcoming: upcomingLabel, empty } = pageCopy.shows.schedule;
  const noDates = empty.title;

  function expectShow(title) {
    [title, `${title} venue`, `${title} city`, `${title} note`].forEach((text) =>
      expect(screen.getByText(text)).toBeInTheDocument()
    );
  }

  test('says there are no dates and has no tabs without any shows', () => {
    renderAt('/shows');

    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    expect(screen.getByText(noDates)).toBeInTheDocument();
  });

  test('lists upcoming shows without tabs while there are no past shows', () => {
    upcomingShows.push(show('Next'));
    renderAt('/shows');

    expectShow('Next');
    expect(screen.queryByText(noDates)).not.toBeInTheDocument();
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
  });

  test('opens on the empty upcoming tab when there are only past shows', async () => {
    pastShows.push(show('Earlier'));
    const user = userEvent.setup();
    renderAt('/shows');

    expect(screen.getByText(noDates)).toBeInTheDocument();
    expect(screen.queryByText('Earlier')).not.toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: pastLabel }));
    expectShow('Earlier');
    expect(screen.queryByText(noDates)).not.toBeInTheDocument();
  });

  test('switches between past and upcoming shows', async () => {
    pastShows.push(show('Earlier'));
    upcomingShows.push(show('Next'));
    const user = userEvent.setup();
    renderAt('/shows');
    const past = screen.getByRole('tab', { name: pastLabel });
    const upcoming = screen.getByRole('tab', { name: upcomingLabel });

    expect(upcoming).toHaveAttribute('aria-selected', 'true');
    expect(past).toHaveAttribute('aria-selected', 'false');
    expectShow('Next');
    expect(screen.queryByText('Earlier')).not.toBeInTheDocument();

    await user.click(past);
    expect(past).toHaveAttribute('aria-selected', 'true');
    expect(upcoming).toHaveAttribute('aria-selected', 'false');
    expectShow('Earlier');
    expect(screen.queryByText('Next')).not.toBeInTheDocument();

    await user.click(upcoming);
    expectShow('Next');
    expect(screen.queryByText('Earlier')).not.toBeInTheDocument();
  });
});

test.each(['/', '/shows'])('%s has no placeholder show text', (path) => {
  const { container } = renderAt(path);

  expect(container).not.toHaveTextContent(/TBC|Stage proof 0|archive 0|once confirmed/);
});

test('every live clip carries its own caption', () => {
  const captions = (container) =>
    [...container.querySelectorAll('.live_clip_card')].map((card) => [
      card.querySelector('source').getAttribute('src'),
      card.querySelector('.clip_copy').textContent,
    ]);
  const shows = renderAt('/shows');
  expect(captions(shows.container)).toEqual(liveClips.map((clip) => [clip.path, clip.title]));
  shows.unmount();

  const home = renderAt('/');
  expect(captions(home.container)).toEqual(
    liveClips.slice(0, 2).map((clip) => [clip.path, clip.title])
  );
});

test('the first live clip starts past its blank opening frame', () => {
  const { container } = renderAt('/shows');
  const clips = [...container.querySelectorAll('video')];

  clips.forEach((clip) => fireEvent.loadedMetadata(clip));
  expect(clips.map((clip) => clip.currentTime)).toEqual([0.1, 0, 0, 0]);
});

test('does not mention merch in the header, footer or signup', () => {
  newsletterConfig.actionUrl = 'https://example.com/subscribe';
  const { container } = renderAt('/');

  expect(container).not.toHaveTextContent(/merch/i);
});

test('the bookings card has no label of its own', () => {
  const { container } = renderAt('/');

  expect(container.querySelector('#newsletter .booking_card')).toBeInTheDocument();
  expect(container.querySelector('#newsletter .booking_card :is(span, .eyebrow)')).toBeNull();
});

// Exact approved words for the menus, every page's opening, main buttons and bios, the search result
// text and a sample of other lines. The other tests read their text from siteData.js.
describe('approved wording', () => {
  const textAndHref = (links) => links.map((link) => [link.textContent, link.getAttribute('href')]);

  test('the header and footer menus name the page they open', () => {
    renderAt('/');
    const menu = (name) =>
      textAndHref(within(screen.getByRole('navigation', { name })).getAllByRole('link'));
    const pages = [
      ['Music', '/music'],
      ['Videos', '/videos'],
      ['Shows', '/shows'],
      ['Press', '/press'],
      ['Contact', '/contact'],
    ];

    expect(menu(headerCopy.navLabel)).toEqual([
      ['Home', '/'],
      ...pages,
      ['Listen', spotifyArtistUrl],
    ]);
    expect(menu(footerCopy.navLabel)).toEqual(pages);
  });

  test.each([
    [
      '/',
      "It's pronounced AyKay",
      'Ekke is a rapper and songwriter. New here? Start with HDKN.',
      [
        ['Listen', spotifyArtistUrl],
        ['Watch', '/videos'],
        ['Book Ekke', '/contact'],
        ['Play HDKN', hdknTrack],
        ['Watch the video', watch.hdkn],
        ['More live clips', '/shows'],
        ['Get in touch', '/contact'],
      ],
    ],
    [
      '/music',
      'Press play',
      'HDKN first. Then 4CAST, BKE and CAMERAZ.',
      [
        ['Listen on Spotify', spotifyArtistUrl],
        ['Watch HDKN', watch.hdkn],
        ['All videos', '/videos'],
        ['Play HDKN', hdknTrack],
        ['Watch the video', watch.hdkn],
      ],
    ],
    [
      '/videos',
      'Now watch it',
      'Music videos, a podcast and a cypher.',
      [
        ['Watch HDKN', watch.hdkn],
        ['YouTube channel', profiles.youtube],
        ['Live clips', '/shows'],
        ['Press info', '/press'],
      ],
    ],
    [
      '/shows',
      'See Ekke live',
      'Clips from past sets. New dates go up here.',
      [
        ['Book a show', email],
        ['Press info', '/press'],
        ['Contact', '/contact'],
        ['Send an email', email],
        ['Press info', '/press'],
      ],
    ],
    [
      '/press',
      'Writing about Ekke?',
      'Bios, photos, facts and links.',
      [
        ['Email for press', email],
        ['Watch HDKN', watch.hdkn],
        ['Contact', '/contact'],
        ['Email for press', email],
        ['Contact', '/contact'],
      ],
    ],
    [
      '/contact',
      "What's the plan?",
      'Shows, features, interviews, collabs. Send an email.',
      [
        ['Send an email', email],
        ['Press info', '/press'],
      ],
    ],
  ])('%s opens with "%s"', (path, heading, intro, buttons) => {
    const { container } = renderAt(path);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(heading);
    expect(screen.getByText(intro)).toBeInTheDocument();
    expect(textAndHref([...container.querySelectorAll('main .button')])).toEqual(buttons);
  });

  test.each([
    ['/', 'All four produced by Bizix.'],
    ['/', 'Send the date, the city and the budget.'],
    ['/', 'New music, videos and shows, straight to your inbox.'],
    ['/music', 'They not skibidi.'],
    ['/videos', 'Episode 4, with Shyang and Gold Kid.'],
    ['/shows', 'Nothing booked yet.'],
    ['/shows', 'Live clip 1'],
    ['/shows', 'Live clip 2'],
    ['/shows', 'Live clip 3'],
    ['/shows', 'Live clip 4'],
    ['/press', 'Need them full size? Email us.'],
    ['/contact', 'Give us the details'],
  ])('%s says "%s"', (path, text) => {
    newsletterConfig.actionUrl = 'https://example.com/subscribe';
    renderAt(path);

    expect(screen.getByText(text)).toBeInTheDocument();
  });

  test('the press page carries both bios', () => {
    const { container } = renderAt('/press');
    const bios = [
      ['Short bio', 'Ekke (pronounced AyKay) is a rapper and songwriter working between Accra and Vancouver. Start with HDKN, featuring Bizix, or 4CAST, featuring Lil B.'],
      [
        'Medium bio',
        'Ekke (pronounced AyKay) is a rapper, songwriter and multidisciplinary artist working between Accra and Vancouver. The writing is direct and the production is dark and left-field, much of it by Bizix, who produced HDKN, 4CAST, BKE and CAMERAZ. HDKN also features Bizix on the mic, and 4CAST features Lil B. Ekke has appeared on the Show and Prove podcast and in a Beat Street Cypher.',
      ],
    ];

    expect(
      bios.map(([label]) => [
        label,
        within(container).getByText(label).closest('article').querySelector('p').textContent,
      ])
    ).toEqual(bios);
  });

  test('search results describe the site', () => {
    const page = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html');

    expect(page.querySelector('meta[name="description"]').content).toBe(
      'Ekke (pronounced AyKay) is a rapper and songwriter between Accra and Vancouver. Music, videos, live clips and booking.'
    );
  });

  test.each(['/', '/music'])('%s says who made HDKN beside the song, not in the top card', (path) => {
    const { container } = renderAt(path);

    expect(screen.getAllByText('Bizix made the beat, then got on it.')).toHaveLength(2);
    expect(container.querySelector('.hero_visual_copy').textContent).toBe(
      'Play this firstHDKN (feat. Bizix)'
    );
    expect(container.querySelector('.hero_visual_copy p')).toBeNull();
  });

  test('the contact page lists only what to include', () => {
    renderAt('/contact');

    expect(
      within(screen.getByRole('main')).getAllByRole('listitem').map((item) => item.textContent)
    ).toEqual(['What it is', 'Where it is', 'When it is', 'Budget']);
  });

  test.each(['/', '/music', '/videos', '/shows', '/press', '/contact'])(
    '%s has none of the retired phrases',
    (path) => {
      newsletterConfig.actionUrl = 'https://example.com/subscribe';
      const { container } = renderAt(path);

      expect(container).not.toHaveTextContent(
        /pressure|presence|proof|the records|the project|the world of|in the room|chemistry|locked in|real opportunities/i
      );
    }
  );
});

test.each(['/', '/music', '/videos', '/shows', '/press', '/contact'])(
  'photos on %s reserve their space before they load',
  (path) => {
    const { container } = renderAt(path);

    container.querySelectorAll('main img').forEach((image) => {
      expect(image).toHaveAttribute('width');
      expect(image).toHaveAttribute('height');
    });
  }
);

test.each(['/', '/music', '/videos', '/shows', '/press', '/contact'])(
  'photo and clip files on %s exist',
  (path) => {
    // Names from the folder itself, because Windows would also accept the wrong letter case.
    const files = new Set(
      readdirSync('public', { recursive: true }).map((file) => `/${file.replaceAll('\\', '/')}`)
    );
    const { container } = renderAt(path);
    const photos = [...container.querySelectorAll('main img[srcset]')];
    const used = [
      ...photos.map((photo) => photo.getAttribute('src')),
      ...photos.flatMap((photo) =>
        photo
          .getAttribute('srcset')
          .split(', ')
          .map((candidate) => candidate.split(' ')[0])
      ),
      ...[...container.querySelectorAll('source')].map((clip) => clip.getAttribute('src')),
    ];

    expect(photos.length > 0 || path === '/videos').toBe(true);
    expect(used.filter((file) => !files.has(file))).toEqual([]);
  }
);

test('the press page shows three different photos', () => {
  const { container } = renderAt('/press');

  const photos = [...container.querySelectorAll('main img')].map((photo) => photo.src);
  expect(photos).toHaveLength(3);
  expect(new Set(photos).size).toBe(3);
});

test.each(['/', '/music'])('%s shows the featured release', (path) => {
  const { container } = renderAt(path);

  const block = within(container.querySelector('.feature_split-featured'));
  expect(block.getByRole('img')).toBeInTheDocument();
  expect(block.getByText(featuredRelease.description)).toBeInTheDocument();
});

test.each([
  ['/', ['spotify', 'apple', 'soundcloud', 'youtube']],
  ['/music', ['spotify', 'apple', 'soundcloud', 'youtube']],
  ['/contact', ['instagram', 'tiktok', 'soundcloud', 'spotify', 'youtube', 'apple']],
])('platform pills on %s show their own icon', (path, icons) => {
  const { container } = renderAt(path);

  const pills = [...container.querySelectorAll('.pill_link')];
  expect(pills.map((pill) => pill.querySelector('svg')?.dataset.icon)).toEqual(icons);
  expect(pills.map((pill) => pill.getAttribute('href'))).toEqual(
    icons.map((icon) => profiles[icon])
  );
});

const pageHeadings = {
  '/': pageCopy.home.hero.title,
  '/music': pageCopy.music.intro.title,
  '/videos': pageCopy.videos.intro.title,
  '/shows': pageCopy.shows.intro.title,
  '/press': pageCopy.press.intro.title,
  '/about': pageCopy.press.intro.title,
  '/contact': pageCopy.contact.intro.title,
  '/no-such-page': pageCopy.notFound.title,
};

test.each(Object.entries(pageHeadings))('%s opens its own page', (path, title) => {
  renderAt(path);

  expect(screen.getAllByRole('heading', { level: 1 }).map((h1) => h1.textContent)).toEqual([title]);
});

describe('header and footer links', () => {
  test.each([
    [headerCopy.navLabel, navItems, ['/', '/music', '/videos', '/shows', '/press', '/contact']],
    [footerCopy.navLabel, footerLinks, ['/music', '/videos', '/shows', '/press', '/contact']],
  ])('%s links open the page they name', async (name, items, paths) => {
    const user = userEvent.setup();
    renderAt('/no-such-page');
    expect(items.map((item) => item.href)).toEqual(paths);

    for (const item of items) {
      const nav = within(screen.getByRole('navigation', { name }));
      await user.click(nav.getByRole('link', { name: item.label }));
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(pageHeadings[item.href]);
    }
  });

  test('marks only the current page in the header', () => {
    renderAt('/music');

    const nav = within(screen.getByRole('navigation', { name: headerCopy.navLabel }));
    const current = nav.getAllByRole('link').filter((link) => link.classList.contains('active'));
    expect(current.map((link) => link.getAttribute('href'))).toEqual(['/music']);
    expect(current[0]).toHaveAttribute('aria-current', 'page');
  });

  test('the logo leads home and the social icons open their own profile', async () => {
    const user = userEvent.setup();
    renderAt('/music');

    const icons = within(screen.getByLabelText(headerCopy.socialLabel));
    expect(icons.getAllByRole('link')).toHaveLength(6);
    socialLinks.forEach(({ id, label }) => {
      const link = icons.getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', profiles[id]);
      expect(link.querySelector('svg')).toHaveAttribute('data-icon', id);
    });

    await user.click(screen.getByRole('link', { name: headerCopy.brandLabel }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(pageHeadings['/']);
  });
});

test.each(Object.keys(pageHeadings))(
  'links on %s stay in the tab for this site and open a new one for others',
  (path) => {
    newsletterConfig.actionUrl = 'https://example.com/subscribe';
    renderAt(path);

    screen.getAllByRole('link').forEach((link) => {
      const href = link.getAttribute('href');

      if (href.startsWith('https://')) {
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noreferrer');
      } else {
        expect(link).not.toHaveAttribute('target');
      }

      if (href.startsWith('mailto:')) {
        expect(href).toBe(`mailto:${bookingEmail}`);
      }
    });
  }
);

const featuredActions = [hdknTrack, watch.hdkn];
const tracks = [
  hdknTrack,
  'https://soundcloud.com/itsekke/4cast-gm-master2-48k24',
  'https://soundcloud.com/itsekke/bke',
  'https://soundcloud.com/itsekke/cameraz-prod-bizix',
];
const platforms = [profiles.spotify, profiles.apple, profiles.soundcloud, profiles.youtube];
const pressDestinations = [
  ...[email, watch.hdkn, '/contact'],
  ...[watch.hdkn, watch.forecast, profiles.soundcloud, profiles.spotify],
  ...[email, '/contact'],
];

// Every link in the page body, top to bottom.
test.each([
  [
    '/',
    [
      ...[spotifyArtistUrl, '/videos', '/contact'],
      ...featuredActions,
      ...[watch.hdkn, watch.cameraz, watch.forecast, watch.podcast],
      '/shows',
      ...tracks,
      ...platforms,
      '/contact',
    ],
  ],
  [
    '/music',
    [spotifyArtistUrl, watch.hdkn, '/videos', ...featuredActions, ...tracks, ...platforms],
  ],
  [
    '/videos',
    [
      ...[watch.hdkn, profiles.youtube, '/shows'],
      ...[watch.cameraz, watch.forecast, watch.podcast, watch.cypher],
      '/press',
    ],
  ],
  ['/shows', [email, '/press', '/contact', email, '/press']],
  ['/press', pressDestinations],
  ['/about', pressDestinations],
  ['/contact', [email, '/press', ...socialLinks.map(({ id }) => profiles[id])]],
  ['/no-such-page', ['/']],
])('buttons and cards on %s lead where they should', (path, destinations) => {
  renderAt(path);

  const links = within(screen.getByRole('main')).getAllByRole('link');
  expect(links.map((link) => link.getAttribute('href'))).toEqual(destinations);
});

test('the video preview turns into the playing video when clicked', async () => {
  const user = userEvent.setup();
  const { container } = renderAt('/videos');
  expect(container.querySelector('iframe')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: pageCopy.videos.preview.playLabel }));

  const player = new URL(screen.getByTitle(pageCopy.videos.preview.playerTitle).src);
  expect(player.origin + player.pathname).toBe(
    `https://www.youtube.com/embed/${featuredVideo.videoId}`
  );
  expect(player.searchParams.get('autoplay')).toBe('1');
  expect(container.querySelector('.hero_visual_preview')).not.toBeInTheDocument();
});

test.each([
  ['/', [featuredVideo, ...supportingVideos.slice(0, 3)]],
  ['/videos', supportingVideos],
])('video cards on %s open their own video', (path, videos) => {
  const { container } = renderAt(path);

  const cards = [...container.querySelectorAll('.video_card')];
  expect(cards).toHaveLength(videos.length);
  cards.forEach((card, index) => {
    const { title, videoId } = videos[index];
    expect(within(card).getByText(title)).toBeInTheDocument();
    expect(new URL(card.href).searchParams.get('v')).toBe(videoId);
    expect(card.style.backgroundImage).toContain(videoId);
  });
});

test.each(['/', '/music'])('track cards on %s open their own track', (path) => {
  const { container } = renderAt(path);

  const cards = [...container.querySelectorAll('.track_card')];
  expect(cards).toHaveLength(topTracks.length);
  cards.forEach((card, index) => {
    expect(within(card).getByText(topTracks[index].title)).toBeInTheDocument();
    expect(card).toHaveAttribute('href', topTracks[index].href);
  });
});
