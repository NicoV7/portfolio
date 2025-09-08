import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AppRouter } from '../router/Router';

const renderWithProviders = (initialRoute = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </MemoryRouter>,
  );
};

describe('Accessibility Compliance', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Semantic HTML Structure', () => {
    it('has proper document structure with main landmark', async () => {
      renderWithProviders('/');

      await screen.findByRole('main');

      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    it('has proper heading hierarchy on home page', async () => {
      renderWithProviders('/');

      const h1 = await screen.findByRole('heading', { level: 1 });
      expect(h1).toBeInTheDocument();
      expect(h1).toHaveTextContent('Welcome to My Portfolio');
    });

    it('has proper heading hierarchy on all pages', async () => {
      const routes = [
        '/',
        '/projects',
        '/blog',
        '/about',
        '/analytics',
        '/resume',
        '/playground',
      ];

      for (const route of routes) {
        const { unmount } = renderWithProviders(route);

        await screen.findByRole('heading', { level: 1 });
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

        unmount();
      }
    });
  });

  describe('ARIA Labels and Roles', () => {
    it('navigation has proper ARIA labels', async () => {
      renderWithProviders('/');

      await screen.findByRole('navigation');

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('aria-label', 'Main navigation');
    });

    it('interactive elements have proper ARIA attributes', async () => {
      renderWithProviders('/');

      await screen.findByRole('button', { name: /toggle mobile menu/i });

      const mobileToggle = screen.getByRole('button', {
        name: /toggle mobile menu/i,
      });
      expect(mobileToggle).toHaveAttribute('aria-expanded');
    });

    it('theme toggle has proper accessibility labels', async () => {
      renderWithProviders('/');

      const themeButtons = await screen.findAllByRole('button', {
        name: /switch to dark mode/i,
      });
      expect(themeButtons.length).toBeGreaterThanOrEqual(1);
      expect(themeButtons[0]).toHaveAttribute('aria-label');
    });
  });

  describe('Skip Navigation', () => {
    it('provides skip to content link', async () => {
      renderWithProviders('/');

      await screen.findByText(/skip to content/i);

      const skipLink = screen.getByText(/skip to content/i);
      expect(skipLink).toHaveAttribute('href', '#main-content');

      const mainContent = screen.getByRole('main');
      expect(mainContent).toHaveAttribute('id', 'main-content');
    });
  });

  describe('Color Contrast and Theming', () => {
    it('supports light and dark themes', async () => {
      renderWithProviders('/');

      await screen.findByRole('main');

      expect(screen.getByRole('main')).toHaveClass('min-h-screen');

      // Check that theme classes are applied (tested in theme context)
      expect(document.body).toHaveClass('theme-light');
    });
  });

  describe('Responsive Design', () => {
    it('renders mobile-friendly navigation', async () => {
      renderWithProviders('/');

      await screen.findByTestId('mobile-menu');

      expect(screen.getByTestId('mobile-menu')).toHaveClass('md:hidden');
      expect(screen.getByTestId('desktop-menu')).toHaveClass(
        'hidden',
        'md:flex',
      );
    });

    it('has responsive container classes', async () => {
      renderWithProviders('/');

      await screen.findByRole('main');

      const main = screen.getByRole('main');
      const container = main.querySelector('.max-w-7xl');
      expect(container).toHaveClass('mx-auto', 'px-4', 'sm:px-6', 'lg:px-8');
    });
  });

  describe('Cross-Route Accessibility', () => {
    it('maintains accessibility across all routes', async () => {
      const routes = [
        '/',
        '/projects',
        '/blog',
        '/about',
        '/analytics',
        '/resume',
        '/playground',
      ];

      for (const route of routes) {
        const { unmount } = renderWithProviders(route);

        // Every route should have main content
        await screen.findByRole('main');
        expect(screen.getByRole('main')).toBeInTheDocument();

        // Every route should have navigation
        expect(screen.getByRole('navigation')).toBeInTheDocument();

        // Every route should have a heading
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

        unmount();
      }
    });
  });
});
