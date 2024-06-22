declare module "Suno" {
  export namespace Suno {
    export type TokenObjectType = "token" | "client" | "session";
    export type TokenStatus = "active" | string;
    export type ClerkAuthResponse = {
      client: null | unknown;
      response: null | {
        created_at: number;
        id: string;
        last_active_session_id: string;
        object: TokenObjectType;
        sessions: {
          abandon_at: number;
          actor: null | unknown;
          created_at: number;
          expire_at: number;
          id: string;
          last_active_at: number;
          last_active_organization_id: null | string;
          object: TokenObjectType;
          status: TokenStatus;
          updated_at: number;

          user: unknown;
          public_user_data: unknown;
          last_active_token: {
            object: TokenObjectType;
            jwt: string;
          };
        }[];
        sign_in: null | unknown;
        sign_up: null | unknown;
        updated_at: number;
      };
    };

    export type Clip = {
      id: string;
      video_url: string;
      audio_url: string;
      image_url: null | string;
      metadata: unknown;
      model_name: string;
      play_count: number;
      status: "submitted" | "queued" | "streaming" | "complete";
      created_at: string;
      user_id: string;
    };

    export type GenerateResponse = {
      batch_size: number;
      clips: Clip[];
      created_at: string;
      id: string;
      major_model_version: "v3" | "v2";
      metadata: unknown;
      status: "running" | string;
    };
  }
}
