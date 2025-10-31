
import React, { useState, useEffect } from 'react';
import { Screen, Candidate, Job } from './types';
import { MOCK_CANDIDATES, MOCK_JOBS } from './constants';
import LoginScreen from './components/LoginScreen';
import CandidateDashboard from './components/CandidateDashboard';
import CompanyDashboard from './components/CompanyDashboard';
import DashboardHeader from './components/DashboardHeader';
import BottomNavBar from './components/BottomNavBar';
import MatchDetailScreen from './components/MatchDetailScreen';
import ChatScreen from './components/ChatScreen';
import IntelligenceDashboard from './components/IntelligenceDashboard';
import ProfileScreen from './components/ProfileScreen';

// A placeholder for the new Matches screen
const MatchesScreen: React.FC<{
  setScreen: (screen: Screen) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  setSelectedJob: (job: Job) => void;
  userMode: 'candidate' | 'company' | null;
}> = ({ setScreen, setSelectedCandidate, setSelectedJob, userMode }) => {
    const matches = MOCK_CANDIDATES.map((candidate, index) => ({
        candidate,
        job: MOCK_JOBS[index % MOCK_JOBS.length]
    })).slice(0, 4); // Show a few example matches

    const handleMatchClick = (candidate: Candidate, job: Job) => {
        setSelectedCandidate(candidate);
        setSelectedJob(job);
        setScreen(Screen.MATCH_DETAIL);
    };

    return (
        <div className="w-full h-full text-white p-4 pt-32 pb-24 overflow-y-auto">
            <h2 className="text-2xl font-display mb-4 text-center font-bold">Seus Matches Recentes</h2>
            <div className="grid grid-cols-2 gap-4">
                {matches.map(({ candidate, job }) => (
                     <div 
                        key={candidate.id} 
                        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                        onClick={() => handleMatchClick(candidate, job)}
                    >
                        <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent ${userMode === 'candidate' ? 'via-brand-dark-green/30' : 'via-[#1e104b]/30'}`}></div>
                        <div className="absolute bottom-0 left-0 p-3 text-white">
                            <p className="font-bold">{candidate.name}</p>
                            <p className="text-xs text-gray-300">{job.title}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.LOGIN);
  const [userMode, setUserMode] = useState<'candidate' | 'company' | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(MOCK_CANDIDATES[0]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(MOCK_JOBS[0]);
  
  const showNavElements = screen !== Screen.LOGIN;

  const handleLogout = () => {
      setUserMode(null);
      setScreen(Screen.LOGIN);
  }
  
  const backgroundClass = userMode === 'candidate' 
    ? 'from-brand-deep-blue to-brand-dark-green' 
    : 'from-brand-deep-blue to-[#1e104b]';

  const renderScreen = () => {
    switch (screen) {
      case Screen.LOGIN:
        return <LoginScreen setScreen={setScreen} setUserMode={setUserMode} />;
      case Screen.CANDIDATE_DASHBOARD:
        return <CandidateDashboard userMode={userMode} setScreen={setScreen} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob} />;
      case Screen.COMPANY_DASHBOARD:
        return <CompanyDashboard setScreen={setScreen} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob}/>;
      case Screen.MATCH_DETAIL:
        return <MatchDetailScreen userMode={userMode} setScreen={setScreen} candidate={selectedCandidate} job={selectedJob}/>
      case Screen.CHAT:
        return <ChatScreen candidate={selectedCandidate} job={selectedJob} />;
      case Screen.INTELLIGENCE_DASHBOARD:
        return <IntelligenceDashboard />;
      case Screen.MATCHES:
        return <MatchesScreen userMode={userMode} setScreen={setScreen} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob} />;
       case Screen.PROFILE:
        return <ProfileScreen userMode={userMode} setScreen={setScreen} />;
      default:
        return <LoginScreen setScreen={setScreen} setUserMode={setUserMode} />;
    }
  };

  return (
    <main className={`h-[100dvh] w-full max-w-md mx-auto bg-gradient-to-br ${backgroundClass} font-sans overflow-hidden relative flex flex-col shadow-2xl shadow-black`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-5"></div>
        {showNavElements && <DashboardHeader onLogout={handleLogout} userMode={userMode} />}
        
        <div className="flex-grow relative overflow-hidden">
          {renderScreen()}
        </div>
        
        {showNavElements && <BottomNavBar currentScreen={screen} setScreen={setScreen} userMode={userMode} setUserMode={setUserMode} />}
    </main>
  );
};

export default App;