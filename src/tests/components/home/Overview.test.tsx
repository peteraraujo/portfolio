import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Overview from '@/components/home/Overview';

describe('Overview', () => {
  it('should render the main title', () => {
    render(<Overview />);
    expect(screen.getByText('Start Exploring')).toBeInTheDocument();
  });

  it('should render the introductory paragraph', () => {
    render(<Overview />);
    expect(screen.getByText('Discover my projects, learn about my background, and get in touch.')).toBeInTheDocument();
  });

  it('should render all three overview cards', () => {
    render(<Overview />);
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });
});
