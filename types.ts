
export type AppState = 'welcome' | 'assessment' | 'loading' | 'results' | 'error';

export interface Question {
  id: string;
  text: string;
  dimension: string;
  options: { value: number; label: string }[];
}

export interface UserResponse {
  questionId: string;
  questionText: string;
  responseValue: number;
}

export interface CareerRecommendation {
  path_name: string;
  fit_percentage: number;
  reasoning: string;
  key_advantages: string[];
  growth_potential: string;
}

export interface WeeklyActivity {
  week_number: number;
  focus_area: string;
  key_activities: string[];
  deliverables: string[];
  estimated_hours: number;
}

export interface LearningPlan {
  duration_weeks: number;
  weekly_schedule: WeeklyActivity[];
}

export interface EntrepreneurialOption {
  business_idea: string;
  market_opportunity: string;
  startup_requirements: {
    initial_investment: string;
    time_to_revenue: string;
    key_skills_needed: string[];
  };
  first_steps: string[];
}

export interface RecommendedResource {
  title: string;
  type: 'course' | 'book' | 'tool' | 'community' | 'certification';
  description: string;
  url: string;
  cost: string;
  duration: string;
}

export interface AIResults {
  summary: string;
  career_recommendations: CareerRecommendation[];
  learning_plan: LearningPlan;
  entrepreneurial_options: EntrepreneurialOption[];
  recommended_resources: RecommendedResource[];
  disclaimer: string;
}
