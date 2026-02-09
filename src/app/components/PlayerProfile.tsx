import { PlayerData } from '../lib/types';

interface PlayerProfileProps {
    player: PlayerData;
}

export default function PlayerProfile({ player }: PlayerProfileProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 md:p-8 shadow-sm border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center gap-6 flex-col sm:flex-row text-center sm:text-left">
                <div className="relative shrink-0">
                    <img
                        src={player.player_card_link}
                        alt={player.player_name}
                        className="w-24 h-24 md:w-32 md:h-32 rounded-lg border-2 border-gray-200 dark:border-gray-700 object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                        {player.player_account_level}
                    </div>
                </div>

                <div className="flex-1">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {player.player_name}
                    </h2>

                    <div className="flex items-center gap-6 mb-4 flex-wrap justify-center sm:justify-start">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                Current Rank
                            </span>
                            <span className="text-base md:text-lg font-bold text-blue-600 dark:text-blue-500">
                                {player.current_rank}
                            </span>
                        </div>
                        <div className="w-px h-8 bg-gray-300 dark:bg-gray-700 hidden sm:block"></div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                Peak Rank
                            </span>
                            <span className="text-base md:text-lg font-bold text-blue-600 dark:text-blue-500">
                                {player.peak_rank}
                            </span>
                        </div>
                    </div>

                    {player.leaderboard_placement && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                            <span className="text-base">🏆</span>
                            <span>Leaderboard:</span>
                            <span className="font-bold text-blue-600 dark:text-blue-500">#{player.leaderboard_placement}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}













// import { PlayerData } from '../lib/types';

// interface PlayerProfileProps {
//     player: PlayerData;
// }

// export default function PlayerProfile({ player }: PlayerProfileProps) {
//     return (
//         <div className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 shadow-lg border border-light-border dark:border-dark-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl">
//             <div className="flex items-center gap-8 flex-col md:flex-row md:text-left text-center">
//                 <div className="relative shrink-0">
//                     <img
//                         src={player.player_card_link}
//                         alt={player.player_name}
//                         className="w-32 h-32 rounded-xl border-3 border-primary shadow-lg shadow-primary/30 object-cover"
//                     />
//                     <div className="absolute -bottom-2 -right-2 gradient-primary w-10 h-10 rounded-full flex items-center justify-center border-3 border-light-secondary dark:border-dark-secondary shadow-sm">
//                         <span className="text-white text-sm font-bold">{player.player_account_level}</span>
//                     </div>
//                 </div>

//                 <div className="flex-1">
//                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
//                         {player.player_name}
//                     </h2>

//                     <div className="flex items-center gap-5 mb-4 flex-wrap justify-center md:justify-start">
//                         <div className="flex flex-col gap-1">
//                             <span className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 font-semibold">
//                                 Current Rank
//                             </span>
//                             <span className="text-lg font-bold text-primary">
//                                 {player.current_rank}
//                             </span>
//                         </div>
//                         <div className="w-px h-8 bg-light-border dark:bg-dark-border hidden md:block"></div>
//                         <div className="flex flex-col gap-1">
//                             <span className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 font-semibold">
//                                 Peak Rank
//                             </span>
//                             <span className="text-lg font-bold text-primary">
//                                 {player.peak_rank}
//                             </span>
//                         </div>
//                     </div>

//                     {player.leaderboard_placement && (
//                         <div className="inline-flex items-center gap-2 px-4 py-2 bg-light-tertiary dark:bg-dark-tertiary rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-light-border dark:border-dark-border">
//                             🏆 Leaderboard: <span className="font-bold text-primary">#{player.leaderboard_placement}</span>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }