
import React from 'react';
import Loader from './Loader';

declare const Recharts: any;

const PIE_DATA = [
    { name: 'Visual', value: 45, fill: '#0AE0FF' },
    { name: 'Auditivo', value: 35, fill: '#7C4DFF' },
    { name: 'Cinestésico', value: 20, fill: '#ffffff' },
];

const BAR_DATA = [
    { name: 'Marketing', compatibilidade: 88 },
    { name: 'Vendas', compatibilidade: 76 },
    { name: 'Design', compatibilidade: 91 },
    { name: 'Engenharia', compatibilidade: 82 },
];

const IntelligenceDashboard: React.FC = () => {
    return (
        <div className="w-full min-h-screen flex flex-col items-center text-white p-4 pt-24 overflow-y-auto">
            <div className="w-full max-w-6xl">
                <h2 className="text-3xl font-display mb-8 text-center">Painel de Inteligência</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center">
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                        <p className="text-4xl font-bold text-brand-neon-blue">12</p>
                        <p className="text-gray-300">Total de Vagas Ativas</p>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                        <p className="text-4xl font-bold text-brand-neon-blue">45</p>
                        <p className="text-gray-300">Total de Candidatos</p>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                        <p className="text-4xl font-bold text-brand-neon-blue">24</p>
                        <p className="text-gray-300">Matches Realizados</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                        <h3 className="text-xl font-bold mb-4 text-center">Distribuição de Perfis (VAC)</h3>
                         <div className="w-full h-72">
                            {typeof Recharts !== 'undefined' && Recharts ? (
                                <Recharts.ResponsiveContainer width="100%" height="100%">
                                    <Recharts.PieChart>
                                        <Recharts.Pie data={PIE_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {PIE_DATA.map((entry, index) => <Recharts.Cell key={`cell-${index}`} fill={entry.fill} />)}
                                        </Recharts.Pie>
                                        <Recharts.Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                                    </Recharts.PieChart>
                                </Recharts.ResponsiveContainer>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center"><Loader /></div>
                            )}
                        </div>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                        <h3 className="text-xl font-bold mb-4 text-center">Compatibilidade Média por Área</h3>
                         <div className="w-full h-72">
                            {typeof Recharts !== 'undefined' && Recharts ? (
                                <Recharts.ResponsiveContainer width="100%" height="100%">
                                    <Recharts.BarChart data={BAR_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <Recharts.CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                                        <Recharts.XAxis dataKey="name" tick={{ fill: 'white' }} />
                                        <Recharts.YAxis tick={{ fill: 'white' }} />
                                        <Recharts.Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} cursor={{fill: 'rgba(10, 224, 255, 0.2)'}} />
                                        <Recharts.Bar dataKey="compatibilidade" fill="#0AE0FF" />
                                    </Recharts.BarChart>
                                </Recharts.ResponsiveContainer>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center"><Loader /></div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="bg-brand-intelligent-purple/20 backdrop-blur-md rounded-xl p-6 border border-brand-intelligent-purple/50 text-center">
                    <p className="font-bold">🧠 Aprendizado Contínuo</p>
                    <p className="mt-2 text-gray-300">O sistema aprende continuamente com os matches realizados, tornando cada conexão mais precisa.</p>
                </div>
            </div>
        </div>
    );
};

export default IntelligenceDashboard;