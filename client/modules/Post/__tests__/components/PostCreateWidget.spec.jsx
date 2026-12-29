import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent } from '@testing-library/react';
import PostCreateWidget from '../../components/PostCreateWidget/PostCreateWidget';
import { renderWithIntl } from '../../../../util/render-with-intl';

afterEach(cleanup);

test('renders properly', () => {
  const { container, getByText } = renderWithIntl(<PostCreateWidget addPost={() => {}} showAddPost />);

  expect(container.firstChild.className).toBe('form appear');
  expect(getByText('Create new post').tagName).toBe('H2');
  expect(container.querySelectorAll('input')).toHaveLength(2);
  expect(container.querySelectorAll('textarea')).toHaveLength(1);
});

test('hide when showAddPost is false', () => {
  const { container } = renderWithIntl(<PostCreateWidget addPost={() => {}} showAddPost={false} />);

  expect(container.firstChild.classList.contains('appear')).toBe(false);
});

test('calls addPost', () => {
  const addPost = vi.fn();
  const { container, getByText } = renderWithIntl(<PostCreateWidget addPost={addPost} showAddPost />);
  const [name, title] = container.querySelectorAll('input');

  name.value = 'David';
  title.value = 'Some Title';
  container.querySelector('textarea').value = 'Bla Bla Bla';

  fireEvent.click(getByText('Submit'));
  expect(addPost).toHaveBeenCalledWith('David', 'Some Title', 'Bla Bla Bla');
});

test('empty form doesn\'t call addPost', () => {
  const addPost = vi.fn();
  const { getByText } = renderWithIntl(<PostCreateWidget addPost={addPost} showAddPost />);

  fireEvent.click(getByText('Submit'));
  expect(addPost).not.toHaveBeenCalled();
});
