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
  songs?: string[];
  createdAt?: string | number;
}