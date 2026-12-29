import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent } from '@testing-library/react';
import { App } from '../App';
import { toggleAddPost } from '../AppActions';
import { renderWithIntl } from '../../../util/render-with-intl';

afterEach(cleanup);

const intl = { locale: 'en', enabledLanguages: ['en', 'fr'] };

test('renders properly', () => {
  const { getByText } = renderWithIntl(<App dispatch={vi.fn()} intl={intl}><h1>Test</h1></App>);

  expect(getByText('Test').parentElement.className).toBe('container');
  expect(getByText('MERN Starter Blog')).toBeTruthy();
  expect(getByText(/Hashnode/)).toBeTruthy();
});

test('clicking add post dispatches toggleAddPost', () => {
  const dispatch = vi.fn();
  const { getByText } = renderWithIntl(<App dispatch={dispatch} intl={intl}><h1>Test</h1></App>);

  fireEvent.click(getByText('Add Post'));
  expect(dispatch).toHaveBeenCalledWith(toggleAddPost());
});
