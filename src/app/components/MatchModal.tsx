import { useEffect } from 'react';
import { Match } from '../lib/types';

interface MatchModalProps {
    match: Match;
    onClose: () => void;
}

export default function MatchModal({ match, onClose }: MatchModalProps) {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getResultStyles = (result: string) => {
        if (result === 'Won') return {
            bg: 'bg-green-50 dark:bg-green-950/30',
            text: 'text-green-700 dark:text-green-500',
            border: 'border-green-600 dark:border-green-500'
        };
        if (result === 'Lost') return {
            bg: 'bg-red-50 dark:bg-red-950/30',
            text: 'text-red-700 dark:text-red-500',
            border: 'border-red-600 dark:border-red-500'
        };
        return {
            bg: 'bg-yellow-50 dark:bg-yellow-950/30',
            text: 'text-yellow-700 dark:text-yellow-500',
            border: 'border-yellow-600 dark:border-yellow-500'
        };
    };

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const styles = getResultStyles(match.result);

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-6"
            onClick={handleBackdropClick}
        >
            <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 dark:border-gray-800 relative">
                <button
                    className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 w-9 h-9 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all duration-200 hover:bg-red-100 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-500 hover:border-red-600 dark:hover:border-red-500 z-10"
                    onClick={onClose}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="p-6 md:p-8 pb-5 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex justify-between items-center mb-3 flex-wrap gap-3">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                            {match.map}
                        </h2>
                        <div className={`${styles.bg} ${styles.text} ${styles.border} px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wide border-2`}>
                            {match.result}
                        </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                        {formatDate(match.date_and_time)}
                    </p>
                </div>

                <div className="p-6 md:p-8 space-y-6 md:space-y-8">
                    <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-3">
                            Agent Played
                        </div>
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">
                            {match.agent}
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4">
                            Combat Stats
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500">
                                <div className="text-2xl mb-2">⚔️</div>
                                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                    Kills
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {match.kills}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500">
                                <div className="text-2xl mb-2">💀</div>
                                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                    Deaths
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {match.deaths}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500">
                                <div className="text-2xl mb-2">🤝</div>
                                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                    Assists
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {match.assists}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500">
                                <div className="text-2xl mb-2">📊</div>
                                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                    K/D Ratio
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {match.kd_ratio}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4">
                            Performance Metrics
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                                    <span className="text-lg">🎯</span>
                                    Headshot Percentage
                                </div>
                                <div className="bg-gray-200 dark:bg-gray-700 h-10 rounded-lg overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 dark:bg-blue-500 flex items-center justify-end pr-4 transition-all duration-500"
                                        style={{ width: `${match.headshot_percentage}%`, minWidth: '60px' }}
                                    >
                                        <span className="text-white font-bold text-sm">
                                            {match.headshot_percentage}%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                    <span className="text-lg">📈</span>
                                    Average Combat Score
                                </div>
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-500 mt-2">
                                    {match.ACS}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                    <span className="text-lg">💥</span>
                                    Total Damage
                                </div>
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-500 mt-2">
                                    {match.damage_made.toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}















// import { useEffect } from 'react';
// import { Match } from '../lib/types';

// interface MatchModalProps {
//     match: Match;
//     onClose: () => void;
// }

// export default function MatchModal({ match, onClose }: MatchModalProps) {
//     useEffect(() => {
//         // Prevent body scroll when modal is open
//         document.body.style.overflow = 'hidden';
//         return () => {
//             document.body.style.overflow = 'unset';
//         };
//     }, []);

//     const formatDate = (dateString: string) => {
//         const date = new Date(dateString);
//         return date.toLocaleString('en-US', {
//             month: 'long',
//             day: 'numeric',
//             year: 'numeric',
//             hour: '2-digit',
//             minute: '2-digit'
//         });
//     };

//     const getResultClasses = (result: string) => {
//         if (result === 'Won') return 'won-bg border-success text-success';
//         if (result === 'Lost') return 'lost-bg border-primary text-primary';
//         return 'draw-bg border-warning text-warning';
//     };

//     const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
//         if (e.target === e.currentTarget) {
//             onClose();
//         }
//     };

//     return (
//         <div
//             className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center z-50 p-5 animate-fadeIn"
//             onClick={handleBackdropClick}
//         >
//             <div className="bg-light-secondary dark:bg-dark-secondary rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-light-border dark:border-dark-border animate-slideUp relative">
//                 <button
//                     className="absolute top-5 right-5 bg-light-tertiary dark:bg-dark-tertiary border border-light-border dark:border-dark-border w-9 h-9 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 text-xl transition-all duration-300 hover:bg-primary hover:text-white hover:rotate-90 hover:border-primary z-10"
//                     onClick={onClose}
//                 >
//                     ✕
//                 </button>

//                 <div className="p-8 pb-5 border-b border-light-border dark:border-dark-border">
//                     <div className="flex justify-between items-center mb-2.5 flex-wrap gap-3">
//                         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
//                             {match.map}
//                         </h2>
//                         <div className={`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider ${getResultClasses(match.result)} border-2`}>
//                             {match.result}
//                         </div>
//                     </div>
//                     <p className="text-gray-500 dark:text-gray-400 text-base">
//                         {formatDate(match.date_and_time)}
//                     </p>
//                 </div>

//                 <div className="p-8 flex flex-col gap-8">
//                     <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl border border-light-border dark:border-dark-border">
//                         <div className="text-sm font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4">
//                             Agent Played
//                         </div>
//                         <div className="text-2xl font-bold text-primary">
//                             {match.agent}
//                         </div>
//                     </div>

//                     <div>
//                         <div className="text-sm font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4">
//                             Combat Stats
//                         </div>
//                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl flex items-center gap-4 border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:-translate-y-0.5">
//                                 <div className="text-3xl">⚔️</div>
//                                 <div className="flex flex-col gap-1">
//                                     <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                         Kills
//                                     </div>
//                                     <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                                         {match.kills}
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl flex items-center gap-4 border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:-translate-y-0.5">
//                                 <div className="text-3xl">💀</div>
//                                 <div className="flex flex-col gap-1">
//                                     <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                         Deaths
//                                     </div>
//                                     <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                                         {match.deaths}
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl flex items-center gap-4 border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:-translate-y-0.5">
//                                 <div className="text-3xl">🤝</div>
//                                 <div className="flex flex-col gap-1">
//                                     <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                         Assists
//                                     </div>
//                                     <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                                         {match.assists}
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl flex items-center gap-4 border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:-translate-y-0.5">
//                                 <div className="text-3xl">📊</div>
//                                 <div className="flex flex-col gap-1">
//                                     <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                         K/D Ratio
//                                     </div>
//                                     <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                                         {match.kd_ratio}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div>
//                         <div className="text-sm font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4">
//                             Performance Metrics
//                         </div>
//                         <div className="flex flex-col gap-5">
//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl border border-light-border dark:border-dark-border">
//                                 <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
//                                     🎯 Headshot Percentage
//                                 </div>
//                                 <div className="bg-light-secondary dark:bg-dark-secondary h-10 rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
//                                     <div
//                                         className="h-full gradient-primary flex items-center justify-end pr-4 transition-all duration-500"
//                                         style={{ width: `${match.headshot_percentage}%`, minWidth: '60px' }}
//                                     >
//                                         <span className="text-white font-bold text-sm">
//                                             {match.headshot_percentage}%
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl border border-light-border dark:border-dark-border">
//                                 <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
//                                     📈 Average Combat Score
//                                 </div>
//                                 <div className="text-3xl font-bold text-primary mt-2">
//                                     {match.ACS}
//                                 </div>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-5 rounded-xl border border-light-border dark:border-dark-border">
//                                 <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
//                                     💥 Total Damage
//                                 </div>
//                                 <div className="text-3xl font-bold text-primary mt-2">
//                                     {match.damage_made.toLocaleString()}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

