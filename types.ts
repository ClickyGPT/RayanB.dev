export enum BlockType {
  LINK = 'LINK',
  GITHUB = 'GITHUB',
  TWITTER = 'TWITTER',
  YOUTUBE = 'YOUTUBE',
  TEXT = 'TEXT',
  HEADER = 'HEADER'
}

export interface Block {
  id: string;
  type: BlockType;
  title: string;
  url?: string;
  content?: string; // For text blocks or descriptions
  isVisible: boolean;
}

export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  theme: 'dark' | 'light';
  blocks: Block[];
}

export interface GeneratedBioResponse {
  bio: string;
}

// Default Brand Logo Avatar (Terminal style)
export const DEFAULT_AVATAR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23111827'/%3E%3Cpath d='M25 35 L45 50 L25 65 M55 65 L75 65' stroke='%236366f1' stroke-width='8' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";