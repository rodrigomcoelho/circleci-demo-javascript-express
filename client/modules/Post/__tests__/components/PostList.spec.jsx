import { expect, test } from 'vitest';
import PostList from '../../components/PostList';
import { renderWithIntl } from '../../../../util/render-with-intl';

const posts = [
  { name: 'Prashant', title: 'Hello Mern', slug: 'hello-mern', cuid: 'f34gb2bh24b24b2', content: "All cats meow 'mern!'" },
  { name: 'Mayank', title: 'Hi Mern', slug: 'hi-mern', cuid: 'f34gb2bh24b24b3', content: "All dogs bark 'mern!'" },
];

test('renders the list', () => {
  const { container } = renderWithIntl(<PostList posts={posts} handleDeletePost={() => {}} />);

  expect(container.querySelectorAll('.single-post')).toHaveLength(2);
});
