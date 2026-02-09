interface ThemeToggleProps {
    isDarkMode: boolean;
    toggleTheme: () => void;
}

export default function ThemeToggle({ isDarkMode, toggleTheme }: ThemeToggleProps) {
    return (
        <button
            className="fixed top-4 right-4 md:top-6 md:right-6 z-50 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg py-2 px-4 md:px-5 flex items-center gap-3 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            onClick={toggleTheme}
            aria-label="Toggle theme"
        >
            <div className={`w-11 h-6 rounded-full relative transition-all duration-300 ${
                isDarkMode ? 'bg-gray-700' : 'bg-yellow-400'
            }`}>
                <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 flex items-center justify-center text-xs transition-all duration-300 shadow-md ${
                    isDarkMode ? 'left-0.5' : 'left-5'
                }`}>
                    {isDarkMode ? '🌙' : '☀️'}
                </div>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap hidden sm:inline">
                {isDarkMode ? 'Dark' : 'Light'}
            </span>
        </button>
    );
}














// interface ThemeToggleProps {
//     isDarkMode: boolean;
//     toggleTheme: () => void;
// }

// export default function ThemeToggle({ isDarkMode, toggleTheme }: ThemeToggleProps) {
//     return (
//         <button
//             className="fixed top-5 right-5 z-50 bg-light-secondary dark:bg-dark-secondary border-2 border-light-border dark:border-dark-border rounded-full py-2.5 px-5 flex items-center gap-3 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:border-primary"
//             onClick={toggleTheme}
//             aria-label="Toggle theme"
//         >
//             <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${isDarkMode
//                     ? 'bg-linear-to-r from-indigo-900 to-indigo-700'
//                     : 'bg-linear-to-r from-yellow-300 to-yellow-500'
//                 }`}>
//                 <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 flex items-center justify-center text-xs transition-all duration-300 shadow-md ${isDarkMode ? 'left-0.5' : 'left-6'
//                     }`}>
//                     {isDarkMode ? '🌙' : '☀️'}
//                 </div>
//             </div>
//             <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap hidden sm:inline">
//                 {isDarkMode ? 'Dark' : 'Light'} Mode
//             </span>
//         </button>
//     );
// }


