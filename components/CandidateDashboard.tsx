
import React from 'react';
import { Screen, Job, Candidate } from '../types';
import { MOCK_JOBS, MOCK_CANDIDATES } from '../constants';

interface CandidateDashboardProps {
  setScreen: (screen: Screen) => void;
  setSelectedJob: (job: Job) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  userMode: 'candidate' | 'company' | null;
}

const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ setScreen, setSelectedJob, setSelectedCandidate, userMode }) => {
  
  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    // For demo purposes, we'll match with the first candidate
    setSelectedCandidate(MOCK_CANDIDATES[0]); 
    setScreen(Screen.MATCH_DETAIL);
  };

  const JobCard: React.FC<{ job: Job; onClick: () => void; candidateSkills: Candidate['skills']; userMode: 'candidate' | 'company' | null; }> = ({ job, onClick, candidateSkills, userMode }) => (
    <div 
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
        onClick={onClick}
    >
        <div className={`w-full h-full ${userMode === 'candidate' ? 'bg-brand-positive-green/20' : 'bg-brand-intelligent-purple/30'} flex items-center justify-center p-6 transition-transform duration-300 group-hover:scale-105`}>
            <img src={job.companyLogoUrl} alt={`${job.company} logo`} className="w-24 h-24" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-3 text-white z-10 flex flex-col justify-end h-full">
            <div>
                <p className="font-bold text-lg">{job.title}</p>
                <p className="text-sm text-gray-300 mb-2">{job.company}</p>
                
                <div className="space-y-1.5 text-xs mb-2">
                    <div>
                        <div className="flex justify-between items-center">
                            <p>Hard Skills</p>
                            <p className="font-bold">{candidateSkills.hard}%</p>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1 mt-0.5">
                            <div className={`${userMode === 'candidate' ? 'bg-brand-positive-green' : 'bg-brand-intelligent-purple'} h-1 rounded-full`} style={{ width: `${candidateSkills.hard}%` }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center">
                            <p>Soft Skills</p>
                            <p className="font-bold">{candidateSkills.soft}%</p>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1 mt-0.5">
                            <div className="bg-brand-neon-blue h-1 rounded-full" style={{ width: `${candidateSkills.soft}%` }}></div>
                        </div>
                    </div>
                </div>

                 <div className="flex items-center gap-1 mt-2 text-brand-neon-blue">
                     <svg className="w-4 h-4" fill="currentColor"><use href="#icon-favorite-star"></use></svg>
                     <span className="font-bold text-sm">{job.compatibility}%</span>
                 </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="w-full h-full text-white p-4 pt-36 pb-24 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
            {MOCK_JOBS.map((job) => (
                <JobCard key={job.id} job={job} onClick={() => handleJobClick(job)} candidateSkills={MOCK_CANDIDATES[0].skills} userMode={userMode} />
            ))}
            {/* Add more cards for scrolling effect if needed */}
             {[...MOCK_JOBS].reverse().map((job) => (
                <JobCard key={job.id + 10} job={job} onClick={() => handleJobClick(job)} candidateSkills={MOCK_CANDIDATES[0].skills} userMode={userMode} />
            ))}
        </div>
    </div>
  );
};

export default CandidateDashboard;