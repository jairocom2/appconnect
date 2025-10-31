
export enum Screen {
  LOGIN,
  CANDIDATE_DASHBOARD,
  COMPANY_DASHBOARD,
  MATCH_DETAIL,
  CHAT,
  INTELLIGENCE_DASHBOARD,
  MATCHES,
  PROFILE,
}

export interface Candidate {
  id: number;
  name: string;
  imageUrl: string;
  experience: string;
  profileSummary: string;
  vacProfile: { visual: number; auditory: number; kinesthetic: number };
  skills: {
    hard: number;
    soft: number;
    culture: number;
    seniority: number;
  };
}

export interface Job {
  id: number;
  title: string;
  company: string;
  companyLogoUrl: string;
  compatibility: number;
}

export interface ChatMessage {
  sender: 'user' | 'ai' | 'system';
  text: string;
}