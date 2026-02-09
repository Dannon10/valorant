import { FilterType } from '../lib/types';

interface FilterBarProps {
    filterType: FilterType;
    setFilterType: (type: FilterType) => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    totalMatches: number;
    filteredCount: number;
}

export default function FilterBar({
    filterType,
    setFilterType,
    searchTerm,
    setSearchTerm,
    totalMatches,
    filteredCount
}: FilterBarProps) {
    const filters: FilterType[] = ['All', 'Won', 'Lost', 'Draw'];

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 md:p-8 mb-6 shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-3">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        Match History
                    </h3>
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                        {filteredCount} {filteredCount === totalMatches ? '' : `of ${totalMatches}`} {filteredCount === 1 ? 'match' : 'matches'}
                    </span>
                </div>

                <div className="flex gap-4 items-center flex-wrap">
                    <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                        {filters.map(filter => (
                            <button
                                key={filter}
                                onClick={() => setFilterType(filter)}
                                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                                    filterType === filter
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 flex-1 max-w-sm transition-all duration-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                        <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search agent or map..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 bg-transparent text-gray-900 dark:text-white text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-400"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}











// import { FilterType } from '../lib/types';

// interface FilterBarProps {
//     filterType: FilterType;
//     setFilterType: (type: FilterType) => void;
//     searchTerm: string;
//     setSearchTerm: (term: string) => void;
//     totalMatches: number;
//     filteredCount: number;
// }

// export default function FilterBar({
//     filterType,
//     setFilterType,
//     searchTerm,
//     setSearchTerm,
//     totalMatches,
//     filteredCount
// }: FilterBarProps) {
//     const filters: FilterType[] = ['All', 'Won', 'Lost', 'Draw'];

//     return (
//         <div className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-6 md:p-8 mb-5 shadow-lg border border-light-border dark:border-dark-border">
//             <div className="flex flex-col gap-5">
//                 <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-4 flex-wrap">
//                     Match History
//                     <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-light-tertiary dark:bg-dark-tertiary px-3 py-1 rounded-full">
//                         {filteredCount} {filteredCount === totalMatches ? '' : `of ${totalMatches}`} matches
//                     </span>
//                 </h3>

//                 <div className="flex gap-5 items-center flex-wrap">
//                     <div className="flex gap-2.5 bg-light-tertiary dark:bg-dark-tertiary p-1.5 rounded-lg border border-light-border dark:border-dark-border">
//                         {filters.map(filter => (
//                             <button
//                                 key={filter}
//                                 onClick={() => setFilterType(filter)}
//                                 className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${filterType === filter
//                                         ? 'gradient-primary text-white shadow-md shadow-primary/30'
//                                         : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-light-secondary dark:hover:bg-dark-secondary'
//                                     }`}
//                             >
//                                 {filter}
//                             </button>
//                         ))}
//                     </div>

//                     <div className="flex items-center gap-2.5 bg-light-tertiary dark:bg-dark-tertiary px-4 py-2.5 rounded-lg border border-light-border dark:border-dark-border flex-1 max-w-sm transition-all duration-300 focus-within:border-primary focus-within:shadow-sm focus-within:shadow-primary/10">
//                         <span className="text-lg text-gray-500 dark:text-gray-400">🔍</span>
//                         <input
//                             type="text"
//                             placeholder="Search agent or map..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="flex-1 bg-transparent text-gray-900 dark:text-gray-100 text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-400"
//                         />
//                         {searchTerm && (
//                             <button
//                                 onClick={() => setSearchTerm('')}
//                                 className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-200 p-1 rounded hover:bg-light-secondary dark:hover:bg-dark-secondary"
//                             >
//                                 ✕
//                             </button>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }