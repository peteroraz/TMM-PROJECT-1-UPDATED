
import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionnaireScreen from './components/QuestionnaireScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultsScreen from './components/ResultsScreen';
import { getCareerRecommendations } from './services/geminiService';
import { QUESTIONS } from './constants';
import type { UserResponse, AIResults, AppState } from './types';
import { Icon } from './components/common/Icon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [userResponses, setUserResponses] = useState<UserResponse[]>([]);
  const [aiResults, setAiResults] = useState<AIResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartAssessment = useCallback(() => {
    setAppState('assessment');
    setUserResponses([]);
    setAiResults(null);
    setError(null);
  }, []);

  const handleAssessmentComplete = useCallback(async (responses: UserResponse[]) => {
    setUserResponses(responses);
    setAppState('loading');
    try {
      const results = await getCareerRecommendations(responses);
      setAiResults(results);
      setAppState('results');
    } catch (err) {
      console.error("Error getting recommendations:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
      setAppState('error');
    }
  }, []);

  const handleRestart = useCallback(() => {
    setAppState('welcome');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStartAssessment} />;
      case 'assessment':
        return <QuestionnaireScreen questions={QUESTIONS} onComplete={handleAssessmentComplete} />;
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        return aiResults ? <ResultsScreen results={aiResults} onRestart={handleRestart} /> : <LoadingScreen />;
      case 'error':
        return (
          <div className="flex flex-col items-center justify-center text-center h-full p-8 bg-surface rounded-lg shadow-xl">
            <Icon name="error" className="w-16 h-16 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-red-400 mb-2">Something Went Wrong</h2>
            <p className="text-text-secondary mb-6">{error}</p>
            <button
              onClick={handleRestart}
              className="px-6 py-2 bg-primary text-background font-semibold rounded-md hover:bg-primary-hover transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return <WelcomeScreen onStart={handleStartAssessment} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <header className="w-full p-4 flex items-center justify-center border-b border-border shadow-md">
        <Icon name="logo" className="w-8 h-8 text-primary mr-3" />
        <h1 className="text-2xl font-bold tracking-tight">AI Career Pathfinder</h1>
      </header>
      <main className="flex-grow container mx-auto p-4 md:p-8 flex justify-center items-center">
        <div className="w-full max-w-4xl">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center p-4 text-sm text-text-secondary border-t border-border">
        <p>&copy; {new Date().getFullYear()} AI Career Pathfinder. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
