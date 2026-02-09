import { useMemo } from 'react';
import { Match, MapPerformance } from '../lib/types';

interface PerformanceChartProps {
  matches: Match[];
}

export default function PerformanceChart({ matches }: PerformanceChartProps) {
  const mapPerformance = useMemo(() => {
    const mapStats: { [key: string]: { totalKD: number; totalACS: number; wins: number; total: number } } = {};

    matches.forEach(match => {
      if (!mapStats[match.map]) {
        mapStats[match.map] = {
          totalKD: 0,
          totalACS: 0,
          wins: 0,
          total: 0
        };
      }

      mapStats[match.map].totalKD += parseFloat(String(match.kd_ratio));
      mapStats[match.map].totalACS += parseInt(String(match.ACS));
      mapStats[match.map].total += 1;
      if (match.result === 'Won') {
        mapStats[match.map].wins += 1;
      }
    });

    const performance: MapPerformance[] = Object.entries(mapStats).map(([map, stats]) => ({
      map,
      avgKD: (stats.totalKD / stats.total).toFixed(2),
      avgACS: Math.round(stats.totalACS / stats.total),
      winRate: Math.round((stats.wins / stats.total) * 100),
      matches: stats.total
    })).sort((a, b) => b.winRate - a.winRate);

    return performance;
  }, [matches]);

  const maxACS = Math.max(...mapPerformance.map(m => m.avgACS));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 md:p-8 shadow-sm border border-gray-200 dark:border-gray-800">
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Performance by Map
      </h3>
      
      <div className="space-y-6">
        {mapPerformance.map((data, index) => (
          <div 
            key={data.map} 
            className="p-5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  {data.map}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {data.matches} {data.matches === 1 ? 'match' : 'matches'} played
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-500">
                    {data.winRate}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
                    Win Rate
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {/* Win Rate Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 font-semibold">Win Rate</span>
                  <span className="text-gray-900 dark:text-white font-bold">{data.winRate}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-600 dark:bg-green-500 rounded-full transition-all duration-700"
                    style={{ width: `${data.winRate}%` }}
                  />
                </div>
              </div>

              {/* K/D Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 font-semibold">Avg K/D</span>
                  <span className="text-gray-900 dark:text-white font-bold">{data.avgKD}</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-600 dark:bg-orange-500 rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(parseFloat(data.avgKD) * 50, 100)}%` }}
                  />
                </div>
              </div>

              {/* ACS Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 font-semibold">Avg ACS</span>
                  <span className="text-gray-900 dark:text-white font-bold">{data.avgACS}</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-700"
                    style={{ width: `${(data.avgACS / maxACS) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}












// import { useMemo } from 'react';
// import { Match, MapPerformance } from '../lib/types';

// interface PerformanceChartProps {
//   matches: Match[];
// }

// export default function PerformanceChart({ matches }: PerformanceChartProps) {
//   const mapPerformance = useMemo(() => {
//     const mapStats: { [key: string]: { totalKD: number; totalACS: number; wins: number; total: number } } = {};

//     matches.forEach(match => {
//       if (!mapStats[match.map]) {
//         mapStats[match.map] = {
//           totalKD: 0,
//           totalACS: 0,
//           wins: 0,
//           total: 0
//         };
//       }

//       mapStats[match.map].totalKD += parseFloat(String(match.kd_ratio));
//       mapStats[match.map].totalACS += parseInt(String(match.ACS));
//       mapStats[match.map].total += 1;
//       if (match.result === 'Won') {
//         mapStats[match.map].wins += 1;
//       }
//     });

//     const performance: MapPerformance[] = Object.entries(mapStats).map(([map, stats]) => ({
//       map,
//       avgKD: (stats.totalKD / stats.total).toFixed(2),
//       avgACS: Math.round(stats.totalACS / stats.total),
//       winRate: Math.round((stats.wins / stats.total) * 100),
//       matches: stats.total
//     })).sort((a, b) => b.winRate - a.winRate);

//     return performance;
//   }, [matches]);

//   const maxACS = Math.max(...mapPerformance.map(m => m.avgACS));

//   return (
//     <div className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 shadow-lg border border-light-border dark:border-dark-border">
//       <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
//         Performance by Map
//       </h3>
      
//       <div className="flex flex-col gap-6">
//         {mapPerformance.map((data, index) => (
//           <div 
//             key={data.map} 
//             className="flex gap-5 p-5 bg-light-tertiary dark:bg-dark-tertiary rounded-xl border border-light-border dark:border-dark-border transition-all duration-300 hover:bg-light-secondary dark:hover:bg-dark-secondary hover:border-primary hover:translate-x-1 flex-col lg:flex-row"
//           >
//             <div className="min-w-[150px] flex flex-col gap-1 justify-center">
//               <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
//                 {data.map}
//               </span>
//               <span className="text-xs text-gray-500 dark:text-gray-400">
//                 {data.matches} matches
//               </span>
//             </div>

//             <div className="flex-1 flex flex-col gap-2.5">
//               <div className="flex items-center gap-4">
//                 <div className="min-w-[80px] text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
//                   Win Rate
//                 </div>
//                 <div className="flex-1 h-7 bg-light-secondary dark:bg-dark-secondary rounded-md overflow-hidden border border-light-border dark:border-dark-border">
//                   <div 
//                     className="h-full bg-linear-to-r from-success/80 to-success flex items-center justify-end pr-3 transition-all duration-700"
//                     style={{ width: `${data.winRate}%`, minWidth: '50px' }}
//                   >
//                     <span className="text-white text-xs font-bold drop-shadow-sm">
//                       {data.winRate}%
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="min-w-[80px] text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
//                   Avg K/D
//                 </div>
//                 <div className="flex-1 h-7 bg-light-secondary dark:bg-dark-secondary rounded-md overflow-hidden border border-light-border dark:border-dark-border">
//                   <div 
//                     className="h-full bg-linear-to-r from-warning/80 to-warning flex items-center justify-end pr-3 transition-all duration-700"
//                     style={{ width: `${Math.min(parseFloat(data.avgKD) * 50, 100)}%`, minWidth: '50px' }}
//                   >
//                     <span className="text-white text-xs font-bold drop-shadow-sm">
//                       {data.avgKD}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="min-w-[80px] text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
//                   Avg ACS
//                 </div>
//                 <div className="flex-1 h-7 bg-light-secondary dark:bg-dark-secondary rounded-md overflow-hidden border border-light-border dark:border-dark-border">
//                   <div 
//                     className="h-full bg-linear-to-r from-indigo-400 to-indigo-600 flex items-center justify-end pr-3 transition-all duration-700"
//                     style={{ width: `${(data.avgACS / maxACS) * 100}%`, minWidth: '50px' }}
//                   >
//                     <span className="text-white text-xs font-bold drop-shadow-sm">
//                       {data.avgACS}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
