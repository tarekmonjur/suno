declare module 'Suno' {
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

          user: unknown;
          public_user_data: unknown;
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
      metadata: unknown;
      model_name: string;
      play_count: number;
      status: 'submitted' | 'queued' | 'streaming' | 'complete';
      created_at: string;
      user_id: string;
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

    export interface ICreditResponse {
      credits_left: number;
      period: any;
      monthly_limit: number;
      monthly_usage: number;
    }
  }
}
