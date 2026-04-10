// Mock Data with localStorage persistence
import type {
  ChatConversation,
  KaggleCompetition,
  WorkoutSession,
  ExerciseProgress,
  NutritionData,
  ProfileFact,
  ModelInfo,
  FeedbackStats,
  NewsArticle,
  Document,
  AppState,
  PipelineNode,
  Provider,
} from '../types';

const STORAGE_KEY = 'timmy_dashboard_state';

// Initial mock data
const initialChatHistory: ChatConversation[] = [
  {
    id: 'conv-1',
    title: 'Kaggle Feature Engineering',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: 'What feature engineering techniques should I try for my tabular competition?',
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 'msg-2',
        role: 'assistant',
        content: "Based on your competition's dataset characteristics, I'd recommend:\n\n1. **Target encoding** for high-cardinality categoricals\n2. **Interaction features** between your top correlated numeric columns\n3. **Time-based aggregations** since you have temporal data\n\nWant me to generate code for any of these?",
        timestamp: new Date(Date.now() - 3500000),
        intent: 'ml',
        followupButtons: ['Generate target encoding', 'Show interaction code', 'Time aggregations'],
      },
      {
        id: 'msg-3',
        role: 'user',
        content: 'Show me the target encoding implementation',
        timestamp: new Date(Date.now() - 3400000),
      },
      {
        id: 'msg-4',
        role: 'assistant',
        content: "Here's a robust target encoding implementation with smoothing to prevent overfitting:",
        timestamp: new Date(Date.now() - 3300000),
        intent: 'ml',
        codeBlocks: [
          {
            language: 'python',
            code: `from sklearn.base import BaseEstimator, TransformerMixin
import numpy as np

class TargetEncoder(BaseEstimator, TransformerMixin):
    def __init__(self, smoothing=10):
        self.smoothing = smoothing
        self.global_mean = None
        self.encoding_map = {}
    
    def fit(self, X, y):
        self.global_mean = y.mean()
        for col in X.columns:
            agg = y.groupby(X[col]).agg(['mean', 'count'])
            smooth = (agg['count'] * agg['mean'] + 
                     self.smoothing * self.global_mean) / \\
                     (agg['count'] + self.smoothing)
            self.encoding_map[col] = smooth.to_dict()
        return self
    
    def transform(self, X):
        X_encoded = X.copy()
        for col in X.columns:
            X_encoded[col] = X[col].map(
                self.encoding_map[col]
            ).fillna(self.global_mean)
        return X_encoded`,
          },
        ],
      },
    ],
    createdAt: new Date(Date.now() - 3600000),
    updatedAt: new Date(Date.now() - 3300000),
  },
  {
    id: 'conv-2',
    title: 'Workout Logging',
    messages: [
      {
        id: 'msg-5',
        role: 'user',
        content: 'Log my workout: Bench press 225lbs 5x5, Incline DB press 70lbs 4x10, Cable flyes 3x12',
        timestamp: new Date(Date.now() - 86400000),
      },
      {
        id: 'msg-6',
        role: 'assistant',
        content: "Logged your chest session! Great work on the bench press - that's a new PR at 225lbs for 5x5! You've been consistently improving on this lift.\n\n**Session Summary:**\n- Total volume: 8,625 lbs\n- Duration estimate: 45 mins\n- Muscle focus: Chest, Front Delts, Triceps",
        timestamp: new Date(Date.now() - 86300000),
        intent: 'fitness',
        followupButtons: ['Show progress chart', 'Compare to last week', 'Suggest next workout'],
      },
    ],
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86300000),
  },
  {
    id: 'conv-3',
    title: 'AI News Brief',
    messages: [
      {
        id: 'msg-7',
        role: 'user',
        content: "What's the latest in AI research this week?",
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 'msg-8',
        role: 'assistant',
        content: "Here's your AI research digest:\n\n**1. DeepMind's Gemini Update**\nNew multimodal reasoning capabilities with 40% improvement on complex task benchmarks.\n\n**2. Open Source Milestone**\nMistral released a new 22B parameter model that matches GPT-4 on coding tasks.\n\n**3. Robotics Breakthrough**\nFigure AI demonstrated real-time language-guided manipulation in unstructured environments.\n\nWant me to dive deeper into any of these?",
        timestamp: new Date(Date.now() - 172700000),
        intent: 'news',
        followupButtons: ['More on Gemini', 'Mistral details', 'Figure AI demo'],
      },
    ],
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 172700000),
  },
];

export const initialKaggleCompetitions: KaggleCompetition[] = [
  {
    id: 'kaggle-1',
    name: 'Predict Future Sales',
    currentRank: 127,
    totalParticipants: 3420,
    score: 0.892,
    maxScore: 1.0,
    status: 'active',
    lastSubmission: new Date(Date.now() - 43200000),
  },
  {
    id: 'kaggle-2',
    name: 'Tabular Playground S4E8',
    currentRank: 45,
    totalParticipants: 1890,
    score: 0.967,
    maxScore: 1.0,
    status: 'active',
    lastSubmission: new Date(Date.now() - 86400000),
  },
  {
    id: 'kaggle-3',
    name: 'Home Credit Default Risk',
    currentRank: 312,
    totalParticipants: 7198,
    score: 0.784,
    maxScore: 1.0,
    status: 'completed',
    lastSubmission: new Date(Date.now() - 604800000),
  },
];

