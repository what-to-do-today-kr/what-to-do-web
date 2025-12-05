export type MessageRole = 'bot' | 'user';

export type MoodType = 'bored' | 'anxious' | 'calm' | 'happy' | 'tired';

export type GoalType = 'achievement' | 'rest' | 'fun' | 'social' | 'learning';

export type TimeType = '30min' | '1hour' | '2hours' | '3hours-plus';

export type EnvironmentType = 'home' | 'cafe' | 'office' | 'outdoor';

export type BudgetType = 'free' | 'under-10k' | 'under-30k' | 'over-30k';

export type CompanionType = 'alone' | 'friend' | 'family' | 'partner';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  options?: QuickReplyOption[];
  inputType?: 'text' | 'button' | 'multi-select';
}

export interface QuickReplyOption {
  id: string;
  label: string;
  value: string | number;
  color?: string;
  icon?: string;
}

export interface TimeEnvironmentInput {
  time: TimeType;
  environment: EnvironmentType;
}

export interface ConstraintsInput {
  budget: BudgetType;
  companion: CompanionType;
}

export interface UserInputs {
  energyLevel: number | null;
  timeEnvironment: TimeEnvironmentInput | null;
  currentMood: MoodType | null;
  activityGoal: GoalType | null;
  constraints: ConstraintsInput | null;
}

export interface ActivityRecommendation {
  id: number;
  name: string;
  reason: string;
  duration: string;
  icon: string;
}

export type ConversationStep = 
  | 'greeting'
  | 'energy'
  | 'time-environment'
  | 'mood'
  | 'goal'
  | 'constraints'
  | 'confirmation'
  | 'loading'
  | 'results';
