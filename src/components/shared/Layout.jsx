import { useEffect } from 'react';
import { useUserPreferences } from '../../contexts/UserPreferencesContext';
import Header from './Header';

function Layout({ children }) {
  const { preferences } = useUserPreferences();

  useEffect(() => {
    console.log('Dark mode state:', preferences.darkMode);
    if (preferences.darkMode) {
      document.documentElement.classList.add('dark');
      console.log('Added dark class to html');
    } else {
      document.documentElement.classList.remove('dark');
      console.log('Removed dark class from html');
    }
    console.log('HTML classes:', document.documentElement.className);
  }, [preferences.darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
      {/* Debug indicator */}
      <div className="fixed bottom-4 right-4 bg-white dark:bg-black text-black dark:text-white px-4 py-2 rounded-full shadow-lg text-xs font-mono">
        {preferences.darkMode ? '🌙 Dark' : '☀️ Light'}
      </div>
    </div>
  );
}

export default Layout;
