'use client';

import { useState, useEffect } from 'react';
import PlayerProfile from './components/PlayerProfile';
import OverallStats from './components/OverallStats';
import MatchHistory from './components/MatchHistory';
import FilterBar from './components/FilterBar';
import MatchModal from './components/MatchModal';
import ThemeToggle from './components/ThemeToggle';
import PerformanceChart from './components/PerformanceChart';
import { PlayerData, Match, FilterType } from './lib/types';

export default function Home() {
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [filteredMatches, setFilteredMatches] = useState<Match[]>([]);
  const [displayedMatches, setDisplayedMatches] = useState<Match[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [filterType, setFilterType] = useState<FilterType>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [matchesPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Set dark mode by default
    document.documentElement.classList.add('dark');
    
    // Fetch player data
    fetch('/player.json')
      .then(response => response.json())
      .then(data => {
        setPlayerData(data);
        setFilteredMatches(data.matches);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching player data:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (playerData) {
      let matches = [...playerData.matches];

      // Filter by result
      if (filterType !== 'All') {
        matches = matches.filter(match => match.result === filterType);
      }

      // Filter by search term (agent or map)
      if (searchTerm) {
        matches = matches.filter(match => 
          match.agent.toLowerCase().includes(searchTerm.toLowerCase()) ||
          match.map.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setFilteredMatches(matches);
      setCurrentPage(1); // Reset to first page when filters change
    }
  }, [filterType, searchTerm, playerData]);

  useEffect(() => {
    // Update displayed matches based on current page
    const endIndex = currentPage * matchesPerPage;
    setDisplayedMatches(filteredMatches.slice(0, endIndex));
  }, [filteredMatches, currentPage, matchesPerPage]);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const loadMore = () => {
    setCurrentPage(prev => prev + 1);
  };

  const hasMoreMatches = displayedMatches.length < filteredMatches.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-700 dark:text-gray-300 font-medium">Loading player data...</p>
      </div>
    );
  }

  if (!playerData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <p className="text-xl text-gray-600 dark:text-gray-400">Failed to load player data. Please try again.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-6 lg:p-8 transition-colors duration-300">
      <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-2">
            ValoCoach Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Track your Valorant performance and improve your gameplay
          </p>
        </header>

        <div className="space-y-6 md:space-y-8">
          <PlayerProfile player={playerData} />
          <OverallStats stats={playerData} />
          <PerformanceChart matches={playerData.matches} />
          
          <div>
            <FilterBar 
              filterType={filterType}
              setFilterType={setFilterType}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              totalMatches={playerData.matches.length}
              filteredCount={filteredMatches.length}
            />
            
            <MatchHistory 
              matches={displayedMatches}
              onMatchClick={setSelectedMatch}
            />

            {hasMoreMatches && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Load More Matches
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedMatch && (
        <MatchModal 
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </main>
  );
}












// 'use client';

// import { useState, useEffect } from 'react';
// import PlayerProfile from './components/PlayerProfile';
// import OverallStats from './components/OverallStats';
// import MatchHistory from './components/MatchHistory';
// import FilterBar from './components/FilterBar';
// import MatchModal from './components/MatchModal';
// import ThemeToggle from './components/ThemeToggle';
// import PerformanceChart from './components/PerformanceChart';
// import { PlayerData, Match, FilterType } from './lib/types';

// export default function Home() {
//   const [playerData, setPlayerData] = useState<PlayerData | null>(null);
//   const [filteredMatches, setFilteredMatches] = useState<Match[]>([]);
//   const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
//   const [filterType, setFilterType] = useState<FilterType>('All');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isDarkMode, setIsDarkMode] = useState(true);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Set dark mode by default
//     document.documentElement.classList.add('dark');
    
//     // Fetch player data
//     fetch('/player.json')
//       .then(response => response.json())
//       .then(data => {
//         setPlayerData(data);
//         setFilteredMatches(data.matches);
//         setLoading(false);
//       })
//       .catch(error => {
//         console.error('Error fetching player data:', error);
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     if (playerData) {
//       let matches = [...playerData.matches];

//       // Filter by result
//       if (filterType !== 'All') {
//         matches = matches.filter(match => match.result === filterType);
//       }

//       // Filter by search term (agent or map)
//       if (searchTerm) {
//         matches = matches.filter(match => 
//           match.agent.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           match.map.toLowerCase().includes(searchTerm.toLowerCase())
//         );
//       }

//       setFilteredMatches(matches);
//     }
//   }, [filterType, searchTerm, playerData]);

//   const toggleTheme = () => {
//     const newTheme = !isDarkMode;
//     setIsDarkMode(newTheme);
//     if (newTheme) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-light-primary dark:bg-dark-primary flex flex-col items-center justify-center">
//         <div className="w-16 h-16 border-4 border-light-border dark:border-dark-border border-t-primary rounded-full animate-spin mb-5"></div>
//         <p className="text-gray-800 dark:text-gray-200">Loading player data...</p>
//       </div>
//     );
//   }

//   if (!playerData) {
//     return (
//       <div className="min-h-screen bg-light-primary dark:bg-dark-primary flex items-center justify-center">
//         <p className="text-xl text-gray-600 dark:text-gray-400">Failed to load player data. Please try again.</p>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-light-primary dark:bg-dark-primary p-5 relative transition-colors duration-300">
//       <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
//       <div className="max-w-svw mx-auto">
//         <header className="text-center mb-10 pt-5">
//           <h1 className="text-5xl md:text-6xl font-extrabold text-gradient mb-2.5 inline-block animate-fadeInDown">
//             <span className="inline-block mr-4 animate-float">🎮</span>
//             ValoCoach Dashboard
//           </h1>
//         </header>

//         <div className="mb-8 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
//           <PlayerProfile player={playerData} />
//         </div>

//         <div className="mb-8 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
//           <OverallStats stats={playerData} />
//         </div>

//         <div className="mb-8 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
//           <PerformanceChart matches={playerData.matches} />
//         </div>

//         <div className="animate-fadeIn" style={{ animationDelay: '0.8s' }}>
//           <FilterBar 
//             filterType={filterType}
//             setFilterType={setFilterType}
//             searchTerm={searchTerm}
//             setSearchTerm={setSearchTerm}
//             totalMatches={playerData.matches.length}
//             filteredCount={filteredMatches.length}
//           />
          
//           <MatchHistory 
//             matches={filteredMatches}
//             onMatchClick={setSelectedMatch}
//           />
//         </div>
//       </div>

//       {selectedMatch && (
//         <MatchModal 
//           match={selectedMatch}
//           onClose={() => setSelectedMatch(null)}
//         />
//       )}
//     </main>
//   );
// }

