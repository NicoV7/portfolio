import React from 'react';

const Blog: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Blog
      </h1>

      <div className="space-y-8">
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
            Building a Modern React Portfolio with TDD
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Learn how to set up a comprehensive React TypeScript project with
            test-driven development, Docker containerization, and modern tooling
            for professional development.
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>January 15, 2024</span>
            <span>5 min read</span>
          </div>
        </article>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              More Posts Coming Soon
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              I'm working on more content about development, technology, and
              best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
