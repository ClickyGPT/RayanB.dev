import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, LogOut, Terminal } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex-shrink-0">
        <div className="p-6 flex items-center space-x-2 border-b border-gray-200 dark:border-gray-800">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-white">
            RayanB.dev
          </span>
        </div>
        
        <nav className="p-4 space-y-2">
          <Link 
            to="/admin" 
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === '/admin' 
                ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          
          <Link 
            to="/preview" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            onClick={(e) => {
               e.preventDefault();
               window.open('/#/rayan', '_blank');
            }}
          >
            <User size={20} />
            <span>View Public Page</span>
          </Link>
        </nav>

        <div className="p-4 mt-auto border-t border-gray-200 dark:border-gray-800">
          <Link to="/" className="flex items-center space-x-3 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};