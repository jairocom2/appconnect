
import React, { useState } from 'react';
import { Screen } from '../types';

interface DashboardHeaderProps {
  onLogout: () => void;
  userMode: 'candidate' | 'company' | null;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onLogout, userMode }) => {
    const isCandidate = userMode === 'candidate';
    const companyUserLogo = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cmVjdCB4PSIyIiB5PSI3IiB3aWR0aD0iMjAiIGhlaWdodD0iMTQiIHJ4PSIyIiByeT0iMiI+PC9yZWN0PjxwYXRoIGQ9Ik0xNiAyMVY1YTQgNCAwIDAgMC00LTQgOCA4IDAgMCAwLTQgNnYxNiI+PC9wYXRoPjwvc3ZnPg==';
    
    const [activeFilter, setActiveFilter] = useState('Perto de você');
    const filters = ['Perto de você', 'Online agora', 'Novos perfis'];
    
    const headerBgClass = isCandidate
        ? 'from-brand-dark-green via-brand-dark-green/90 to-transparent'
        : 'from-[#1e104b] via-[#1e104b]/90 to-transparent';

    return (
        <header className={`absolute top-0 left-0 right-0 p-4 pt-6 flex flex-col gap-4 z-20 text-white bg-gradient-to-b ${headerBgClass} backdrop-blur-sm`}>
            <div className="flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <button onClick={onLogout}>
                        {isCandidate ? (
                            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 border-white/50">
                                <svg className="w-6 h-6"><use href="#icon-back"></use></svg>
                            </div>
                        ) : (
                             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-2 border-white/50 p-1.5">
                                <img src={companyUserLogo} alt="Company Logo" className="w-full h-full"/>
                            </div>
                        )}
                    </button>
                    <h1 className="text-2xl font-display font-bold">Descobrir</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-6 h-6"><use href="#icon-notification"></use></svg>
                    </button>
                     <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-6 h-6"><use href="#icon-chat"></use></svg>
                    </button>
                </div>
            </div>
            <div className="flex items-center gap-2">
                {filters.map(filter => (
                    <button 
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 text-sm font-bold rounded-full transition-colors ${activeFilter === filter ? (isCandidate ? 'bg-brand-positive-green text-black' : 'bg-white text-black') : 'bg-white/10'}`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
        </header>
    );
};

export default DashboardHeader;
