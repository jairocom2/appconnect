
import { Candidate, Job } from './types';

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: 1,
    name: 'Ana Souza',
    // Professional woman in blazer
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&h=250&fit=crop',
    experience: '3 anos de experiência',
    profileSummary: 'Visual, comunicativa',
    vacProfile: { visual: 60, auditory: 30, kinesthetic: 10 },
    skills: { hard: 85, soft: 95, culture: 90, seniority: 70 },
  },
  {
    id: 2,
    name: 'Pedro Lima',
    // Professional man in collared shirt
    imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=250&h=250&fit=crop',
    experience: '2 anos',
    profileSummary: 'Auditivo, analítico',
    vacProfile: { visual: 20, auditory: 65, kinesthetic: 15 },
    skills: { hard: 90, soft: 70, culture: 75, seniority: 60 },
  },
   {
    id: 3,
    name: 'Julia Mendes',
    // Professional woman in office setting
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=250&h=250&fit=crop',
    experience: '5 anos',
    profileSummary: 'Cinestésica, proativa',
    vacProfile: { visual: 25, auditory: 25, kinesthetic: 50 },
    skills: { hard: 80, soft: 85, culture: 95, seniority: 85 },
  },
];

export const MOCK_JOBS: Job[] = [
  {
    id: 1,
    title: 'Designer Jr',
    company: 'PixelPerfect',
    // Using a logo service for a more realistic look
    companyLogoUrl: 'https://logo.clearbit.com/dribbble.com',
    compatibility: 91,
  },
  {
    id: 2,
    title: 'Analista de Marketing',
    company: 'GrowthLeap',
    companyLogoUrl: 'https://logo.clearbit.com/hubspot.com',
    compatibility: 87,
  },
  {
    id: 3,
    title: 'Vendas Internas',
    company: 'ConnectSell',
    companyLogoUrl: 'https://logo.clearbit.com/salesforce.com',
    compatibility: 74,
  },
];

export const MOCK_RADAR_DATA = (candidate: Candidate, job: Job) => [
    { subject: 'Hard Skills', A: candidate.skills.hard, fullMark: 100 },
    { subject: 'Soft Skills', A: candidate.skills.soft, fullMark: 100 },
    { subject: 'Cultura', A: candidate.skills.culture, fullMark: 100 },
    { subject: 'Senioridade', A: job.compatibility * 0.8, fullMark: 100 },
    { subject: 'VAC', A: candidate.vacProfile.visual, fullMark: 100 },
];