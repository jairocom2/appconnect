import React from 'react';
import { Screen, Candidate, Job } from '../types';
import { MOCK_CANDIDATES, MOCK_JOBS } from '../constants';

interface CompanyDashboardProps {
  setScreen: (screen: Screen) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  setSelectedJob: (job: Job) => void;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ setScreen, setSelectedCandidate, setSelectedJob }) => {
  
  const getJobForCandidate = (candidate: Candidate) => {
    return MOCK_JOBS.find(j => j.id === (candidate.id % MOCK_JOBS.length) + 1) || MOCK_JOBS[0];
  };

  const handleCandidateClick = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setSelectedJob(getJobForCandidate(candidate));
    setScreen(Screen.MATCH_DETAIL);
  };

  return (
    <div className="w-full h-full text-white p-4 pt-36 pb-24 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
            {MOCK_CANDIDATES.map((candidate) => (
                <div 
                    key={candidate.id} 
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                    onClick={() => handleCandidateClick(candidate)}
                >
                    <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-3 text-white">
                        <p className="font-bold">{candidate.name}</p>
                        <div className="flex items-center gap-1 mt-1 text-yellow-300">
                             <svg className="w-4 h-4" fill="currentColor"><use href="#icon-favorite-star"></use></svg>
                             <span className="font-bold text-sm">{getJobForCandidate(candidate).compatibility}%</span>
                         </div>
                    </div>
                </div>
            ))}
             {[...MOCK_CANDIDATES].reverse().map((candidate) => (
                <div 
                    key={candidate.id + 10} 
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                    onClick={() => handleCandidateClick(candidate)}
                >
                    <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-3 text-white">
                        <p className="font-bold">{candidate.name}</p>
                         <div className="flex items-center gap-1 mt-1 text-yellow-300">
                             <svg className="w-4 h-4" fill="currentColor"><use href="#icon-favorite-star"></use></svg>
                             <span className="font-bold text-sm">{getJobForCandidate(candidate).compatibility}%</span>
                         </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default CompanyDashboard;