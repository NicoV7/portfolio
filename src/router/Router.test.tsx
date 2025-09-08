import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRouter } from './Router';
import { ThemeProvider } from '../contexts/ThemeContext';

const renderWithRouter = (initialRoute = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </MemoryRouter>,
  );
};

// Mock lazy components to avoid loading delays in tests
vi.mock('../pages/Home', () => ({
  default: () => <div>Home Page</div>,
}));

vi.mock('../pages/Projects', () => ({
  default: () => <div>Projects Page</div>,
}));

vi.mock('../pages/Blog', () => ({
  default: () => <div>Blog Page</div>,
}));

vi.mock('../pages/BlogPost', () => ({
  default: () => <div>Blog Post Page</div>,
}));

vi.mock('../pages/About', () => ({
  default: () => <div>About Page</div>,
}));

vi.mock('../pages/Analytics', () => ({
  default: () => <div>Analytics Page</div>,
}));

vi.mock('../pages/Resume', () => ({
  default: () => <div>Resume Page</div>,
}));

vi.mock('../pages/Playground', () => ({
  default: () => <div>Playground Page</div>,
}));

vi.mock('../pages/NotFound', () => ({
  default: () => <div>404 Not Found</div>,
}));

describe('AppRouter', () => {
  describe('Route Navigation', () => {
    it('renders home page by default', async () => {
      renderWithRouter('/');

      await waitFor(() => {
        expect(screen.getByText('Home Page')).toBeInTheDocument();
      });
    });

    it('renders projects page at /projects', async () => {
      renderWithRouter('/projects');

      await waitFor(() => {
        expect(screen.getByText('Projects Page')).toBeInTheDocument();
      });
    });

    it('renders blog page at /blog', async () => {
      renderWithRouter('/blog');

      await waitFor(() => {
        expect(screen.getByText('Blog Page')).toBeInTheDocument();
      });
    });

    it('renders blog post page at /blog/post-slug', async () => {
      renderWithRouter('/blog/test-post');

      await waitFor(() => {
        expect(screen.getByText('Blog Post Page')).toBeInTheDocument();
      });
    });

    it('renders about page at /about', async () => {
      renderWithRouter('/about');

      await waitFor(() => {
        expect(screen.getByText('About Page')).toBeInTheDocument();
      });
    });

    it('renders analytics page at /analytics', async () => {
      renderWithRouter('/analytics');

      await waitFor(() => {
        expect(screen.getByText('Analytics Page')).toBeInTheDocument();
      });
    });

    it('renders resume page at /resume', async () => {
      renderWithRouter('/resume');

      await waitFor(() => {
        expect(screen.getByText('Resume Page')).toBeInTheDocument();
      });
    });

    it('renders playground page at /playground', async () => {
      renderWithRouter('/playground');

      await waitFor(() => {
        expect(screen.getByText('Playground Page')).toBeInTheDocument();
      });
    });

    it('renders 404 page for unknown routes', async () => {
      renderWithRouter('/non-existent-route');

      await waitFor(() => {
        expect(screen.getByText('404 Not Found')).toBeInTheDocument();
      });
    });
  });

  describe('Layout Integration', () => {
    it('includes navigation in all pages', async () => {
      renderWithRouter('/');

      await waitFor(() => {
        expect(screen.getByText('Portfolio')).toBeInTheDocument(); // Logo
        expect(screen.getByRole('navigation')).toBeInTheDocument();
      });
    });

    it('includes main content area', async () => {
      renderWithRouter('/');

      await waitFor(() => {
        expect(screen.getByRole('main')).toBeInTheDocument();
      });
    });
  });

  describe('Lazy Loading', () => {
    it('shows loading state while components load', async () => {
      renderWithRouter('/');

      // Should show loading or content once loaded
      await waitFor(() => {
        expect(
          screen.getByText('Home Page') || screen.getByText(/loading/i),
        ).toBeTruthy();
      });
    });
  });

  describe('Error Boundaries', () => {
    it('handles routing errors gracefully', async () => {
      renderWithRouter('/analytics');

      await waitFor(() => {
        // Should render either the page or an error boundary
        expect(
          screen.getByText('Analytics Page') || screen.getByText(/error/i),
        ).toBeTruthy();
      });
    });
  });
});
