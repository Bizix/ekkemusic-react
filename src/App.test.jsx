import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { pageCopy } from './components/siteData';

test('renders the home hero content', () => {
  const { container } = render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  const { title, actions } = pageCopy.home.hero;

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(title);
  expect(
    [...container.querySelectorAll('.hero_copy .button')].map((link) => link.textContent)
  ).toEqual(actions.map((action) => action.label));
});
