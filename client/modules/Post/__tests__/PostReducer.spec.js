import { expect, test } from 'vitest';
import postReducer, { getPost, getPosts } from '../PostReducer';
import { addPost, deletePost, addPosts } from '../PostActions';

const reducerTest = (reducer, state, action, result) => expect(reducer(state, action)).toEqual(result);

test('action for ADD_POST is working', () => {
  reducerTest(
    postReducer,
    { data: ['foo'] },
    addPost({
      name: 'prank',
      title: 'first post',
      content: 'Hello world!',
      _id: null,
      cuid: null,
      slug: 'first-post',
    }),
    { data: [{
      name: 'prank',
      title: 'first post',
      content: 'Hello world!',
      _id: null,
      cuid: null,
      slug: 'first-post',
    }, 'foo'] }
  );
});

test('action for DELETE_POST is working', () => {
  reducerTest(
    postReducer,
    { data: [{
      name: 'prank',
      title: 'first post',
      content: 'Hello world!',
      cuid: 'abc',
      _id: 1,
      slug: 'first-post',
    }] },
    deletePost('abc'),
    { data: [] }
  );
});

test('action for ADD_POSTS is working', () => {
  reducerTest(
    postReducer,
    { data: [] },
    addPosts([
      {
        name: 'prank',
        title: 'first post',
        content: 'Hello world!',
        _id: null,
        cuid: null,
        slug: 'first-post',
      },
    ]),
    { data: [{
      name: 'prank',
      title: 'first post',
      content: 'Hello world!',
      _id: null,
      cuid: null,
      slug: 'first-post',
    }] }
  );
});

test('getPosts selector', () => {
  expect(getPosts({
      posts: { data: ['foo'] },
    })).toEqual(['foo']);
});

test('getPost selector', () => {
  expect(getPost({
      posts: { data: [{ cuid: '123' }] },
    }, '123')).toEqual({ cuid: '123' });
});

