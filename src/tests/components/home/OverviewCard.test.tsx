import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import OverviewCard from '@/app/(home)/_components/OverviewCard';
import { FaProjectDiagram } from 'react-icons/fa';
import { AboutRoute } from '@/utils/metadata/Routes';

describe('OverviewCard', () => {
  const defaultProps = {
    icon: FaProjectDiagram,
    title: 'Test Title',
    description: 'Test Description',
    path: AboutRoute.path,
  };

  it('should render the title', () => {
    render(<OverviewCard {...defaultProps} />);
    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
  });

  it('should render the description', () => {
    render(<OverviewCard {...defaultProps} />);
    expect(screen.getByText(defaultProps.description)).toBeInTheDocument();
  });

  it('should render the icon', () => {
    const { container } = render(<OverviewCard {...defaultProps} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('should have a link to the correct path', () => {
    render(<OverviewCard {...defaultProps} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', defaultProps.path);
  });
});
