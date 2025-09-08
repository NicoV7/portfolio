import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '../tests/utils/test-utils';
import { ThemeProvider, useTheme } from './ThemeContext';

// Test component to access theme context
const TestComponent = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <span data-testid="current-theme">{theme}</span>
      <button onClick={toggleTheme} data-testid="toggle-theme">
        Toggle Theme
      </button>
    </div>
  );
};

// Test component that throws error when used outside provider
const ComponentWithoutProvider = () => {
  const { theme } = useTheme();
  return <div>{theme}</div>;
};

describe('ThemeContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('ThemeProvider', () => {
    it('provides default light theme', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    });

    it('persists theme to localStorage', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      fireEvent.click(screen.getByTestId('toggle-theme'));

      expect(localStorage.getItem('portfolio-theme')).toBe('dark');
      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    });

    it('loads theme from localStorage on initialization', () => {
      localStorage.setItem('portfolio-theme', 'dark');

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    });

    it('toggles theme between light and dark', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      const themeDisplay = screen.getByTestId('current-theme');
      const toggleButton = screen.getByTestId('toggle-theme');

      expect(themeDisplay).toHaveTextContent('light');

      fireEvent.click(toggleButton);
      expect(themeDisplay).toHaveTextContent('dark');

      fireEvent.click(toggleButton);
      expect(themeDisplay).toHaveTextContent('light');
    });

    it('applies theme class to document body', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      expect(document.body.classList.contains('theme-light')).toBe(true);

      fireEvent.click(screen.getByTestId('toggle-theme'));
      expect(document.body.classList.contains('theme-dark')).toBe(true);
      expect(document.body.classList.contains('theme-light')).toBe(false);
    });

    it('handles invalid localStorage theme gracefully', () => {
      localStorage.setItem('portfolio-theme', 'invalid-theme');

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      );

      expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    });
  });

  describe('useTheme hook', () => {
    it('throws error when used outside ThemeProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      expect(() => {
        render(<ComponentWithoutProvider />);
      }).toThrow('useTheme must be used within a ThemeProvider');

      consoleSpy.mockRestore();
    });
  });
});
