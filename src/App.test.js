import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the property filters', () => {
  const { getByText } = render(<App />);
  expect(getByText('Filters')).toBeInTheDocument();
});
