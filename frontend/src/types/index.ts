// Timmy Dashboard - TypeScript Types

export type IntentType = 'ml' | 'fitness' | 'news' | 'coding' | 'ai' | 'docs';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  intent?: IntentType;
  followupButtons?: string[];
  codeBlocks?: CodeBlock[];
}

export interface CodeBlock {
  language: string;
  code: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface KaggleCompetition {
  id: string;
  name: string;
  currentRank: number;
  totalParticipants: number;
  score: number;
  maxScore: number;
  status: 'active' | 'completed' | 'upcoming';
  lastSubmission: Date;
}

export interface WorkoutSession {
  id: string;
  date: Date;
  exercises: Exercise[];
  duration: number;
  muscleGroups: string[];
}

export interface Exercise {
  name: string;
  sets: ExerciseSet[];
  muscleGroup: string;
}

export interface ExerciseSet {
  weight: number;
  reps: number;
  isPR?: boolean;
}

export interface ExerciseProgress {
  exerciseName: string;
  data: { date: string; weight: number; isPR?: boolean }[];
}

export interface NutritionData {
  protein: { current: number; target: number };
  carbs: { current: number; target: number };
  fat: { current: number; target: number };
  calories: { current: number; target: number };
}

export interface ProfileFact {
  id: string;
  category: 'sports' | 'fitness' | 'preference' | 'person' | 'work' | 'hobby';
  text: string;
  confidence: number;
  extractedAt: Date;
  isNew?: boolean;
}

export interface MemoryHit {
  id: string;
  snippet: string;
  similarity: number;
  source: string;
}

export interface ModelInfo {
  name: string;
  version: string;
  isFineTuned: boolean;
  feedbackSignals: number;
  lastTrained: Date;
  evalAccuracy: number;
  trainingThreshold: number;
}

export interface PipelineNode {
  id: string;
  name: string;
  icon: string;
  status: 'idle' | 'active' | 'completed' | 'error';
}

export interface Provider {
  name: string;
  isActive: boolean;
}

export interface FeedbackStats {
  positive: number;
  negative: number;
  rerouted: number;
  history: { date: string; positive: number; negative: number }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  summary: string;
  category: 'tech' | 'ai' | 'finance' | 'sports' | 'general';
  publishedAt: Date;
  url: string;
  isRead: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'txt' | 'md' | 'code';
  status: 'processing' | 'ready' | 'error';
  processedAt?: Date;
  summary?: string;
  pages?: number;
  size: string;
}

export type PanelType = 'chat' | 'memory' | 'kaggle' | 'fitness' | 'news' | 'docs' | 'model';

export interface AppState {
  activePanel: PanelType;
  sidebarExpanded: boolean;
  rightPanelVisible: boolean;
  chatHistory: ChatConversation[];
  currentConversationId: string | null;
}
