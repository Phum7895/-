
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ArticlePrompt } from './components/ArticlePrompt';
import { ArticleDisplay } from './components/ArticleDisplay';
import { generateArticle } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [article, setArticle] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setArticle('');

    try {
      const generatedText = await generateArticle(prompt);
      setArticle(generatedText);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate article. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 flex flex-col items-center">
        <Header />
        <main className="w-full max-w-4xl mt-8 flex flex-col gap-8">
          <ArticlePrompt
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
          <ArticleDisplay
            article={article}
            isLoading={isLoading}
            error={error}
            onRetry={handleGenerate}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
