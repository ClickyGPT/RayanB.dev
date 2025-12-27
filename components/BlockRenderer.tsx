import React from 'react';
import { Block, BlockType } from '../types';
import { Github, Twitter, Youtube, Link as LinkIcon, ExternalLink, Type } from 'lucide-react';

interface BlockRendererProps {
  block: Block;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block }) => {
  if (!block.isVisible) return null;

  const baseClasses = "group relative w-full p-4 mb-4 rounded-xl border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] flex items-center justify-between overflow-hidden";
  
  // Theme specific styles
  const lightClasses = "bg-white border-gray-900 text-gray-900 hover:border-indigo-600 hover:text-indigo-600";
  const darkClasses = "dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100 dark:hover:border-indigo-400 dark:hover:text-indigo-400";
  
  const combinedClasses = `${baseClasses} ${lightClasses} ${darkClasses}`;

  const renderIcon = () => {
    switch (block.type) {
      case BlockType.GITHUB: return <Github className="w-6 h-6" />;
      case BlockType.TWITTER: return <Twitter className="w-6 h-6" />;
      case BlockType.YOUTUBE: return <Youtube className="w-6 h-6" />;
      case BlockType.TEXT: return null;
      case BlockType.HEADER: return null;
      default: return <LinkIcon className="w-6 h-6" />;
    }
  };

  if (block.type === BlockType.HEADER) {
    return (
      <div className="w-full mb-6 mt-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {block.title}
        </h2>
        {block.content && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{block.content}</p>}
      </div>
    );
  }

  if (block.type === BlockType.TEXT) {
    return (
      <div className="w-full mb-4 p-4 bg-gray-100 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{block.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">{block.content}</p>
      </div>
    );
  }

  return (
    <a 
      href={block.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={combinedClasses}
    >
      <div className="flex items-center gap-4">
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
          {renderIcon()}
        </div>
        <span className="font-semibold text-lg">{block.title}</span>
      </div>
      <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
    </a>
  );
};