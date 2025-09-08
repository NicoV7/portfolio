import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
        Welcome to My Portfolio
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        I'm a passionate developer creating amazing experiences with modern web
        technologies.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Explore my latest work and side projects.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            Blog
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Read my thoughts on development and technology.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Learn more about my background and experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
