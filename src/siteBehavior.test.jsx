import React from 'react';
import { readFileSync } from 'node:fs';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import App from './App';
import {
  bookingInfo,
  musicLink,
  newsletterConfig,
  pastShows,
  platformLinks,
  pressLinks,
  socialLinks,
} from './components/siteData';

const spotifyArtistUrl = 'https://open.spotify.com/artist/5PLFMpk4XHu8rdpKu4dIta';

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
  window.innerWidth = 1024;
  vi.restoreAllMocks();
});

describe('listen link', () => {
  test('sends every catalog link to the Spotify artist page', () => {
    renderAt('/');

    expect(musicLink).toBe(spotifyArtistUrl);
    expect(screen.getByRole('link', { name: 'Listen' })).toHaveAttribute('href', spotifyArtistUrl);
    expect(screen.getByRole('link', { name: 'Play the catalog' })).toHaveAttribute(
      'href',
      spotifyArtistUrl
    );
    [...socialLinks, ...platformLinks, ...pressLinks]
      .filter((link) => link.label.includes('Spotify'))
      .forEach((link) => expect(link.href).toBe(musicLink));
  });

  test('has no Songwhip pill', () => {
    renderAt('/music');

    const platforms = within(screen.getByLabelText('Streaming platforms'));
    expect(platforms.queryByText('Songwhip')).not.toBeInTheDocument();
    expect(platforms.getAllByRole('link')).toHaveLength(4);
  });
});

describe('phone header', () => {
  test('takes the logo and social links out of the focus order once they scroll away', () => {
    window.innerWidth = 375;
    renderAt('/');
    const brand = screen.getByRole('link', { name: 'Ekke home' });
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const social = screen.getByLabelText('Streaming and social links');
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
    const brand = screen.getByRole('link', { name: 'Ekke home' });
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const social = screen.getByLabelText('Streaming and social links');
    nav.getBoundingClientRect = () => ({ bottom: 80 });
    social.getBoundingClientRect = () => ({ bottom: 75 });

    fireEvent.scroll(window);
    expect(brand).not.toHaveAttribute('inert');
    expect(social).not.toHaveAttribute('inert');
  });

  test('brings the logo and social links back when a phone turns into a wide screen', () => {
    window.innerWidth = 375;
    renderAt('/');
    const brand = screen.getByRole('link', { name: 'Ekke home' });
    const social = screen.getByLabelText('Streaming and social links');
    fireEvent.scroll(window);
    expect(brand).toHaveAttribute('inert');

    window.innerWidth = 1024;
    fireEvent(window, new Event('resize'));
    expect(brand).not.toHaveAttribute('inert');
    expect(social).not.toHaveAttribute('inert');
  });
});

