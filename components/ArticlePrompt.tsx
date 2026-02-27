
import React from 'react';

interface ArticlePromptProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: (overridePrompt?: string) => void;
  isLoading: boolean;
}

export const ArticlePrompt: React.FC<ArticlePromptProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSubmit();
    }
  };

  return (
    <div className="w-full bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <form onSubmit={handleSubmit}>
        <label htmlFor="article-prompt" className="block text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">
          What topic should the article reflect on?
        </label>
        <textarea
          id="article-prompt"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., The beauty of imperfection, letting go of the past, finding courage in vulnerability..."
          className="w-full p-4 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 focus:ring-0 transition-colors duration-200 resize-none"
          disabled={isLoading}
        />
        <div className="mt-4 flex justify-end gap-4">
          <button
            id="surprise-me-btn"
            type="button"
            disabled={isLoading}
            onClick={() => {
              const topics = [
                "The beauty of imperfection",
                "Letting go of the past",
                "Finding courage in vulnerability",
                "The power of small habits",
                "Embracing uncertainty",
                "The art of active listening",
                "Finding joy in ordinary moments"
              ];
              const randomTopic = topics[Math.floor(Math.random() * topics.length)];
              setPrompt(randomTopic);
              onSubmit(randomTopic);
            }}
            className="px-6 py-3 bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200 font-semibold rounded-lg shadow-sm hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Surprise Me
          </button>
          <button
            id="generate-article-btn"
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:dark:bg-gray-600 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
                'Generate Article'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
