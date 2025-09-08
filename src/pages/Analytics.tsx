import React from 'react';

const Analytics: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Page Views
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            1,234
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Unique Visitors
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            856
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Bounce Rate
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            32.5%
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Avg. Session
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            2m 45s
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">
                Home Page Visit
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">/</p>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              2 hours ago
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">
                Projects View
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                /projects
              </p>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              5 hours ago
            </span>
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-gray-900 dark:text-white font-medium">
                Blog Post Read
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                /blog/react-tdd-portfolio
              </p>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              1 day ago
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
