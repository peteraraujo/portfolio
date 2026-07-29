import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Overview, { OverviewData } from '@/app/(home)/_components/Overview';

const mockData: OverviewData = {
  title: "Start Exploring",
  content: "Discover my projects, learn about my background, and get in touch.",
  cardDescriptions: {
    projects: "Explore software projects built to solve real-world problems.",
    about: "Learn about my background and development experience.",
    contact: "Reach out to discuss opportunities or collaborations."
  }
};

describe('Overview', () => {
  it('should render the main title', () => {
    render(<Overview data={mockData} />);
    expect(screen.getByText(mockData.title)).toBeInTheDocument();
  });

  it('should render the introductory paragraph', () => {
    render(<Overview data={mockData} />);
    expect(screen.getByText(mockData.content)).toBeInTheDocument();
  });

  it('should render all three overview cards with correct descriptions', () => {
    render(<Overview data={mockData} />);
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText(mockData.cardDescriptions.projects)).toBeInTheDocument();

    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText(mockData.cardDescriptions.about)).toBeInTheDocument();

    expect(screen.getByText('Contact')).toBeInTheDocument();
    expect(screen.getByText(mockData.cardDescriptions.contact)).toBeInTheDocument();
  });
});
