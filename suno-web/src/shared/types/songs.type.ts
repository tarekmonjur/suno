import { IDBQuery } from './type';

export interface ISongMeta {
  tags?: string;
  prompt: string;
  gpt_description_prompt?: string;
  audio_prompt_id?: string;
  duration: string | number;
  error_type?: string;
  error_message?: string;
  history?: string;
  concat_history?: string;
  type?: string;
}

export interface ISongAuthor {
  display_name: string;
  avatar_image_url: string;
  user_name: string;
}

export interface ISong {
  id: string;
  user_id: string;
  author: ISongAuthor;
  audio_url: string;
  video_url?: string;
  image_url?: string;
  image_large_url?: string;
  title: string;
  status: 'submitted' | 'queued' | 'streaming' | 'complete';
  metadata: ISongMeta;
  play_count: number;
  like_count: number;
  is_public: boolean;
  is_video_pending?: boolean;
  likes: string[];
  major_model_version?: string;
  is_trashed: boolean;
  created_at?: string | number;
  is_source?: boolean;
}

export interface ISongsQuery extends IDBQuery {
  userId?: string;
  isPublic?: boolean;
  isLike?: boolean;
  isRecent?: boolean;
  isTrashed?: boolean;
  search?: string;
  isPopular?: boolean;
}

export enum ERankBy {
  MOST_RELEVANT = 'most_relevant',
  MOST_RECENT = 'most_recent',
  TRENDING_NOW = 'trending',
}

export interface ISearchSong {
  songIds?: string[];
  search?: string;
  rankBy?: ERankBy;
}

export interface ISongsFilter {
  search?: string;
  source?: boolean;
  is_public?: boolean;
  is_like?: boolean;
  is_popular?: boolean;
  rank_by?: ERankBy;
  song_ids?: string[];
  sync?: boolean;
  recent?: boolean;
  per_page?: number;
  version?: string | number;
}

export interface ISongUpdate {
  title?: string;
  image_url?: string;
  metadata?: ISongMeta;
  is_public?: boolean;
  is_trashed?: boolean;
  play_count?: number | any;
  like_count?: number | unknown;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  timestamp?: number;
  likes?: string[] | any;
}