export const initialWorkoutHistory: WorkoutSession[] = [
  {
    id: 'workout-1',
    date: new Date(),
    exercises: [
      { name: 'Bench Press', sets: [{ weight: 225, reps: 5, isPR: true }, { weight: 225, reps: 5 }, { weight: 225, reps: 5 }, { weight: 225, reps: 5 }, { weight: 225, reps: 5 }], muscleGroup: 'chest' },
      { name: 'Incline DB Press', sets: [{ weight: 70, reps: 10 }, { weight: 70, reps: 10 }, { weight: 70, reps: 10 }, { weight: 70, reps: 8 }], muscleGroup: 'chest' },
    ],
    duration: 55,
    muscleGroups: ['chest', 'triceps', 'shoulders'],
  },
  {
    id: 'workout-2',
    date: new Date(Date.now() - 86400000),
    exercises: [
      { name: 'Squat', sets: [{ weight: 315, reps: 5 }, { weight: 315, reps: 5 }, { weight: 315, reps: 5 }], muscleGroup: 'legs' },
      { name: 'Romanian Deadlift', sets: [{ weight: 225, reps: 8 }, { weight: 225, reps: 8 }, { weight: 225, reps: 8 }], muscleGroup: 'legs' },
    ],
    duration: 60,
    muscleGroups: ['legs', 'glutes', 'back'],
  },
  {
    id: 'workout-3',
    date: new Date(Date.now() - 172800000),
    exercises: [
      { name: 'Pull-ups', sets: [{ weight: 0, reps: 12 }, { weight: 0, reps: 10 }, { weight: 0, reps: 8 }], muscleGroup: 'back' },
      { name: 'Barbell Row', sets: [{ weight: 185, reps: 8 }, { weight: 185, reps: 8 }, { weight: 185, reps: 8 }], muscleGroup: 'back' },
    ],
    duration: 50,
    muscleGroups: ['back', 'biceps'],
  },
];

export const initialExerciseProgress: ExerciseProgress[] = [
  {
    exerciseName: 'Bench Press',
    data: [
      { date: '2024-01-01', weight: 185 },
      { date: '2024-01-15', weight: 195 },
      { date: '2024-02-01', weight: 205 },
      { date: '2024-02-15', weight: 215, isPR: true },
      { date: '2024-03-01', weight: 215 },
      { date: '2024-03-15', weight: 225, isPR: true },
    ],
  },
  {
    exerciseName: 'Squat',
    data: [
      { date: '2024-01-01', weight: 275 },
      { date: '2024-01-15', weight: 285 },
      { date: '2024-02-01', weight: 295 },
      { date: '2024-02-15', weight: 305, isPR: true },
      { date: '2024-03-01', weight: 315, isPR: true },
      { date: '2024-03-15', weight: 315 },
    ],
  },
];

export const initialNutrition: NutritionData = {
  protein: { current: 156, target: 180 },
  carbs: { current: 220, target: 280 },
  fat: { current: 65, target: 80 },
  calories: { current: 2100, target: 2500 },
};

export const initialProfileFacts: ProfileFact[] = [
  { id: 'fact-1', category: 'fitness', text: 'Trains 5x per week, focuses on strength', confidence: 0.95, extractedAt: new Date(Date.now() - 604800000) },
  { id: 'fact-2', category: 'work', text: 'Data scientist working on ML projects', confidence: 0.92, extractedAt: new Date(Date.now() - 518400000) },
  { id: 'fact-3', category: 'hobby', text: 'Active Kaggle competitor, Expert tier', confidence: 0.98, extractedAt: new Date(Date.now() - 432000000) },
  { id: 'fact-4', category: 'preference', text: 'Prefers Python over R for data work', confidence: 0.88, extractedAt: new Date(Date.now() - 345600000) },
  { id: 'fact-5', category: 'sports', text: 'Follows NBA, Lakers fan', confidence: 0.85, extractedAt: new Date(Date.now() - 259200000) },
  { id: 'fact-6', category: 'fitness', text: 'Current bench PR: 225 lbs', confidence: 0.99, extractedAt: new Date(Date.now() - 86400000), isNew: true },
  { id: 'fact-7', category: 'preference', text: 'Uses XGBoost as go-to ML model', confidence: 0.91, extractedAt: new Date(Date.now() - 172800000) },
  { id: 'fact-8', category: 'person', text: 'Based in San Francisco', confidence: 0.87, extractedAt: new Date(Date.now() - 691200000) },
  { id: 'fact-9', category: 'work', text: 'Interested in LLM fine-tuning', confidence: 0.89, extractedAt: new Date(Date.now() - 100000), isNew: true },
  { id: 'fact-10', category: 'hobby', text: 'Reads AI research papers weekly', confidence: 0.93, extractedAt: new Date(Date.now() - 400000000) },
];

