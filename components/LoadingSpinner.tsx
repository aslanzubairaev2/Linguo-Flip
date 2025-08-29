
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div
      className="w-12 h-12 border-4 border-purple-400 border-solid border-t-transparent rounded-full animate-spin"
      role="status"
    >
        <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
