import React from 'react';
import { NavBar } from '../Navigation/NavBar';
import { cn } from '../../utils/cn';

export interface PageLayoutProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  footer,
  className,
}) => {
  return (
    <div className={cn('min-h-screen bg-gray-50 dark:bg-gray-900', className)}>
      <NavBar />

      <main
        id="main-content"
        className="flex-1 min-h-screen pt-4 pb-8"
        role="main"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      </main>

      {footer && (
        <footer
          className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
          role="contentinfo"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
};
