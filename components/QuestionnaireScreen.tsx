
import React, { useState, useMemo } from 'react';
import type { Question, UserResponse } from '../types';
import { Card } from './common/Card';
import { Button } from './common/Button';
import { ProgressBar } from './common/ProgressBar';
import { Icon } from './common/Icon';

interface QuestionnaireScreenProps {
  questions: Question[];
  onComplete: (responses: UserResponse[]) => void;
}

const QuestionnaireScreen: React.FC<QuestionnaireScreenProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  
  const handleResponse = (questionId: string, value: number) => {
    setResponses(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    const formattedResponses: UserResponse[] = questions.map(q => ({
      questionId: q.id,
      questionText: q.text,
      responseValue: responses[q.id] || 3, // Default to neutral if somehow unanswered
    }));
    onComplete(formattedResponses);
  };
  
  const isLastQuestion = currentIndex === questions.length - 1;
  const hasResponded = responses[currentQuestion.id] !== undefined;

  return (
    <Card>
      <div className="p-6 md:p-8">
        <ProgressBar progress={progress} />
        <div className="text-center mb-8">
            <p className="text-primary font-medium mb-2">Question {currentIndex + 1} of {questions.length}</p>
            <h2 className="text-2xl font-semibold">{currentQuestion.text}</h2>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4 my-8">
            <span className="text-sm text-text-secondary">{currentQuestion.options[0].label}</span>
            <div className="flex gap-2">
                {currentQuestion.options.map(option => (
                    <button
                        key={option.value}
                        onClick={() => handleResponse(currentQuestion.id, option.value)}
                        className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full text-lg font-bold transition-all duration-200 transform hover:scale-110 ${
                        responses[currentQuestion.id] === option.value
                            ? 'bg-primary text-background'
                            : 'bg-secondary hover:bg-border'
                        }`}
                    >
                        {option.value}
                    </button>
                ))}
            </div>
            <span className="text-sm text-text-secondary">{currentQuestion.options[4].label}</span>
        </div>

        <div className="flex justify-between items-center mt-10">
          <Button onClick={handleBack} disabled={currentIndex === 0} variant="secondary">
            <Icon name="arrowLeft" className="w-5 h-5 mr-2"/>
            Back
          </Button>

          {isLastQuestion ? (
            <Button onClick={handleSubmit} disabled={!hasResponded}>
              Get My Results
              <Icon name="sparkles" className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleNext} disabled={!hasResponded}>
              Next
              <Icon name="arrowRight" className="w-5 h-5 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default QuestionnaireScreen;
