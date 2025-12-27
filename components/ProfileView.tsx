import React from 'react';
import { UserProfile, DEFAULT_AVATAR } from '../types';
import { BlockRenderer } from './BlockRenderer';
import { MapPin, Calendar, Terminal } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile;
  isPreview?: boolean;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ profile, isPreview = false }) => {
  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isPreview ? '' : 'bg-gray-50 dark:bg-gray-950'}`}>
      <div className="max-w-2xl mx-auto px-4 py-12 md:py-20">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12 animate-fade-in-up">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src={profile.avatarUrl || DEFAULT_AVATAR} 
              alt={profile.displayName} 
              className="relative w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 shadow-xl object-cover bg-gray-900"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = DEFAULT_AVATAR;
              }}
            />
          </div>
          
          <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            {profile.displayName}
          </h1>
          
          <div className="mt-2 flex items-center justify-center space-x-2 text-indigo-600 dark:text-indigo-400 font-mono text-sm">
            <Terminal size={14} />
            <span>@{profile.username}</span>
          </div>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
            {profile.bio}
          </p>
          
          {/* Social Proof / Metadata Badges */}
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-500">
             <div className="flex items-center gap-1">
                <MapPin size={14} />
                <span>San Francisco, CA</span>
             </div>
             <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>Joined March 2024</span>
             </div>
          </div>
        </div>

        {/* Blocks Section */}
        <div className="space-y-4 w-full">
          {profile.blocks.map(block => (
            <BlockRenderer key={block.id} block={block} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-400 dark:text-gray-600 text-sm font-mono">
          <p>Powered by <span className="font-bold text-gray-600 dark:text-gray-400">RayanB.dev</span></p>
        </div>
      </div>
    </div>
  );
};