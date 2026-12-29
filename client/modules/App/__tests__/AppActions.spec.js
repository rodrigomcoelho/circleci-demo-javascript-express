import { expect, test } from 'vitest';
import { TOGGLE_ADD_POST, toggleAddPost } from '../AppActions';

test('should return the correct type for toggleAddPost', () => {
  expect(toggleAddPost()).toEqual({ type: TOGGLE_ADD_POST });
});
