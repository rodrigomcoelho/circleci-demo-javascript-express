/**
 * Main store function
 */
import { legacy_createStore as createStore, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import rootReducer from './reducers';

export function configureStore(initialState = {}) {
  // Redux DevTools browser extension, when installed
  const composeEnhancers = (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

  return createStore(rootReducer, initialState, composeEnhancers(applyMiddleware(thunk)));
}
