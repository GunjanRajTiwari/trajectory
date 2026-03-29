import { create } from 'zustand';

interface Pivot {
  targetRole: string;
  matchPercentage: number;
  missingSkills: string[];
}

interface AnalysisResult {
  riskScore: number;
  riskReason: string;
  adjacentPivots: Pivot[];
}

interface UserProfile {
  name: string;
  currentRole: string;
  skills: string[];
  experience: string;
}

interface Lesson {
  title: string;
  emoji: string;
  conceptSummary: string;
  quickQuiz: {
    question: string;
    options: string[];
    correctAnswer: string;
  };
}

interface TrajectoryStore {
  userProfile: UserProfile | null;
  analysisResult: AnalysisResult | null;
  selectedPivot: Pivot | null;
  lessons: Lesson[];
  currentDay: number;
  isLoading: boolean;
  setUserProfile: (profile: UserProfile) => void;
  setAnalysisResult: (result: AnalysisResult) => void;
  setSelectedPivot: (pivot: Pivot) => void;
  setLessons: (lessons: Lesson[]) => void;
  setCurrentDay: (day: number) => void;
  setLoading: (loading: boolean) => void;
}

export const useStore = create<TrajectoryStore>((set) => ({
  userProfile: null,
  analysisResult: null,
  selectedPivot: null,
  lessons: [],
  currentDay: 0,
  isLoading: false,
  setUserProfile: (profile) => set({ userProfile: profile }),
  setAnalysisResult: (result) => set({ analysisResult: result }),
  setSelectedPivot: (pivot) => set({ selectedPivot: pivot }),
  setLessons: (lessons) => set({ lessons }),
  setCurrentDay: (day) => set({ currentDay: day }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
