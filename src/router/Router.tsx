import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PageLayout } from '../components/Layout/PageLayout';
import { LoadingSpinner } from '../components/UI/LoadingSpinner';

// Lazy load all page components for better performance
const Home = React.lazy(() => import('../pages/Home'));
const Projects = React.lazy(() => import('../pages/Projects'));
const Blog = React.lazy(() => import('../pages/Blog'));
const BlogPost = React.lazy(() => import('../pages/BlogPost'));
const About = React.lazy(() => import('../pages/About'));
const Analytics = React.lazy(() => import('../pages/Analytics'));
const Resume = React.lazy(() => import('../pages/Resume'));
const Playground = React.lazy(() => import('../pages/Playground'));
const NotFound = React.lazy(() => import('../pages/NotFound'));

export const AppRouter: React.FC = () => {
  return (
    <PageLayout>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </PageLayout>
  );
};
