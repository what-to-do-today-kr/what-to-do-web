export type MessageRole = 'bot' | 'user';

export type MoodType = 'bored' | 'anxious' | 'calm' | 'happy' | 'tired';

export type GoalType = 'achievement' | 'rest' | 'fun';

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

export interface UserInputs {
  energyLevel: number | null;
  timeEnvironment: string | null;
  currentMood: MoodType | null;
  activityGoal: GoalType[];
  constraints: string | null;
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
