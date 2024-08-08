export interface ISongMeta {
  tags?: string;
  prompt: string;
  gpt_description_prompt?: string;
  audio_prompt_id?: string;
  duration: string | number;
  error_type?: string;
  error_message?: string;
}

export interface ISong {
  id: string;
  user_id: string;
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
  likes?: string[];
  playlist?: string[];
  major_model_version?: string;
  is_trashed: boolean;
  created_at?: string | number;
}
