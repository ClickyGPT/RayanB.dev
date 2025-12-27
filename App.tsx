import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ProfileView } from './components/ProfileView';
import { LandingPage } from './components/LandingPage';
import { UserProfile, Block, BlockType, DEFAULT_AVATAR } from './types';
import { Terminal, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';

// Initial Mock Data
const INITIAL_PROFILE: UserProfile = {
  username: 'rayan',
  displayName: 'Rayan B.',
  bio: 'Full-stack engineer building tools for the future. 🚀',
  avatarUrl: DEFAULT_AVATAR,
  theme: 'dark',
  blocks: [
    {
      id: '1',
      type: BlockType.GITHUB,
      title: 'My GitHub',
      url: 'https://github.com',
      isVisible: true,
    },
    {
      id: '2',
      type: BlockType.LINK,
      title: 'Check out my Portfolio',
      url: 'https://rayanb.dev',
      isVisible: true,
    },
    {
      id: '3',
      type: BlockType.TWITTER,
      title: 'Follow me on X',
      url: 'https://x.com',
      isVisible: true,
    }
  ]
};

const App: React.FC = () => {
  // Global state for the user's profile
  // In a real app, this would be fetched from a backend
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);

  // Apply theme to document body
  useEffect(() => {
    if (profile.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [profile.theme]);

  const updateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/admin" 
          element={
            <Layout>
              <Dashboard profile={profile} onUpdateProfile={updateProfile} />
            </Layout>
          } 
        />
        <Route 
          path="/:username" 
          element={<ProfileView profile={profile} isPreview={false} />} 
        />
        {/* Fallback for demo purposes redirects to admin if unknown path */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;