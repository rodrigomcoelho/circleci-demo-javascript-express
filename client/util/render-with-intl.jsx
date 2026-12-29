import { IntlProvider } from 'react-intl';
import { MemoryRouter } from 'react-router';
import { render } from '@testing-library/react';
import { localizationData } from '../../Intl/setup';

export const renderWithIntl = (node, path = '/') => {
  const wrapper = ({ children }) => (
    <IntlProvider locale="en" messages={localizationData.en.messages}>
      <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>
    </IntlProvider>
  );
  return render(node, { wrapper });
};
