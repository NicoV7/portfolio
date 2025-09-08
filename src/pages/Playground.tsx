import React from 'react';

const Playground: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Code Playground
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Live Code Editor
            </h2>
          </div>
          <div className="p-4">
            <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm">
              <div className="mb-2 text-gray-500">
                // Interactive code playground
              </div>
              <div>const playground = () =&gt; &#123;</div>
              <div className="ml-4">return &quot;Coming Soon!&quot;;</div>
              <div>&#125;;</div>
              <div className="mt-2">console.log(playground());</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Output
            </h2>
          </div>
          <div className="p-4">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
              <div className="text-gray-600 dark:text-gray-300">
                Coming Soon!
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Interactive Examples
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              React Components
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Interactive component examples and live editing
            </p>
          </div>

          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              TypeScript
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Type-safe code examples with real-time validation
            </p>
          </div>

          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              CSS & Animation
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Live CSS editing and animation playground
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;
