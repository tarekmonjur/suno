import { IUnsafeObject } from '@/shared/types';

export namespace Suno {
  export type TTokenObjectType = 'token' | 'client' | 'session';
  export type TTokenStatus = 'active' | string;
  export type TClerkAuthResponse = {
    client: null | unknown;
    response: null | {
      created_at: number;
      id: string;
      last_active_session_id: string;
      object: TTokenObjectType;
      sessions: {
        abandon_at: number;
        actor: null | unknown;
        created_at: number;
        expire_at: number;
        id: string;
        last_active_at: number;
        last_active_organization_id: null | string;
        object: TTokenObjectType;
        status: TTokenStatus;
        updated_at: number;

        user: IUnsafeObject<any>;
        public_user_data: IUnsafeObject<any>;
        last_active_token: {
          object: TTokenObjectType;
          jwt: string;
        };
      }[];
      sign_in: null | unknown;
      sign_up: null | unknown;
      updated_at: number;
    };
  };

  export type TClip = {
    id: string;
    video_url: string;
    audio_url: string;
    image_url: null | string;
    image_large_url: null | string;
    display_name: string;
    avatar_image_url: string;
    metadata: {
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
    };
    title: string;
    model_name: string;
    is_public: boolean;
    play_count: number;
    status: 'submitted' | 'queued' | 'streaming' | 'complete';
    created_at: string;
    user_id: string;
    is_video_pending?: boolean;
    major_model_version?: string;
  };

  export type TGenerateResponse = {
    batch_size: number;
    clips: TClip[];
    created_at: string;
    id: string;
    major_model_version: 'v3' | 'v2';
    metadata: unknown;
    status: 'running' | string;
  };

  export type TSearchResult = {
    from_index: number;
    page_size: number;
    result: TClip[];
    total_hits: number;
  };

  export type TSearchResponse = {
    result: {
      [key: string]: TSearchResult;
    };
  };

  export interface ICreditResponse {
    credits_left: number;
    period: any;
    monthly_limit: number;
    monthly_usage: number;
  }

  export type TRankBy = 'most_relevant' | 'most_recent' | 'trending_now';

  export interface IPlaylist {
    id: string;
    image_url: string;
    is_owned: boolean;
    is_public: boolean;
    user_display_name: string;
    user_handle: string;
    user_avatar_image_url: string;
    upvote_count: number;
    dislike_count: number;
    flag_count: number;
    skip_count: number;
    play_count: number;
    playlist_clips: {
      clip: TClip[];
    }[];
    name: string;
    description: string;
    is_discover_playlist: boolean;
  }
}
