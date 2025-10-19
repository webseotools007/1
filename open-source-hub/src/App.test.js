import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header with site title', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/OpenSourceHub/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
