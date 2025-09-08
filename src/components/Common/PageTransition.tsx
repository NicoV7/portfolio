import React from 'react';

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`transition-opacity duration-300 ease-in-out ${className}`}
      style={{
        opacity: 1,
      }}
      data-testid="page-transition"
    >
      {children}
    </div>
  );
};

export const withPageTransition = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
) => {
  const PageTransitionWrapper: React.FC<P> = (props) => (
    <PageTransition>
      <WrappedComponent {...props} />
    </PageTransition>
  );

  PageTransitionWrapper.displayName = `withPageTransition(${WrappedComponent.displayName || WrappedComponent.name})`;

  return PageTransitionWrapper;
};
