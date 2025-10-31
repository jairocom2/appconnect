import React, { useState, useEffect } from 'react';
import { Screen, Candidate, Job } from '../types';
import { generateMatchExplanation } from '../services/geminiService';
import Loader from './Loader';

interface MatchDetailScreenProps {
  setScreen: (screen: Screen) => void;
  candidate: Candidate | null;
  job: Job | null;
  userMode: 'candidate' | 'company' | null;
}

const MatchDetailScreen: React.FC<MatchDetailScreenProps> = ({ setScreen, candidate, job, userMode }) => {
    const [explanation, setExplanation] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (candidate && job) {
            const fetchExplanation = async () => {
                setIsLoading(true);
                const result = await generateMatchExplanation(candidate, job);
                setExplanation(result);
                setIsLoading(false);
            };
            fetchExplanation();
        }
    }, [candidate, job]);

    if (!candidate || !job) {
        return (
            <div className="w-full h-full flex items-center justify-center text-white p-4">
                <div className="text-center">
                    <p>Nenhum candidato ou vaga selecionada.</p>
                    <button 
                        onClick={() => setScreen(Screen.COMPANY_DASHBOARD)} 
                        className="mt-4 px-4 py-2 bg-brand-intelligent-purple rounded-full"
                    >
                        Voltar ao Início
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full text-white overflow-y-auto pt-36 pb-24 px-4">
            <div className="w-full max-w-4xl mx-auto bg-gradient-to-br from-[#021C3C]/80 to-[#1e104b]/60 rounded-2xl p-6 shadow-lg border border-white/20 animate-pop-in backdrop-blur-sm">
                <div className="flex justify-center items-center gap-2 sm:gap-4">
                    <div className="flex-shrink-0">
                        <img 
                            src={candidate.imageUrl} 
                            alt={candidate.name} 
                            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 ${userMode === 'candidate' ? 'border-brand-positive-green' : 'border-brand-intelligent-purple'} shadow-lg`}
                        />
                    </div>
                    <div className="relative flex-shrink-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-brand-neon-blue flex items-center justify-center bg-brand-neon-blue/10">
                            <span className="text-3xl sm:text-4xl font-bold animate-pulsate">{job.compatibility}%</span>
                        </div>
                    </div>
                    <div className="flex-shrink-0">
                        <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 ${userMode === 'candidate' ? 'border-brand-positive-green' : 'border-brand-intelligent-purple'} bg-white/10 flex items-center justify-center p-2`}>
                            <img src={job.companyLogoUrl} alt={job.company} className="max-w-full max-h-full"/>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-6">
                    <h2 className="text-3xl sm:text-4xl font-display">É um Match!</h2>
                    <p className="text-gray-300 mt-1 text-base sm:text-lg">{candidate.name} & {job.company}</p>
                </div>

                <div className="mt-8">
                    <h3 className="text-lg sm:text-xl font-bold mb-4 text-brand-neon-blue text-center">Análise da IA</h3>
                    {isLoading ? (
                       <div className="flex flex-col items-center justify-center space-y-2 h-32 bg-black/20 rounded-lg p-4"> 
                           <Loader size="md" /> 
                           <span className="text-gray-400 mt-2">Analisando compatibilidade...</span>
                       </div>
                    ) : (
                        <div className="text-gray-200 bg-black/20 p-4 rounded-lg border border-white/10">
                          <p className="whitespace-pre-wrap">{explanation}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MatchDetailScreen;