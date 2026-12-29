/**
 * Client entry point
 */
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import { configureStore } from './store';

// Initialize store
const store = configureStore(window.__INITIAL_STATE__);

hydrateRoot(document.getElementById('root'), <App store={store} />);
