export interface BudgetLineItem {
  description: string;
  category: string;
  estimatedHours: number;
  ratePerHour: number;
  totalCost: number;
}

export interface ProjectBudget {
  currency: string;
  items: BudgetLineItem[];
  totalProjectCost: number;
}

export interface Milestone {
  title: string;
  description: string;
  estimatedDate: string;
  deliverables: string[];
}

export interface UserStory {
  title: string;
  role: string;
  feature: string;
  benefit: string;
  acceptanceCriteria: string[];
  priority: 'High' | 'Medium' | 'Low';
}

export interface ProjectAnalysisResult {
  projectName: string;
  summary: string;
  budget: ProjectBudget;
  milestones: Milestone[];
  userStories: UserStory[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}