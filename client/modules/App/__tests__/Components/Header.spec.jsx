import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent } from '@testing-library/react';
import { Header } from '../../components/Header/Header';
import { renderWithIntl } from '../../../../util/render-with-intl';

afterEach(cleanup);

const intl = { locale: 'en', enabledLanguages: ['en', 'fr'] };
const header = (toggleAddPost = () => {}) =>
  <Header switchLanguage={() => {}} intl={intl} toggleAddPost={toggleAddPost} />;

test('renders the header properly', () => {
  const { getByText } = renderWithIntl(header());

  expect(getByText('MERN Starter Blog').getAttribute('href')).toBe('/');
  expect(getByText('Add Post')).toBeTruthy();
});

test('doesn\'t add post in pages other than home', () => {
  const { queryByText } = renderWithIntl(header(), '/posts/a-b');

  expect(queryByText('Add Post')).toBeNull();
});

test('toggleAddPost called properly', () => {
  const toggleAddPost = vi.fn();
  const { getByText } = renderWithIntl(header(toggleAddPost));

  fireEvent.click(getByText('Add Post'));
  expect(toggleAddPost).toHaveBeenCalledOnce();
});
