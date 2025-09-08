import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="mb-8">
        <h1 className="text-9xl font-bold text-gray-900 dark:text-white mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been
          moved, deleted, or you entered the wrong URL.
        </p>
      </div>

      <div className="space-x-4">
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors duration-200"
        >
          Go Home
        </Link>

        <button
          onClick={() => window.history.back()}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-md transition-colors duration-200"
        >
          Go Back
        </button>
      </div>

      <div className="mt-12 text-left bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          You might be looking for:
        </h3>

        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li>
            <Link
              to="/projects"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              → My Projects
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              → Blog Posts
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              → About Me
            </Link>
          </li>
          <li>
            <Link
              to="/resume"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              → My Resume
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NotFound;
