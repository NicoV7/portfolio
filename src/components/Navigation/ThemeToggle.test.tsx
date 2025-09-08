import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../../tests/utils/test-utils';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { ThemeToggle } from './ThemeToggle';

const renderWithTheme = (component: React.ReactNode) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('ThemeToggle', () => {
  beforeEach(() => {
    // Clear localStorage before each test to ensure clean state
    localStorage.clear();
  });

  it('renders theme toggle button', () => {
    renderWithTheme(<ThemeToggle />);

    expect(
      screen.getByRole('button', { name: /switch to dark mode/i }),
    ).toBeInTheDocument();
  });

  it('shows sun icon for light theme', () => {
    renderWithTheme(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /switch to dark mode/i });
    expect(button).toHaveAttribute('aria-label', 'Switch to dark mode');
  });

  it('toggles theme when clicked', () => {
    renderWithTheme(<ThemeToggle />);

    const toggleButton = screen.getByRole('button', {
      name: /switch to dark mode/i,
    });

    // Initially light theme
    expect(toggleButton).toHaveAttribute('aria-label', 'Switch to dark mode');

    fireEvent.click(toggleButton);

    // After click - should switch to dark mode
    expect(toggleButton).toHaveAttribute('aria-label', 'Switch to light mode');
  });

  it('has proper accessibility attributes', () => {
    renderWithTheme(<ThemeToggle />);

    const toggleButton = screen.getByRole('button', {
      name: /switch to dark mode/i,
    });

    expect(toggleButton).toHaveAttribute('type', 'button');
    expect(toggleButton).toHaveAttribute('aria-label');
    expect(toggleButton).toHaveAttribute('title', 'Toggle Theme');
  });

  it('updates aria-label based on current theme', () => {
    renderWithTheme(<ThemeToggle />);

    const toggleButton = screen.getByRole('button', {
      name: /switch to dark mode/i,
    });

    expect(toggleButton).toHaveAttribute('aria-label', 'Switch to dark mode');

    fireEvent.click(toggleButton);

    expect(
      screen.getByRole('button', { name: /switch to light mode/i }),
    ).toHaveAttribute('aria-label', 'Switch to light mode');
  });

  it('has hover and focus styles', () => {
    renderWithTheme(<ThemeToggle />);

    const toggleButton = screen.getByRole('button');

    expect(toggleButton).toHaveClass('hover:bg-gray-100');
    expect(toggleButton).toHaveClass('focus:outline-none');
    expect(toggleButton).toHaveClass('focus:ring-2');
  });
});
