/**
 * Root Component
 */
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import IntlWrapper from './modules/Intl/IntlWrapper';

// Import Routes
import { AppRoutes } from './routes';

// Base stylesheet
import './main.css';

export default function App(props) {
  return (
    <Provider store={props.store}>
      <IntlWrapper>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </IntlWrapper>
    </Provider>
  );
}
