import React from 'react';
import { Settings, Cloud, Users } from 'lucide-react';

const Layout = ({ children, darkMode, toggleTheme, onOpenSettings, title = "سجل الخير" }) => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md px-4 py-3 flex justify-between items-center shadow-sm dark:shadow-none border-b border-transparent dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={onOpenSettings} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                        <Settings size={22} className="text-gray-600 dark:text-gray-400" />
                    </button>

                    {/* Theme Toggle is passed as prop or handled in parent, 
              but typically in the screenshot it's near settings */}
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                        {darkMode ? (
                            // Sun icon for dark mode (to switch to light)
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
                        ) : (
                            // Moon icon for light mode
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                        )}
                    </button>
                </div>

                <div className="flex flex-col items-end">
                    <h1 className="text-lg font-bold">{title}</h1>
                    <div className="flex items-center gap-1 text-xs text-primary-500">
                        <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
                        <span>سحابي</span>
                    </div>
                </div>

                {/* User/Profile Icon from screenshot */}
                <div className="bg-primary-500 p-2 rounded-xl text-white shadow-lg shadow-primary-500/30 ml-3">
                    <Users size={24} />
                </div>
            </header>

            <main className="container mx-auto px-4 pt-4 max-w-md">
                {children}
            </main>
        </div>
    );
};

export default Layout;
