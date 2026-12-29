import { expect, test } from 'vitest';
import { Footer } from '../../components/Footer/Footer';
import { renderWithIntl } from '../../../../util/render-with-intl';

test('renders the footer properly', () => {
  const { container } = renderWithIntl(<Footer />);
  const paragraphs = container.querySelectorAll('p');

  expect(paragraphs).toHaveLength(2);
  expect(paragraphs[0].textContent).toBe('© 2016 · Hashnode · LinearBytes Inc.');
});
