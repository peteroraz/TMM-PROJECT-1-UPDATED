
import React from 'react';
import { Card } from './common/Card';
import { Button } from './common/Button';
import { Icon } from './common/Icon';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <Card>
      <div className="text-center p-6 md:p-8">
        <Icon name="logo" className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-text-primary mb-3">Welcome to the AI Career Pathfinder</h2>
        <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
          Uncover your ideal career in tech. Answer a short series of questions to receive a personalized analysis, your top 3 career matches, and a 90-day plan to get started.
        </p>
        <div className="my-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-secondary p-4 rounded-lg">
                <div className="flex items-center mb-2">
                    <Icon name="career" className="w-6 h-6 text-primary mr-3" />
                    <h3 className="font-semibold">Personalized Careers</h3>
                </div>
                <p className="text-sm text-text-secondary">Get 3 career paths tailored to your unique interests and strengths.</p>
            </div>
            <div className="bg-secondary p-4 rounded-lg">
                <div className="flex items-center mb-2">
                    <Icon name="plan" className="w-6 h-6 text-primary mr-3" />
                    <h3 className="font-semibold">Actionable Learning Plan</h3>
                </div>
                <p className="text-sm text-text-secondary">Receive a 90-day, week-by-week roadmap for your top career match.</p>
            </div>
            <div className="bg-secondary p-4 rounded-lg">
                <div className="flex items-center mb-2">
                    <Icon name="idea" className="w-6 h-6 text-primary mr-3" />
                    <h3 className="font-semibold">Entrepreneurial Ideas</h3>
                </div>
                <p className="text-sm text-text-secondary">Discover freelance or business ideas that leverage your new skills.</p>
            </div>
        </div>
        <Button onClick={onStart} size="lg">
          Start Assessment
          <Icon name="arrowRight" className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </Card>
  );
};

export default WelcomeScreen;