describe('scroll position on navigation', () => {
  const primaryLink = (name) =>
    within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', { name });

  test('opens a new page at the top and leaves back navigation to the browser', async () => {
    const user = userEvent.setup();
    renderAt('/');
    expect(window.scrollTo).not.toHaveBeenCalled();

    await user.click(primaryLink('Music'));
    expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    window.scrollTo.mockClear();
    await user.click(screen.getByRole('button', { name: 'History back' }));
    expect(screen.getByRole('link', { name: 'Watch the vids' })).toBeInTheDocument();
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

    await user.click(screen.getByRole('link', { name: 'Join the list' }));
    expect(Element.prototype.scrollIntoView.mock.contexts[0]).toHaveAttribute('id', 'newsletter');
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

describe('mailing list signup', () => {
  test('is hidden everywhere until a signup service is set', () => {
    const home = renderAt('/');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Join the list' })).not.toBeInTheDocument();
    expect(screen.queryByText('Get updates')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View contact details' })).toBeInTheDocument();
    home.unmount();

    renderAt('/contact');
    expect(screen.queryByText('Join the list')).not.toBeInTheDocument();
  });

  test('comes back working when a signup service is set', async () => {
    newsletterConfig.actionUrl = 'https://example.com/subscribe';
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({});
    const user = userEvent.setup();
    const contact = renderAt('/contact');
    expect(screen.getByRole('link', { name: 'Join the list' })).toHaveAttribute(
      'href',
      bookingInfo.listHref
    );
    contact.unmount();

    renderAt('/');
    expect(screen.getByRole('link', { name: 'Get updates' })).toHaveAttribute(
      'href',
      bookingInfo.listHref
    );
    await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'fan@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the list' }));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toBe('https://example.com/subscribe');
    expect(fetchMock.mock.calls[0][1].body.get('email')).toBe('fan@example.com');
    expect(await screen.findByText(newsletterConfig.successMessage)).toBeInTheDocument();
  });
});

test('shows the booking email address on the contact page on phones', () => {
  const style = applyPhoneStyles();
  renderAt('/contact');

  expect(screen.getByText(bookingInfo.email)).toBeVisible();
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
  await user.click(screen.getByRole('link', { name: 'Back to home' }));
  expect(screen.getByRole('link', { name: 'Watch the vids' })).toBeInTheDocument();
});

describe('shows schedule', () => {
  test('has no tabs while there are no past shows', () => {
    renderAt('/shows');

    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    expect(screen.getByText('No public dates yet.')).toBeInTheDocument();
  });

  test('brings the past shows tab back once there is a past show', async () => {
    pastShows.push({
      id: 'show-test',
      title: 'Test show',
      date: '1 May 2026',
      venue: 'Test venue',
      city: 'Test city',
      note: 'Test note',
    });
    const user = userEvent.setup();
    renderAt('/shows');

    expect(screen.getByText('No public dates yet.')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Past shows' }));
    expect(screen.getByText('Test show')).toBeInTheDocument();
  });
});

test.each(['/', '/shows'])('%s has no placeholder show text', (path) => {
  const { container } = renderAt(path);

  expect(container).not.toHaveTextContent(/TBC|Stage proof 0|archive 0|once confirmed/);
});

test('names the live clips by number and keeps the home captions', () => {
  const shows = renderAt('/shows');
  const clipTitles = [...shows.container.querySelectorAll('.live_clip_card')].map((card) => [
    card.querySelector('source').getAttribute('src').match(/clip-(\d)/)[1],
    card.querySelector('.clip_copy').textContent,
  ]);
  expect(clipTitles).toHaveLength(4);
  clipTitles.forEach(([number, text]) => expect(text).toBe(`Live clip ${number}`));
  shows.unmount();

  renderAt('/');
  expect(screen.getByText('Control and presence')).toBeInTheDocument();
  expect(screen.getByText('How the records land')).toBeInTheDocument();
});

test('uses the approved wording', () => {
  const home = renderAt('/');
  const bookings = within(home.container.querySelector('#newsletter'));
  expect(bookings.getByText('Bookings')).toBeInTheDocument();
  expect(
    bookings.getByText('Reach out directly for bookings, press, features, and real opportunities.')
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'See the live clips' })).toHaveAttribute('href', '/shows');
  home.unmount();

  const music = renderAt('/music');
  expect(
    screen.getByText('Spotify, Apple Music, SoundCloud, and YouTube are all linked here.')
  ).toBeInTheDocument();
  music.unmount();

  const shows = renderAt('/shows');
  expect(
    screen.getByText('Watch the clips, and reach out when the fit is real.')
  ).toBeInTheDocument();
  shows.unmount();

  renderAt('/videos');
  expect(
    screen.getByText(
      'HDKN is the first watch. After that, move to CAMERAZ, 4CAST featuring Lil B, the podcast appearance, and the cypher for collaboration, personality, and straight bars.'
    )
  ).toBeInTheDocument();
});

test('does not list merch in the header or footer', () => {
  renderAt('/');

  expect(screen.queryByText('Merch')).not.toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
});

test('the bookings card has no label of its own under the Bookings label', () => {
  const { container } = renderAt('/');
  const bookings = within(container.querySelector('#newsletter'));

  expect(bookings.getByText('Bookings')).toBeInTheDocument();
  expect(bookings.queryByText('Booking')).not.toBeInTheDocument();
});

test('the newsletter description does not promise merch', () => {
  newsletterConfig.actionUrl = 'https://example.com/signup';
  renderAt('/');

  expect(
    screen.getByText(
      'Get release drops, live updates, and first notice when new music, videos, and shows are on the way.'
    )
  ).toBeInTheDocument();
});

test('the press heading is plain text with press-ready kept on one line', () => {
  renderAt('/press');

  const heading = screen.getByRole('heading', { level: 1 });
  expect(heading.textContent).toBe('The press-ready version of the project');
  expect(within(heading).getByText('press-ready')).toHaveClass('nowrap');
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
