import { ISong } from '@/shared/types';

export interface IPlaylist {
  id: string;
  user_id: string;
  image_url?: string;
  name: string;
  description?: string;
  is_trashed: boolean;
  is_public: boolean;
  likes?: string[];
  like_count?: number;
  play_count: number;
  author_name?: string;
  author?: IPlaylistAuthor;
  songs?: string[] | ISong[];
  createdAt?: string;
  is_source?: boolean;
}

export interface IPlaylistUpdate {
  name?: string;
  image_url?: string;
  description?: string;
  is_public?: boolean;
  is_trashed?: boolean;
  songs?: string[];
  likes?: string[];
  like_count?: number;
  play_count?: number;
  createdAt?: string;
}

export interface IPlaylistAuthor {
  display_name: string;
  avatar_image_url: string;
  user_name: string;
}

export interface IPlaylistData {
  id: string;
  user_id: string;
  image_url?: string;
  name: string;
  description?: string;
  author: IPlaylistAuthor;
  songs: ISong[];
  is_trashed: boolean;
  is_public: boolean;
  likes?: string[];
  like_count?: number;
  play_count: number;
  createdAt?: string;
  is_source?: boolean;
}
