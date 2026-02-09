import { Match } from '../lib/types';

interface MatchHistoryProps {
    matches: Match[];
    onMatchClick: (match: Match) => void;
}

export default function MatchHistory({ matches, onMatchClick }: MatchHistoryProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getResultStyles = (result: string) => {
        if (result === 'Won') return {
            bg: 'bg-green-50 dark:bg-green-950/30',
            text: 'text-green-700 dark:text-green-500',
            border: 'border-green-600 dark:border-green-500',
            leftBorder: 'border-l-green-600 dark:border-l-green-500'
        };
        if (result === 'Lost') return {
            bg: 'bg-red-50 dark:bg-red-950/30',
            text: 'text-red-700 dark:text-red-500',
            border: 'border-red-600 dark:border-red-500',
            leftBorder: 'border-l-red-600 dark:border-l-red-500'
        };
        return {
            bg: 'bg-yellow-50 dark:bg-yellow-950/30',
            text: 'text-yellow-700 dark:text-yellow-500',
            border: 'border-yellow-600 dark:border-yellow-500',
            leftBorder: 'border-l-yellow-600 dark:border-l-yellow-500'
        };
    };

    if (matches.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-gray-900 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
                <div className="text-6xl mb-4 opacity-50">🎯</div>
                <p className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No matches found</p>
                <span className="text-sm text-gray-500 dark:text-gray-400">Try adjusting your filters</span>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {matches.map((match, index) => {
                const styles = getResultStyles(match.result);
                return (
                    <div
                        key={index}
                        className={`bg-white dark:bg-gray-900 rounded-lg p-5 border border-gray-200 dark:border-gray-800 border-l-4 ${styles.leftBorder} cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] group`}
                        onClick={() => onMatchClick(match)}
                    >
                        <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                            <div className="space-y-1">
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                                    {match.map}
                                </h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {formatDate(match.date_and_time)}
                                </p>
                            </div>
                            <div className={`${styles.bg} ${styles.text} ${styles.border} px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide border`}>
                                {match.result}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                    Agent:
                                </span>
                                <span className="text-sm font-bold text-blue-600 dark:text-blue-500">
                                    {match.agent}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                        K/D
                                    </div>
                                    <div className="text-base font-bold text-gray-900 dark:text-white">
                                        {match.kd_ratio}
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                        K/D/A
                                    </div>
                                    <div className="text-base font-bold text-gray-900 dark:text-white">
                                        {match.kills}/{match.deaths}/{match.assists}
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                        HS%
                                    </div>
                                    <div className="text-base font-bold text-gray-900 dark:text-white">
                                        {match.headshot_percentage}%
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                                        ACS
                                    </div>
                                    <div className="text-base font-bold text-gray-900 dark:text-white">
                                        {match.ACS}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 text-center text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Click to view details →
                        </div>
                    </div>
                );
            })}
        </div>
    );
}












// import { Match } from '../lib/types';

// interface MatchHistoryProps {
//     matches: Match[];
//     onMatchClick: (match: Match) => void;
// }

// export default function MatchHistory({ matches, onMatchClick }: MatchHistoryProps) {
//     const formatDate = (dateString: string) => {
//         const date = new Date(dateString);
//         return date.toLocaleDateString('en-US', {
//             month: 'short',
//             day: 'numeric',
//             year: 'numeric'
//         });
//     };

//     const getResultClasses = (result: string) => {
//         if (result === 'Won') return 'won-bg border-success text-success';
//         if (result === 'Lost') return 'lost-bg border-primary text-primary';
//         return 'draw-bg border-warning text-warning';
//     };

//     const getBorderClass = (result: string) => {
//         if (result === 'Won') return 'border-l-success';
//         if (result === 'Lost') return 'border-l-primary';
//         return 'border-l-warning';
//     };

//     if (matches.length === 0) {
//         return (
//             <div className="flex flex-col items-center justify-center py-16 bg-light-secondary dark:bg-dark-secondary rounded-2xl border-2 border-dashed border-light-border dark:border-dark-border">
//                 <div className="text-6xl mb-4 opacity-50">🎯</div>
//                 <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">No matches found</p>
//                 <span className="text-sm text-gray-500 dark:text-gray-400">Try adjusting your filters</span>
//             </div>
//         );
//     }

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//             {matches.map((match, index) => (
//                 <div
//                     key={index}
//                     className={`bg-light-secondary dark:bg-dark-secondary rounded-xl p-5 border-2 border-light-border dark:border-dark-border border-l-4 ${getBorderClass(match.result)} cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary group overflow-hidden relative`}
//                     onClick={() => onMatchClick(match)}
//                 >
//                     <div className="flex justify-between items-start mb-4 pb-4 border-b border-light-border dark:border-dark-border">
//                         <div className="flex flex-col gap-1">
//                             <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
//                                 {match.map}
//                             </span>
//                             <span className="text-xs text-gray-500 dark:text-gray-400">
//                                 {formatDate(match.date_and_time)}
//                             </span>
//                         </div>
//                         <div className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider ${getResultClasses(match.result)} border`}>
//                             {match.result}
//                         </div>
//                     </div>

//                     <div className="flex flex-col gap-4">
//                         <div className="flex items-center gap-2.5">
//                             <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                 Agent
//                             </div>
//                             <div className="text-base font-semibold text-primary">
//                                 {match.agent}
//                             </div>
//                         </div>

//                         <div className="grid grid-cols-2 gap-3">
//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-2.5 rounded-lg border border-light-border dark:border-dark-border flex flex-col gap-1 transition-colors duration-200 group-hover:bg-light-secondary dark:group-hover:bg-dark-secondary">
//                                 <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                     K/D
//                                 </span>
//                                 <span className="text-base font-bold text-gray-900 dark:text-gray-100">
//                                     {match.kd_ratio}
//                                 </span>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-2.5 rounded-lg border border-light-border dark:border-dark-border flex flex-col gap-1 transition-colors duration-200 group-hover:bg-light-secondary dark:group-hover:bg-dark-secondary">
//                                 <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                     K/D/A
//                                 </span>
//                                 <span className="text-base font-bold text-gray-900 dark:text-gray-100">
//                                     {match.kills}/{match.deaths}/{match.assists}
//                                 </span>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-2.5 rounded-lg border border-light-border dark:border-dark-border flex flex-col gap-1 transition-colors duration-200 group-hover:bg-light-secondary dark:group-hover:bg-dark-secondary">
//                                 <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                     HS%
//                                 </span>
//                                 <span className="text-base font-bold text-gray-900 dark:text-gray-100">
//                                     {match.headshot_percentage}%
//                                 </span>
//                             </div>

//                             <div className="bg-light-tertiary dark:bg-dark-tertiary p-2.5 rounded-lg border border-light-border dark:border-dark-border flex flex-col gap-1 transition-colors duration-200 group-hover:bg-light-secondary dark:group-hover:bg-dark-secondary">
//                                 <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                     ACS
//                                 </span>
//                                 <span className="text-base font-bold text-gray-900 dark:text-gray-100">
//                                     {match.ACS}
//                                 </span>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-3 pt-3 border-t border-light-border dark:border-dark-border text-center text-xs text-gray-500 dark:text-gray-400 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
//                         Click for details →
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// }