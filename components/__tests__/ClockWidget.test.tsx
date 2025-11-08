
import React from 'react';
import { render, screen } from '@testing-library/react';
import ClockWidget from '../dashboard/ClockWidget';

describe('ClockWidget', () => {
  it('renders the date in en-US format', () => {
    // Mock the Date object to ensure consistent output
    const constantDate = new Date('2024-07-27T10:00:00Z');
    jest.spyOn(global, 'Date').mockImplementation(() => constantDate);

    render(<ClockWidget />);

    // Check if the date is formatted correctly
    const expectedDate = 'Saturday, July 27, 2024';
    const dateElement = screen.getByText(expectedDate);
    expect(dateElement).toBeInTheDocument();

    // Clean up the mock
    jest.restoreAllMocks();
  });
});
