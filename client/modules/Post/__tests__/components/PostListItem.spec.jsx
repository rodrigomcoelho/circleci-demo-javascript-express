import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent } from '@testing-library/react';
import PostListItem from '../../components/PostListItem/PostListItem';
import { renderWithIntl } from '../../../../util/render-with-intl';

afterEach(cleanup);

const post = { name: 'Prashant', title: 'Hello Mern', slug: 'hello-mern', cuid: 'f34gb2bh24b24b2', content: "All cats meow 'mern!'" };

test('renders properly', () => {
  const { container, getByText } = renderWithIntl(<PostListItem post={post} onDelete={() => {}} />);

  expect(getByText(post.title).getAttribute('href')).toBe('/posts/hello-mern-f34gb2bh24b24b2');
  expect(container.querySelector('.author-name').textContent).toContain(post.name);
  expect(container.querySelector('.post-desc').textContent).toBe(post.content);
});

test('calls onDelete', () => {
  const onDelete = vi.fn();
  const { getByText } = renderWithIntl(<PostListItem post={post} onDelete={onDelete} />);

  fireEvent.click(getByText('Delete Post'));
  expect(onDelete).toHaveBeenCalledOnce();
});
