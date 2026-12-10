import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { CourseSearchAndFiltersSection } from './CourseSearchAndFiltersSection';

it('offers every published course category, including AI Coding, and selects it', () => {
  const onFilterChange = vi.fn();
  render(<CourseSearchAndFiltersSection query="" onQueryChange={() => {}} selectedFilter="All courses" onFilterChange={onFilterChange} categories={['AI Marketing', 'AI Content', 'AI Coding']} />);
  fireEvent.click(screen.getByRole('radio', { name: 'AI Coding' }));
  expect(onFilterChange).toHaveBeenCalledWith('AI Coding');
  expect(screen.getByRole('radio', { name: 'သင်တန်းအားလုံး' })).toBeTruthy();
});
