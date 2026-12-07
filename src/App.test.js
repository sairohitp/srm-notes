import { render, screen } from '@testing-library/react';
import App, { matches } from './App';

test('shows the empty state', () => {
  render(<App />);
  expect(screen.getByText(/No notes yet/i)).toBeInTheDocument();
});

test('search matches subject, title and body', () => {
  const note = { subject: 'OS', title: 'Scheduling', body: 'Round robin' };
  expect(matches(note, 'robin')).toBe(true);
  expect(matches(note, 'os')).toBe(true);
  expect(matches(note, 'dbms')).toBe(false);
});
