import React from 'react';

const Resume: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Resume
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Full Stack Developer
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Passionate about creating exceptional web experiences with modern
            technologies
          </p>
        </div>

        <section className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
            Experience
          </h3>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                Senior Frontend Developer
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Tech Company • 2022 - Present
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc list-inside space-y-1">
                <li>Built scalable React applications serving 10k+ users</li>
                <li>
                  Implemented comprehensive testing strategies with 95% coverage
                </li>
                <li>
                  Led migration to TypeScript improving code quality by 40%
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                Full Stack Developer
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Startup Inc • 2020 - 2022
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc list-inside space-y-1">
                <li>
                  Developed full-stack web applications using React and Node.js
                </li>
                <li>Designed and implemented RESTful APIs</li>
                <li>Set up CI/CD pipelines reducing deployment time by 60%</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
            Education
          </h3>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Bachelor of Science in Computer Science
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              University Name • 2016 - 2020
            </p>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
            Technical Skills
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Languages
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                TypeScript, JavaScript, Python, SQL
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Frontend
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                React, Next.js, Tailwind CSS, Vite
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Tools & DevOps
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Docker, GitHub Actions, PostgreSQL, Redis
              </p>
            </div>
          </div>
        </section>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors duration-200">
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resume;
