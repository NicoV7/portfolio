import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PageTransition, withPageTransition } from './PageTransition';

const TestComponent: React.FC<{ message?: string }> = ({
  message = 'Test Content',
}) => <div>{message}</div>;

describe('PageTransition', () => {
  describe('Component', () => {
    it('renders children correctly', () => {
      render(
        <PageTransition>
          <div>Test Content</div>
        </PageTransition>,
      );

      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('applies default transition classes', () => {
      render(
        <PageTransition>
          <div>Test Content</div>
        </PageTransition>,
      );

      const wrapper = screen.getByTestId('page-transition');
      expect(wrapper).toHaveClass(
        'transition-opacity',
        'duration-300',
        'ease-in-out',
      );
    });

    it('applies custom className', () => {
      render(
        <PageTransition className="custom-class">
          <div>Test Content</div>
        </PageTransition>,
      );

      const wrapper = screen.getByTestId('page-transition');
      expect(wrapper).toHaveClass('custom-class');
    });

    it('has correct default opacity style', () => {
      render(
        <PageTransition>
          <div>Test Content</div>
        </PageTransition>,
      );

      const wrapper = screen.getByTestId('page-transition');
      expect(wrapper).toHaveStyle({ opacity: 1 });
    });

    it('has proper test id for testing', () => {
      render(
        <PageTransition>
          <div>Test Content</div>
        </PageTransition>,
      );

      expect(screen.getByTestId('page-transition')).toBeInTheDocument();
    });
  });

  describe('HOC withPageTransition', () => {
    it('wraps component with PageTransition', () => {
      const WrappedComponent = withPageTransition(TestComponent);

      render(<WrappedComponent message="Wrapped Content" />);

      expect(screen.getByText('Wrapped Content')).toBeInTheDocument();
      expect(screen.getByTestId('page-transition')).toBeInTheDocument();
    });

    it('passes props to wrapped component', () => {
      const WrappedComponent = withPageTransition(TestComponent);

      render(<WrappedComponent message="Custom Message" />);

      expect(screen.getByText('Custom Message')).toBeInTheDocument();
    });

    it('sets correct display name', () => {
      const WrappedComponent = withPageTransition(TestComponent);

      expect(WrappedComponent.displayName).toBe(
        'withPageTransition(TestComponent)',
      );
    });

    it('handles components without display name', () => {
      const AnonymousComponent: React.FC = () => <div>Anonymous</div>;
      const WrappedAnonymous = withPageTransition(AnonymousComponent);

      expect(WrappedAnonymous.displayName).toBe(
        'withPageTransition(AnonymousComponent)',
      );
    });

    it('applies transition wrapper styling', () => {
      const WrappedComponent = withPageTransition(TestComponent);

      render(<WrappedComponent />);

      const wrapper = screen.getByTestId('page-transition');
      expect(wrapper).toHaveClass(
        'transition-opacity',
        'duration-300',
        'ease-in-out',
      );
    });
  });
});
