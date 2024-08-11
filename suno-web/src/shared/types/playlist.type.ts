export interface IPlaylist {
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
  songs?: string[];
  createdAt?: string;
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
