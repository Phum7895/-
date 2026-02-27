
import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ArticleDisplayProps {
  article: string;
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
}

// Define the component outside of the parent to prevent re-renders
const FormattedArticle: React.FC<{ content: string }> = ({ content }) => {
  const formatText = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => {
        line = line.trim();
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold mt-6 mb-2 text-gray-800 dark:text-gray-200">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-gray-100 border-b pb-2 border-gray-200 dark:border-gray-700">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('# ')) {
            return <h1 key={index} className="text-3xl font-bold mt-4 mb-6 text-gray-900 dark:text-gray-100">{line.replace('# ', '')}</h1>;
        }
        if (line === '') {
          return null; // Don't render empty paragraphs
        }
        // Handle bold text with **text**
        const parts = line.split(/(\*\*.*?\*\*)/g).map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-semibold text-gray-900 dark:text-white">{part.slice(2, -2)}</strong>;
          }
          return part;
        });
        return <p key={index} className="mb-4 text-lg leading-relaxed">{parts}</p>;
      })
      .filter(Boolean); // Remove null entries
  };
  return <>{formatText(content)}</>;
};


export const ArticleDisplay: React.FC<ArticleDisplayProps> = ({ article, isLoading, error, onRetry }) => {
  return (
    <div className="w-full bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[300px] flex flex-col justify-center">
      {isLoading && <LoadingSpinner />}
      {error && (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800/30">
          <div className="bg-red-100 dark:bg-red-900/50 p-3 rounded-full mb-4">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-xl font-bold text-red-800 dark:text-red-300 mb-2">Generation Failed</h3>
          <p className="text-red-600 dark:text-red-400 mb-6 max-w-md">{error}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          )}
        </div>
      )}
      {!isLoading && !error && !article && (
        <div className="text-center text-gray-500 dark:text-gray-400">
          <h3 className="text-xl font-semibold">Your article will appear here</h3>
          <p>Enter a topic above and click "Generate Article" to begin.</p>
        </div>
      )}
      {article && (
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <FormattedArticle content={article} />
        </div>
      )}
    </div>
  );
};
