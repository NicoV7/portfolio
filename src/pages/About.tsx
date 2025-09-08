import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        About Me
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Hello, I'm a Developer
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              I'm passionate about creating exceptional web experiences using
              modern technologies. With expertise in React, TypeScript, and
              full-stack development, I build scalable applications that solve
              real-world problems.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Frontend
                </h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>React & TypeScript</li>
                  <li>Next.js & Vite</li>
                  <li>Tailwind CSS</li>
                  <li>Testing (Vitest, Playwright)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Tools & DevOps
                </h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Docker & Containerization</li>
                  <li>CI/CD with GitHub Actions</li>
                  <li>PostgreSQL & Redis</li>
                  <li>Cloud Deployment</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Facts
              </h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <li>📍 Location: Remote/Global</li>
                <li>💼 Available for Projects</li>
                <li>🎯 Focus: Modern Web Development</li>
                <li>📚 Always Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
