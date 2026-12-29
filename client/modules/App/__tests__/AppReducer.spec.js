import { expect, test } from 'vitest';
import appReducer, { getShowAddPost } from '../AppReducer';
import { toggleAddPost } from '../AppActions';

const reducerTest = (reducer, state, action, result) => expect(reducer(state, action)).toEqual(result);

test('action for TOGGLE_ADD_POST is working', () => {
  reducerTest(
    appReducer,
    { showAddPost: false },
    toggleAddPost(),
    { showAddPost: true }
  );
});

test('getShowAddPost selector', () => {
  expect(getShowAddPost({
    app: { showAddPost: false },
  })).toBe(false);
});
