import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Page from '../src/app/(home)/page';

test('Page', () => {
  render(<Page />);
  expect(screen.findByText('Get started by editing')).toBeDefined();
});
