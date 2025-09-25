
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Analyzing your responses...",
  "Consulting with our digital career counselors...",
  "Identifying your unique strengths...",
  "Crafting your personalized learning plan...",
  "Finalizing your career recommendations...",
  "Just a moment more...",
];

const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-surface rounded-lg shadow-xl h-96">
      <div className="loader mb-6"></div>
      <h2 className="text-2xl font-bold text-text-primary mb-2">Generating Your Report</h2>
      <p className="text-text-secondary transition-opacity duration-500">{loadingMessages[messageIndex]}</p>
    </div>
  );
};

export default LoadingScreen;
