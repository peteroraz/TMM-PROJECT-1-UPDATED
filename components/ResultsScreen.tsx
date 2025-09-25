
import React, { useState } from 'react';
import type { AIResults, CareerRecommendation } from '../types';
import { Card } from './common/Card';
import { Button } from './common/Button';
import { Icon } from './common/Icon';

interface ResultsScreenProps {
  results: AIResults;
  onRestart: () => void;
}

type Tab = 'plan' | 'ideas' | 'resources';

const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, onRestart }) => {
  const [activeTab, setActiveTab] = useState<Tab>('plan');

  const topCareer = results.career_recommendations[0];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'plan':
        return (
          <div>
            <h3 className="text-xl font-bold mb-4">Your 90-Day Learning Plan for <span className="text-primary">{topCareer.path_name}</span></h3>
            <div className="space-y-4">
              {results.learning_plan.weekly_schedule.map(week => (
                <div key={week.week_number} className="p-4 bg-secondary rounded-lg">
                  <p className="font-bold text-primary">Week {week.week_number}: {week.focus_area}</p>
                  <ul className="list-disc list-inside mt-2 text-sm text-text-secondary pl-2 space-y-1">
                    {week.key_activities.map((activity, i) => <li key={i}>{activity}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case 'ideas':
        return (
          <div>
            <h3 className="text-xl font-bold mb-4">Entrepreneurial & Freelance Ideas</h3>
            <div className="space-y-4">
              {results.entrepreneurial_options.map((option, i) => (
                <div key={i} className="p-4 bg-secondary rounded-lg">
                  <p className="font-bold text-primary">{option.business_idea}</p>
                  <p className="text-sm mt-1 text-text-secondary">{option.market_opportunity}</p>
                  <p className="text-sm mt-2 font-semibold">First Steps:</p>
                  <ul className="list-disc list-inside mt-1 text-sm text-text-secondary pl-2 space-y-1">
                    {option.first_steps.map((step, j) => <li key={j}>{step}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case 'resources':
        return (
          <div>
            <h3 className="text-xl font-bold mb-4">Recommended Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.recommended_resources.map((res, i) => (
                <a href={res.url} target="_blank" rel="noopener noreferrer" key={i} className="p-4 bg-secondary rounded-lg hover:bg-border transition-colors block">
                  <p className="font-bold text-primary flex items-center">
                    {res.title} <Icon name="externalLink" className="w-4 h-4 ml-2" />
                  </p>
                  <p className="text-xs capitalize my-1 px-2 py-0.5 inline-block bg-background rounded-full">{res.type}</p>
                  <p className="text-sm mt-1 text-text-secondary">{res.description}</p>
                </a>
              ))}
            </div>
          </div>
        );
    }
  };

  const CareerCard: React.FC<{ career: CareerRecommendation, rank: number }> = ({ career, rank }) => (
    <div className="bg-secondary p-6 rounded-lg h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-primary font-semibold">Recommendation #{rank}</p>
          <h3 className="text-xl font-bold">{career.path_name}</h3>
        </div>
        <div className="text-2xl font-bold text-primary bg-surface rounded-full flex items-center justify-center w-14 h-14 border-2 border-primary">
          {career.fit_percentage}%
        </div>
      </div>
      <p className="text-sm text-text-secondary mt-4 flex-grow">{career.reasoning}</p>
      <div className="mt-4">
        <p className="text-sm font-semibold mb-2">Key Advantages:</p>
        <div className="flex flex-wrap gap-2">
            {career.key_advantages.map((adv, i) => (
                <span key={i} className="text-xs bg-background text-primary px-2 py-1 rounded-full">{adv}</span>
            ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <Card>
        <div className="p-6 md:p-8">
          <h2 className="text-3xl font-bold text-center mb-2">Your Personalized Career Report</h2>
          <p className="text-center text-text-secondary mb-8">{results.summary}</p>

          <div className="grid md:grid-cols-3 gap-6">
            {results.career_recommendations.map((career, i) => (
              <CareerCard key={i} career={career} rank={i + 1} />
            ))}
          </div>
        </div>
      </Card>
      
      <Card>
        <div className="p-6 md:p-8">
          <div className="border-b border-border mb-6 flex space-x-4">
            <button onClick={() => setActiveTab('plan')} className={`pb-2 font-semibold ${activeTab === 'plan' ? 'text-primary border-b-2 border-primary' : 'text-text-secondary'}`}>Learning Plan</button>
            <button onClick={() => setActiveTab('ideas')} className={`pb-2 font-semibold ${activeTab === 'ideas' ? 'text-primary border-b-2 border-primary' : 'text-text-secondary'}`}>Business Ideas</button>
            <button onClick={() => setActiveTab('resources')} className={`pb-2 font-semibold ${activeTab === 'resources' ? 'text-primary border-b-2 border-primary' : 'text-text-secondary'}`}>Resources</button>
          </div>
          {renderTabContent()}
        </div>
      </Card>

      <div className="text-center">
        <Button onClick={onRestart} size="lg" variant="secondary">
          <Icon name="refresh" className="w-5 h-5 mr-2" />
          Take the Assessment Again
        </Button>
      </div>
    </div>
  );
};

export default ResultsScreen;
