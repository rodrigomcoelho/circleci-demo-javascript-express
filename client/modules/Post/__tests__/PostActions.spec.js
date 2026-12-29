import { expect, test } from 'vitest';

import {
  ADD_POST,
  DELETE_POST,
  ADD_POSTS,
  addPost,
  deletePost,
  addPosts,
} from '../PostActions';

const post = { name: 'Prashant', title: 'Hello Mern', cuid: 'f34gb2bh24b24b2', content: "All cats meow 'mern!'", slug: 'hello-mern', _id: 1 };

test('should return the correct type for addPost', () => {
  expect(addPost(post)).toEqual({ type: ADD_POST, post });
});

test('should return the correct type for deletePost', () => {
  expect(deletePost(post.cuid)).toEqual({ type: DELETE_POST, cuid: post.cuid });
});

test('should return the correct type for addPosts', () => {
  expect(addPosts([post])).toEqual({ type: ADD_POSTS, posts: [post] });
});
