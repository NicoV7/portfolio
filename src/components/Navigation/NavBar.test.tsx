import { describe, it, expect } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  within,
} from '../../tests/utils/test-utils';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { NavBar } from './NavBar';

const renderWithProviders = (component: React.ReactNode) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('NavBar', () => {
  describe('Desktop Navigation', () => {
    it('renders site logo', () => {
      renderWithProviders(<NavBar />);

      expect(screen.getByText('Portfolio')).toBeInTheDocument();
    });

    it('renders all navigation links in desktop menu', () => {
      renderWithProviders(<NavBar />);

      const desktopMenu = screen.getByTestId('desktop-menu');

      expect(
        within(desktopMenu).getByRole('link', { name: /home/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /projects/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /blog/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /about/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /analytics/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /resume/i }),
      ).toBeInTheDocument();
      expect(
        within(desktopMenu).getByRole('link', { name: /playground/i }),
      ).toBeInTheDocument();
    });

    it('renders theme toggle button', () => {
      renderWithProviders(<NavBar />);

      expect(
        screen.getAllByRole('button', { name: /switch to dark mode/i }),
      ).toHaveLength(2); // desktop + mobile
    });

    it('applies active link styling', () => {
      renderWithProviders(<NavBar />);

      const desktopMenu = screen.getByTestId('desktop-menu');
      const homeLink = within(desktopMenu).getByRole('link', { name: /home/i });
      expect(homeLink).toHaveClass('text-blue-600');
    });
  });

  describe('Mobile Navigation', () => {
    it('renders mobile menu toggle button', () => {
      renderWithProviders(<NavBar />);

      expect(
        screen.getByRole('button', { name: /toggle mobile menu/i }),
      ).toBeInTheDocument();
    });

    it('toggles mobile menu when button is clicked', () => {
      renderWithProviders(<NavBar />);

      const mobileToggle = screen.getByRole('button', {
        name: /toggle mobile menu/i,
      });

      // Mobile menu should be hidden initially
      expect(screen.getByTestId('mobile-menu')).toHaveClass('hidden');

      fireEvent.click(mobileToggle);

      // Mobile menu should be visible after click
      expect(screen.getByTestId('mobile-menu')).not.toHaveClass('hidden');
    });

    it('closes mobile menu when a link is clicked', () => {
      renderWithProviders(<NavBar />);

      const mobileToggle = screen.getByRole('button', {
        name: /toggle mobile menu/i,
      });

      // Open mobile menu
      fireEvent.click(mobileToggle);
      expect(screen.getByTestId('mobile-menu')).not.toHaveClass('hidden');

      // Click a mobile menu link
      const mobileMenu = screen.getByTestId('mobile-menu');
      const homeLink = within(mobileMenu).getByRole('link', { name: /home/i });

      fireEvent.click(homeLink);
      expect(screen.getByTestId('mobile-menu')).toHaveClass('hidden');
    });

    it('renders mobile navigation links when menu is open', () => {
      renderWithProviders(<NavBar />);

      const mobileToggle = screen.getByRole('button', {
        name: /toggle mobile menu/i,
      });
      fireEvent.click(mobileToggle);

      const mobileMenu = screen.getByTestId('mobile-menu');
      expect(mobileMenu).toBeVisible();

      expect(
        within(mobileMenu).getByRole('link', { name: /home/i }),
      ).toBeInTheDocument();
      expect(
        within(mobileMenu).getByRole('link', { name: /projects/i }),
      ).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      renderWithProviders(<NavBar />);

      expect(screen.getByRole('navigation')).toHaveAttribute(
        'aria-label',
        'Main navigation',
      );
      expect(
        screen.getByRole('button', { name: /toggle mobile menu/i }),
      ).toHaveAttribute('aria-expanded');
    });

    it('supports keyboard navigation', () => {
      renderWithProviders(<NavBar />);

      const desktopMenu = screen.getByTestId('desktop-menu');
      const firstLink = within(desktopMenu).getByRole('link', {
        name: /home/i,
      });
      firstLink.focus();

      expect(firstLink).toHaveFocus();
    });

    it('has skip to content link', () => {
      renderWithProviders(<NavBar />);

      expect(screen.getByText(/skip to content/i)).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('hides desktop menu on small screens', () => {
      renderWithProviders(<NavBar />);

      const desktopMenu = screen.getByTestId('desktop-menu');
      expect(desktopMenu).toHaveClass('hidden', 'md:flex');
    });

    it('hides mobile toggle on large screens', () => {
      renderWithProviders(<NavBar />);

      const mobileToggleContainer = screen.getByRole('button', {
        name: /toggle mobile menu/i,
      }).parentElement;
      expect(mobileToggleContainer).toHaveClass('md:hidden');
    });
  });
});
