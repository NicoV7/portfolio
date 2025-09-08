import React from 'react';
import { useParams } from 'react-router-dom';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="max-w-4xl mx-auto">
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Blog Post:{' '}
          {slug
            ?.replace(/-/g, ' ')
            .replace(
              /\w\S*/g,
              (txt) =>
                txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase(),
            )}
        </h1>

        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-8">
          <span>January 15, 2024</span>
          <span>•</span>
          <span>5 min read</span>
          <span>•</span>
          <span>Development</span>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            This is a placeholder blog post for <strong>{slug}</strong>. In a
            real application, this content would be fetched from a CMS or
            markdown files.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Content Structure
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-4">
            This blog post would typically contain:
          </p>

          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-6">
            <li>Introduction to the topic</li>
            <li>Main content with code examples</li>
            <li>Best practices and tips</li>
            <li>Conclusion and next steps</li>
          </ul>

          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Example Code Block
            </h3>
            <pre className="text-sm text-gray-800 dark:text-gray-200">
              {`// Example TypeScript React component
interface Props {
  title: string;
  content: string;
}

const BlogPost: React.FC<Props> = ({ title, content }) => {
  return (
    <article>
      <h1>{title}</h1>
      <p>{content}</p>
    </article>
  );
};`}
            </pre>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
