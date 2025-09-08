import React from 'react';

const Projects: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Portfolio Website
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              A modern React TypeScript portfolio with comprehensive TDD setup
              and Docker containerization.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">
                React
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">
                TypeScript
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">
                Docker
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              More Projects Coming Soon
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              I'm working on some exciting projects that will be showcased here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
