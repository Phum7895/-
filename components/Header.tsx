
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full max-w-4xl mx-auto text-center py-4">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
            Life's Reflection
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
            Generate insightful articles on the human experience
        </p>
    </header>
  );
};