export const initialModelInfo: ModelInfo = {
  name: 'timmy-gemma',
  version: 'v2.1',
  isFineTuned: true,
  feedbackSignals: 347,
  lastTrained: new Date(Date.now() - 259200000),
  evalAccuracy: 0.78,
  trainingThreshold: 200,
};

export const initialPipelineNodes: PipelineNode[] = [
  { id: 'memory', name: 'Memory', icon: 'bx-data', status: 'completed' },
  { id: 'classifier', name: 'Classifier', icon: 'bx-category', status: 'completed' },
  { id: 'enricher', name: 'Enricher', icon: 'bx-plus-circle', status: 'active' },
  { id: 'router', name: 'Router', icon: 'bx-git-branch', status: 'idle' },
  { id: 'executor', name: 'Executor', icon: 'bx-play', status: 'idle' },
];

export const initialProviders: Provider[] = [
  { name: 'Ollama', isActive: true },
  { name: 'Gemini', isActive: false },
  { name: 'Bedrock', isActive: false },
];

export const initialFeedbackStats: FeedbackStats = {
  positive: 289,
  negative: 34,
  rerouted: 24,
  history: [
    { date: '2024-03-10', positive: 12, negative: 2 },
    { date: '2024-03-11', positive: 15, negative: 1 },
    { date: '2024-03-12', positive: 18, negative: 3 },
    { date: '2024-03-13', positive: 14, negative: 2 },
    { date: '2024-03-14', positive: 20, negative: 1 },
    { date: '2024-03-15', positive: 16, negative: 2 },
    { date: '2024-03-16', positive: 22, negative: 0 },
  ],
};

export const initialNewsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'OpenAI Announces GPT-5 with Reasoning Capabilities',
    source: 'TechCrunch',
    summary: 'The latest iteration promises unprecedented performance in multi-step reasoning tasks and code generation.',
    category: 'ai',
    publishedAt: new Date(Date.now() - 3600000),
    url: '#',
    isRead: false,
  },
  {
    id: 'news-2',
    title: 'NVIDIA Blackwell Architecture Shipping in Q2',
    source: 'Ars Technica',
    summary: 'Next-gen GPUs promise 4x performance improvement for AI training workloads.',
    category: 'tech',
    publishedAt: new Date(Date.now() - 7200000),
    url: '#',
    isRead: true,
  },
  {
    id: 'news-3',
    title: 'Kaggle Launches New Competition Platform Features',
    source: 'Kaggle Blog',
    summary: 'Real-time leaderboards and collaborative notebooks enhance the competition experience.',
    category: 'ai',
    publishedAt: new Date(Date.now() - 14400000),
    url: '#',
    isRead: false,
  },
  {
    id: 'news-4',
    title: 'Lakers Secure Playoff Spot with 5-Game Win Streak',
    source: 'ESPN',
    summary: 'Strong defensive performance leads to dominant victories as postseason approaches.',
    category: 'sports',
    publishedAt: new Date(Date.now() - 21600000),
    url: '#',
    isRead: false,
  },
];

export const initialDocuments: Document[] = [
  { id: 'doc-1', name: 'ML_Pipeline_Architecture.pdf', type: 'pdf', status: 'ready', processedAt: new Date(Date.now() - 86400000), summary: 'Architecture documentation for the production ML pipeline', pages: 24, size: '2.4 MB' },
  { id: 'doc-2', name: 'competition_notes.md', type: 'md', status: 'ready', processedAt: new Date(Date.now() - 172800000), summary: 'Personal notes and strategies for active Kaggle competitions', pages: 1, size: '48 KB' },
  { id: 'doc-3', name: 'research_paper_transformers.pdf', type: 'pdf', status: 'processing', size: '1.8 MB' },
  { id: 'doc-4', name: 'training_data_analysis.py', type: 'code', status: 'ready', processedAt: new Date(Date.now() - 43200000), summary: 'Python script for analyzing training data distributions', size: '12 KB' },
];

const initialAppState: AppState = {
  activePanel: 'chat',
  sidebarExpanded: true,
  rightPanelVisible: true,
  chatHistory: initialChatHistory,
  currentConversationId: 'conv-1',
};

// Storage utilities
export function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Restore Date objects
      if (parsed.chatHistory) {
        parsed.chatHistory = parsed.chatHistory.map((conv: ChatConversation) => ({
          ...conv,
          createdAt: new Date(conv.createdAt),
          updatedAt: new Date(conv.updatedAt),
          messages: conv.messages.map(msg => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          })),
        }));
      }
      return parsed;
    }
  } catch (e) {
    console.warn('Failed to load state from localStorage:', e);
  }
  // Seed initial data on first load
  saveState(initialAppState);
  return initialAppState;
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state to localStorage:', e);
  }
}

// Helper to generate unique IDs
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
