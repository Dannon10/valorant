import { PlayerData } from '../lib/types';

interface OverallStatsProps {
    stats: PlayerData;
}

export default function OverallStats({ stats }: OverallStatsProps) {
    const statCards = [
        {
            label: 'K/D Ratio',
            value: stats.overall_kd_ratio,
            icon: '⚔️',
            bgColor: 'bg-blue-50 dark:bg-blue-950/30',
            textColor: 'text-blue-600 dark:text-blue-500'
        },
        {
            label: 'Headshot %',
            value: `${stats.overall_headshot_percentage}%`,
            icon: '🎯',
            bgColor: 'bg-purple-50 dark:bg-purple-950/30',
            textColor: 'text-purple-600 dark:text-purple-500'
        },
        {
            label: 'Win Rate',
            value: `${stats.overall_win_percent}%`,
            icon: '🏆',
            bgColor: 'bg-green-50 dark:bg-green-950/30',
            textColor: 'text-green-600 dark:text-green-500'
        },
        {
            label: 'Avg Combat Score',
            value: stats.overall_ACS,
            icon: '📊',
            bgColor: 'bg-orange-50 dark:bg-orange-950/30',
            textColor: 'text-orange-600 dark:text-orange-500'
        }
    ];

    const extraStats = [
        {
            label: 'Top Agent',
            value: stats.top_agent,
            icon: '🌟'
        },
        {
            label: 'Best Map',
            value: stats.best_map,
            icon: '🗺️'
        },
        {
            label: 'Worst Map',
            value: stats.worst_map,
            icon: '⚠️'
        }
    ];

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 md:p-8 shadow-sm border border-gray-200 dark:border-gray-800">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Overall Statistics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-6">
                {statCards.map((stat, index) => (
                    <div
                        key={index}
                        className={`${stat.bgColor} rounded-lg p-5 flex items-center gap-4 border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-md`}
                    >
                        <div className="text-3xl shrink-0">{stat.icon}</div>
                        <div className="flex-1 min-w-0">
                            <div className={`text-2xl md:text-3xl font-bold ${stat.textColor} mb-1 truncate`}>
                                {stat.value}
                            </div>
                            <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {extraStats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg flex items-center gap-3 border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500"
                    >
                        <span className="text-xl">{stat.icon}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                            {stat.label}:
                        </span>
                        <span className="text-gray-900 dark:text-white font-bold ml-auto truncate">
                            {stat.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}













// import { PlayerData } from '../lib//types';

// interface OverallStatsProps {
//     stats: PlayerData;
// }

// export default function OverallStats({ stats }: OverallStatsProps) {
//     const statCards = [
//         {
//             label: 'K/D Ratio',
//             value: stats.overall_kd_ratio,
//             icon: '⚔️',
//             color: 'primary'
//         },
//         {
//             label: 'Headshot %',
//             value: `${stats.overall_headshot_percentage}%`,
//             icon: '🎯',
//             color: 'secondary'
//         },
//         {
//             label: 'Win Rate',
//             value: `${stats.overall_win_percent}%`,
//             icon: '🏆',
//             color: 'success'
//         },
//         {
//             label: 'Avg Combat Score',
//             value: stats.overall_ACS,
//             icon: '📊',
//             color: 'warning'
//         }
//     ];

//     const extraStats = [
//         {
//             label: 'Top Agent',
//             value: stats.top_agent,
//             icon: '🌟'
//         },
//         {
//             label: 'Best Map',
//             value: stats.best_map,
//             icon: '🗺️'
//         },
//         {
//             label: 'Worst Map',
//             value: stats.worst_map,
//             icon: '⚠️'
//         }
//     ];

//     return (
//         <div className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 shadow-lg border border-light-border dark:border-dark-border">
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-5">
//                 Overall Statistics
//             </h3>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
//                 {statCards.map((stat, index) => (
//                     <div
//                         key={index}
//                         className="bg-light-tertiary dark:bg-dark-tertiary rounded-xl p-5 flex items-center gap-4 border-2 border-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-primary relative overflow-hidden group"
//                     >
//                         <div className="absolute top-0 left-0 right-0 h-0.5 gradient-primary scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
//                         <div className="text-3xl shrink-0">{stat.icon}</div>
//                         <div className="flex-1">
//                             <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
//                                 {stat.value}
//                             </div>
//                             <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
//                                 {stat.label}
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {extraStats.map((stat, index) => (
//                     <div
//                         key={index}
//                         className="bg-light-tertiary dark:bg-dark-tertiary p-4 rounded-lg flex items-center gap-3 border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:translate-x-1"
//                     >
//                         <span className="text-xl">{stat.icon}</span>
//                         <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
//                             {stat.label}:
//                         </span>
//                         <span className="text-gray-900 dark:text-gray-100 font-bold ml-auto">
//                             {stat.value}
//                         </span>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }
