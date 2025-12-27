import React, { useState } from 'react';
import { UserProfile, Block, BlockType } from '../types';
import { generateAiBio } from '../services/geminiService';
import { ProfileView } from './ProfileView';
import { 
  Plus, Trash2, GripVertical, Save, Wand2, 
  Github, Twitter, Link, Type, Video, LayoutTemplate
} from 'lucide-react';

interface DashboardProps {
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ profile, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'appearance'>('content');
  const [aiLoading, setAiLoading] = useState(false);
  const [bioKeywords, setBioKeywords] = useState('');

  const handleAddBlock = (type: BlockType) => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title: type === BlockType.HEADER ? 'New Section' : `My ${type.charAt(0) + type.slice(1).toLowerCase()}`,
      url: '',
      content: '',
      isVisible: true
    };
    onUpdateProfile({
      ...profile,
      blocks: [...profile.blocks, newBlock]
    });
  };

  const handleRemoveBlock = (id: string) => {
    onUpdateProfile({
      ...profile,
      blocks: profile.blocks.filter(b => b.id !== id)
    });
  };

  const handleUpdateBlock = (id: string, updates: Partial<Block>) => {
    onUpdateProfile({
      ...profile,
      blocks: profile.blocks.map(b => b.id === id ? { ...b, ...updates } : b)
    });
  };

  const handleGenerateBio = async () => {
    if (!bioKeywords) return;
    setAiLoading(true);
    const newBio = await generateAiBio(bioKeywords);
    onUpdateProfile({ ...profile, bio: newBio });
    setAiLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Left Column: Editor */}
      <div className="space-y-6">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-4 bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('content')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'content' ? 'bg-white dark:bg-gray-800 shadow text-indigo-600' : 'text-gray-500'}`}
            >
              Links & Content
            </button>
            <button 
              onClick={() => setActiveTab('appearance')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'appearance' ? 'bg-white dark:bg-gray-800 shadow text-indigo-600' : 'text-gray-500'}`}
            >
              Profile & Appearance
            </button>
          </div>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg shadow-indigo-500/20">
            <Save size={16} />
            <span>Save Changes</span>
          </button>
        </div>

        {activeTab === 'content' ? (
          <div className="space-y-6 animate-fade-in">
            {/* Add Block Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
               {[
                 { type: BlockType.LINK, icon: Link, label: 'Link' },
                 { type: BlockType.GITHUB, icon: Github, label: 'GitHub' },
                 { type: BlockType.TWITTER, icon: Twitter, label: 'Twitter' },
                 { type: BlockType.YOUTUBE, icon: Video, label: 'YouTube' },
                 { type: BlockType.HEADER, icon: LayoutTemplate, label: 'Header' },
                 { type: BlockType.TEXT, icon: Type, label: 'Text' },
               ].map((btn) => (
                 <button
                   key={btn.type}
                   onClick={() => handleAddBlock(btn.type)}
                   className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-indigo-500 hover:shadow-md transition-all group"
                 >
                   <btn.icon className="w-6 h-6 text-gray-400 group-hover:text-indigo-500 mb-2 transition-colors" />
                   <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{btn.label}</span>
                 </button>
               ))}
            </div>

            {/* Block List */}
            <div className="space-y-4">
              {profile.blocks.length === 0 && (
                 <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
                    <p className="text-gray-500">No blocks yet. Add one above to get started!</p>
                 </div>
              )}
              {profile.blocks.map((block, index) => (
                <div key={block.id} className="bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex gap-4 group">
                  <div className="pt-2 text-gray-300 cursor-move hover:text-gray-500">
                    <GripVertical size={20} />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-gray-500">{block.type}</span>
                        <input 
                          type="text" 
                          value={block.title}
                          onChange={(e) => handleUpdateBlock(block.id, { title: e.target.value })}
                          className="bg-transparent font-semibold text-gray-900 dark:text-gray-100 focus:outline-none focus:border-b-2 border-indigo-500"
                        />
                      </div>
                      <button 
                        onClick={() => handleRemoveBlock(block.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    {block.type !== BlockType.HEADER && block.type !== BlockType.TEXT && (
                      <input 
                        type="url" 
                        placeholder="https://..."
                        value={block.url || ''}
                        onChange={(e) => handleUpdateBlock(block.id, { url: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    )}

                    {(block.type === BlockType.TEXT || block.type === BlockType.HEADER) && (
                      <textarea 
                        placeholder="Content or description..."
                        value={block.content || ''}
                        onChange={(e) => handleUpdateBlock(block.id, { content: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-20"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Profile Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Display Name</label>
                    <input 
                      type="text"
                      value={profile.displayName}
                      onChange={(e) => onUpdateProfile({...profile, displayName: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white"
                    />
                  </div>
                  
                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                     <textarea 
                        value={profile.bio}
                        onChange={(e) => onUpdateProfile({...profile, bio: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-24 dark:text-white"
                     />
                  </div>

                  {/* AI Bio Generator */}
                  <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                    <div className="flex items-center gap-2 mb-2 text-indigo-700 dark:text-indigo-400 font-semibold text-sm">
                      <Wand2 size={16} />
                      <span>AI Bio Writer</span>
                    </div>
                    <div className="flex gap-2">
                       <input 
                          type="text" 
                          placeholder="Keywords: e.g. React, Engineer, Coffee"
                          value={bioKeywords}
                          onChange={(e) => setBioKeywords(e.target.value)}
                          className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white"
                       />
                       <button 
                          onClick={handleGenerateBio}
                          disabled={aiLoading || !bioKeywords}
                          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                       >
                          {aiLoading ? 'Generating...' : 'Generate'}
                       </button>
                    </div>
                  </div>
                </div>
             </div>

             <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Theme</h3>
                <div className="flex gap-4">
                  <button 
                    onClick={() => onUpdateProfile({...profile, theme: 'light'})}
                    className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${profile.theme === 'light' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-800 hover:border-indigo-300'}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-300 shadow-sm"></div>
                    <span className="text-sm font-medium dark:text-gray-300">Light Mode</span>
                  </button>
                  <button 
                    onClick={() => onUpdateProfile({...profile, theme: 'dark'})}
                    className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${profile.theme === 'dark' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-800 hover:border-indigo-300'}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-900 border border-gray-700 shadow-sm"></div>
                    <span className="text-sm font-medium dark:text-gray-300">Dark Mode</span>
                  </button>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Right Column: Live Preview */}
      <div className="hidden lg:block relative sticky top-0">
        <div className="sticky top-6">
           <div className="flex justify-between items-center mb-4 px-2">
              <h3 className="font-mono text-sm uppercase tracking-wider text-gray-500">Live Preview</h3>
              <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
           </div>
           <div className="border-[8px] border-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl bg-white dark:bg-gray-950 h-[800px] w-[400px] mx-auto relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-xl z-20"></div>
             <div className="h-full overflow-y-auto no-scrollbar">
                <ProfileView profile={profile} isPreview={true} />
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};