// Travel record types
export interface TravelRecord {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  location: string;
  category: 'all' | 'food' | 'scenery' | 'culture';
  likes: number;
  comments: number;
  isLiked: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  recordsCount: number;
  followersCount: number;
  followingCount: number;
}

export type CategoryType = 'all' | 'food' | 'scenery' | 'culture';
export type TabType = 'recommended' | 'popular';