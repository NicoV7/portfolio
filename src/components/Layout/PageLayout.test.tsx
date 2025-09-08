import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '../../tests/utils/test-utils';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { PageLayout } from './PageLayout';

const renderWithProviders = (component: React.ReactNode) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('PageLayout', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Basic Structure', () => {
    it('renders navigation bar', () => {
      renderWithProviders(
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>,
      );

      expect(screen.getByRole('navigation')).toBeInTheDocument();
      expect(screen.getByText('Portfolio')).toBeInTheDocument();
    });

    it('renders main content area', () => {
      renderWithProviders(
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>,
      );

      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('has main content with proper ID for skip link', () => {
      renderWithProviders(
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>,
      );

      const mainContent = screen.getByRole('main');
      expect(mainContent).toHaveAttribute('id', 'main-content');
    });

    it('applies proper styling classes to main', () => {
      renderWithProviders(
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>,
      );

      const mainContent = screen.getByRole('main');
      expect(mainContent).toHaveClass('min-h-screen', 'pt-4', 'pb-8');
    });

    it('applies responsive container classes', () => {
      renderWithProviders(
        <PageLayout>
          <div data-testid="content">Test Content</div>
        </PageLayout>,
      );

      const container = screen.getByTestId('content').parentElement;
      expect(container).toHaveClass(
        'max-w-7xl',
        'mx-auto',
        'px-4',
        'sm:px-6',
        'lg:px-8',
      );
    });
  });

  describe('Footer Rendering', () => {
    it('renders footer when provided', () => {
      renderWithProviders(
        <PageLayout footer={<div>Footer Content</div>}>
          <div>Main Content</div>
        </PageLayout>,
      );

      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
      expect(screen.getByText('Footer Content')).toBeInTheDocument();
    });

    it('renders without footer when not provided', () => {
      renderWithProviders(
        <PageLayout>
          <div>Main Content</div>
        </PageLayout>,
      );

      expect(screen.getByText('Main Content')).toBeInTheDocument();
      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    });

    it('applies correct footer styling and accessibility', () => {
      renderWithProviders(
        <PageLayout footer={<div>Footer Content</div>}>
          <div>Main Content</div>
        </PageLayout>,
      );

      const footer = screen.getByRole('contentinfo');
      expect(footer).toHaveClass('bg-white', 'dark:bg-gray-800', 'border-t');
    });
  });

  describe('Custom Styling', () => {
    it('supports custom className', () => {
      renderWithProviders(
        <PageLayout className="custom-layout-class">
          <div>Test Content</div>
        </PageLayout>,
      );

      const layout = screen
        .getByText('Test Content')
        .closest('.custom-layout-class');
      expect(layout).toBeInTheDocument();
    });

    it('merges custom className with default classes', () => {
      const { container } = renderWithProviders(
        <PageLayout className="custom-class">
          <div>Test Content</div>
        </PageLayout>,
      );

      const rootElement = container.firstChild as HTMLElement;
      expect(rootElement).toHaveClass(
        'min-h-screen',
        'bg-gray-50',
        'dark:bg-gray-900',
        'custom-class',
      );
    });
  });

  describe('Layout Structure', () => {
    it('maintains proper document flow', () => {
      renderWithProviders(
        <PageLayout footer={<div>Footer</div>}>
          <div>Main Content</div>
        </PageLayout>,
      );

      const navigation = screen.getByRole('navigation');
      const main = screen.getByRole('main');
      const footer = screen.getByRole('contentinfo');

      expect(navigation.compareDocumentPosition(main)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      expect(main.compareDocumentPosition(footer)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it('provides full height layout structure', () => {
      const { container } = renderWithProviders(
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>,
      );

      const rootElement = container.firstChild as HTMLElement;
      expect(rootElement).toHaveClass('min-h-screen');
    });
  });

  describe('Accessibility', () => {
    it('has correct semantic structure with landmarks', () => {
      renderWithProviders(
        <PageLayout footer={<div>Footer</div>}>
          <div>Main Content</div>
        </PageLayout>,
      );

      expect(screen.getByRole('navigation')).toBeInTheDocument();
      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('provides skip link target in main content', () => {
      renderWithProviders(
        <PageLayout>
          <div>Main Content</div>
        </PageLayout>,
      );

      const skipLink = screen.getByText('Skip to content');
      const mainContent = screen.getByRole('main');

      expect(skipLink).toHaveAttribute('href', '#main-content');
      expect(mainContent).toHaveAttribute('id', 'main-content');
    });
  });
});
