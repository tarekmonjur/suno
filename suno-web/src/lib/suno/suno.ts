import { headers } from 'next/headers';
import EventEmitter from 'node:events';
import type { Suno } from './types/Suno';
import * as undici from 'undici';

import * as Errors from './errors';
import { IUnsafeObject } from '@/shared/types';

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
export class SunoSDK {
  static events = {
    SESSION_INVALIDATED: 'SESSION_INVALIDATED',
    REFRESHED_SESSION_TOKEN: 'REFRESHED_SESSION_TOKEN',
  };
  BASE_URL = 'https://studio-api.suno.ai/api';
  PROD_BASE_URL = 'https://studio-api.prod.suno.com/api';

  static init(token: string = '') {
    return new SunoSDK(token, {} as Suno.TClerkAuthResponse);
  }

  /**
   * Create and authenticate a Suno session
   * @param token
   * @param timestamp
   * @param proxy `http://username:password@domain:port`
   */
  static async authenticate(
    token: string,
    sid?: string,
    timestamp?: string,
    proxy?: string | undici.ProxyAgent,
  ) {
    // Proxy agent
    const proxyAgent = proxy
      ? typeof proxy === 'string'
        ? new undici.ProxyAgent(proxy)
        : proxy
      : undefined; // Assume valid proxy agent if not string

    //#region Perform clerk auth request
    async function performInitialClerkAuthentication() {
      // Build cookie string
      const cookieObject = {
        __client: token,
        ...(timestamp ? { __client_uat: timestamp } : {}),
      };

      // Execute request
      const res = await undici.fetch(
        'https://clerk.suno.com/v1/client?_clerk_js_version=4.72.0-snapshot.vc141245',
        {
          headers: {
            accept: '*/*',
            'accept-language': 'en-US,en;q=0.5',
            'cache-control': 'no-cache',
            pragma: 'no-cache',
            'sec-ch-ua':
              '"Google Chrome";v="123", "Not:A-Brand";v="8", "Chromium";v="123"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-site',
            cookie: Object.entries(cookieObject)
              .map((kv) => kv.join('='))
              .join('; '),
            Referer: 'https://suno.com/',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'user-agent': USER_AGENT,
          },
          body: null,
          method: 'GET',

          // Proxy
          dispatcher: proxyAgent,
        },
      );

      // Validate response status
      if (!res.ok) throw new Error('Non-ok response');

      // Get result
      const data: Suno.TClerkAuthResponse =
        (await res.json()) as Suno.TClerkAuthResponse;

      // Return
      return data;
    }
    //#endregion

    const clerkAuthResponse = await performInitialClerkAuthentication();

    // Create Suno instance
    const suno = new SunoSDK(token, clerkAuthResponse, timestamp, proxyAgent);

    // Check if an active session was found!
    const session = suno.session;
    // Ensure that we found an active (not expired) session
    if (!session) {
      throw new Errors.SessionError('Auth: No active sessions found', { sid });
    }

    return suno;
  }

  //#region fetch
  private async fetch(
    url: undici.RequestInfo,
    opts: undici.RequestInit = {},
    extra?: { isRefreshingToken: boolean },
  ) {
    // Declare internal url/opts
    const _url = url;
    const _opts = { ...(opts ?? {}) };

    // TODO: Add user-agent
    _opts.headers = {
      'user-agent': USER_AGENT,
      ...(_opts.headers ?? {}),
    };

    // TODO: Implement proxy usage
    const controller = new AbortController();
    _opts.signal = controller.signal;
    _opts.dispatcher =
      this.proxyAgent ??
      new undici.Agent({
        connectTimeout: 300_000,
      });

    //#region Session handling
    if (!extra?.isRefreshingToken) {
      let session = this.session;

      // Ensure that we found an active (not expired) session
      if (!session) {
        throw new Errors.SessionError(
          'No active sessions found',
          this.authResponse,
        );
      }

      // Check if "last_active_token.jwt" has expired
      const lastActiveTokenJWT = JSON.parse(
        Buffer.from(
          session.last_active_token.jwt.split('.')[1],
          'base64',
        ).toString(),
      );
      const isTokenExpired =
        Date.now() + 10_000 >= lastActiveTokenJWT.exp * 1000; // Refresh 10s before expiry

      // Check if expired
      if (isTokenExpired) {
        // Log!
        //console.info("Session token has expired, refreshing...");

        // Refresh if expired
        const sessionData: any = await this.refreshSession();
        if (sessionData?.jwt && sessionData?.object) session = this.session;
      }

      // TODO: Implement session token injection
      _opts.headers = {
        authorization: `Bearer ${session?.last_active_token?.jwt}`,
        ...(_opts.headers ?? {}),
      };
    }
    //#endregion

    console.log('making request to suno', {
      url: _url,
      method: _opts?.method,
      headers: _opts?.headers,
      body: _opts?.body
    });
    // Execute
    const res = await undici.fetch(_url, _opts);

    // Return
    return res;
  }
  //#endregion

  //#region Session
  private refreshPromise?: Promise<undici.Response>;
  private async refreshSession() {
    // If refresh promise is set, wait for it!
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    try {
      // Refresh session token :)
      // Get current session id
      const sessionId = this.session?.id;

      // Build cookie string
      const cookieObject = {
        __client: this.token,
        ...(this.timestamp ? { __client_uat: this.timestamp } : {}),
      };

      // Request tokens
      this.refreshPromise = this.fetch(
        `https://clerk.suno.com/v1/client/sessions/${sessionId}/tokens?_clerk_js_version=4.72.4`,
        {
          headers: {
            accept: '*/*',
            'accept-language': 'en-US,en;q=0.5',
            'cache-control': 'no-cache',
            'content-type': 'application/x-www-form-urlencoded',
            pragma: 'no-cache',
            priority: 'u=1, i',
            'sec-ch-ua':
              '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-site',
            cookie: Object.entries(cookieObject)
              .map((kv) => kv.join('='))
              .join('; '),
            Referer: 'https://suno.com/',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'user-agent': USER_AGENT,
          },
          body: '',
          method: 'POST',
        },
        { isRefreshingToken: true },
      );
      const res = await this.refreshPromise;

      // Validate response status
      if (!res.ok)
        throw new Errors.SessionError(
          'Non-ok response when refreshing session-tokens',
          res,
        );

      // Extract data
      const data = (await res.json()) as {
        object: Suno.TTokenObjectType;
        jwt: string;
      };

      // Update session token!
      if (this.session) this.session.last_active_token = data;

      // Success!
      // Fire refreshed session token event
      this.emitter.emit(SunoSDK.events.REFRESHED_SESSION_TOKEN);
      return data;
    } catch (err) {
      // We might want to fire some "session invalidated" event
      console.warn("An error occured when calling 'refreshSession'!", err);

      // Fire session invalidated event
      this.emitter.emit(SunoSDK.events.SESSION_INVALIDATED, err);
    } finally {
      // Unset promise
      this.refreshPromise = undefined;
    }
  }

  //#endregion

  //#region Events
  emitter: EventEmitter;
  //#endregion

  //#region Constructor
  token: string;
  timestamp?: string;

  authResponse: Suno.TClerkAuthResponse;
  proxyAgent: undici.ProxyAgent | undefined;

  private constructor(
    token: string,
    authResponse: Suno.TClerkAuthResponse,
    timestamp?: string,
    proxyAgent?: undici.ProxyAgent,
  ) {
    this.emitter = new EventEmitter();

    this.token = token;
    this.timestamp = timestamp;

    if (!authResponse) throw new Error('Failed creating Suno instance.');
    this.authResponse = authResponse;
    this.proxyAgent = proxyAgent;
  }

  get session() {
    return this.authResponse.response?.sessions
      .filter((v) => v?.status !== 'expired')
      .find((v) => v);
  }
  //#endregion

  /**
   // region Generate Songs 
   * Start generating a song
   * @param prompt
   * @param model
   * @param make_instrumental
   */
  async generateSong(
    payload: IUnsafeObject,
    generation_type = 'TEXT',
    model: 'chirp-v3-0' | 'chirp-v2-xxl-alpha' | 'chirp-v3-5' = 'chirp-v3-5',
    make_instrumental = false,
  ) {
    const payloadBody = {
      generation_type,
      gpt_description_prompt: !payload?.title && !payload?.tags ? prompt : '',
      mv: model,
      title: payload?.title || '',
      prompt: payload?.title || payload?.tags ? (payload?.prompt ?? '') : '',
      tags: payload?.tags ?? '',
      make_instrumental: make_instrumental,
      token: this.session?.last_active_token.jwt
    } as IUnsafeObject;

    if (payload?.extend) {
      payloadBody.task = 'extend';
      payloadBody.continue_clip_id = payload.continue_clip_id;
      payloadBody.continue_at = payload.continue_at;
    }

    const res = await this.fetch(`${this.PROD_BASE_URL}/generate/v2/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        'content-type': 'text/plain;charset=UTF-8',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: JSON.stringify(payloadBody),
      method: 'POST',
    });

    // If non-ok, throw custom errors
    if (!res.ok) {
      switch (res.status) {
        case 429:
          throw new Errors.RatelimitError();
        case 402:
          throw new Errors.InsufficientCreditsError();
        case 503:
          throw new Errors.ElevatedUsageError();
        default:
          console.log(res.statusText);
          throw new Errors.UnknownError(res.status, res.statusText);
      }
    }

    const result: Suno.TGenerateResponse =
      (await res.json()) as Suno.TGenerateResponse;
    return result;
  }

  /**
   // region Generate Full Song
   * Start generating a song
   * @param prompt
   * @param model
   * @param make_instrumental
   */
  async generateFullSong(songId: string) {
    const payloadBody = {
      clip_id: songId,
      is_infill: false,
    } as IUnsafeObject;

    const res = await this.fetch(`${this.PROD_BASE_URL}/generate/concat/v2/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        'content-type': 'text/plain;charset=UTF-8',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: JSON.stringify(payloadBody),
      method: 'POST',
    });

    // If non-ok, throw custom errors
    if (!res.ok) {
      switch (res.status) {
        case 429:
          throw new Errors.RatelimitError();
        case 402:
          throw new Errors.InsufficientCreditsError();
        case 503:
          throw new Errors.ElevatedUsageError();
        default:
          console.log(res.statusText);
          throw new Errors.UnknownError(res.status);
      }
    }

    const result: Suno.TClip = (await res.json()) as Suno.TClip;
    return result;
  }

  /**
   // region Feed Songs 
   * Get generated song library feed
   */
  async getFeed(...ids: string[]) {
    const query = `${
      Array.isArray(ids) && ids.length > 0
        ? ids.flatMap((v) => v).join('%2C')
        : ''
    }`;

    const res = await this.fetch(
      `${this.PROD_BASE_URL}/feed/v2${query ? `?ids=${query}` : ''}`,
      {
        headers: {
          accept: '*/*',
          'accept-language': 'en-US,en;q=0.5',
          //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
          'cache-control': 'no-cache',
          pragma: 'no-cache',
          priority: 'u=1, i',
          'sec-ch-ua':
            '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          Referer: 'https://suno.com/',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
        body: null,
        method: 'GET',
      },
    );

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to fetch feed', res);

    // Get result
    const result: Suno.TGenerateResponse =
      (await res.json()) as Suno.TGenerateResponse;
    return result;
  }

  /**
   // region GET Styles
  */
  async getStyles() {
    const res = await this.fetch(
      `${this.BASE_URL}/generate/get_recommend_styles/`,
      {
        headers: {
          accept: '*/*',
          'accept-language': 'en-US,en;q=0.5',
          //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
          'cache-control': 'no-cache',
          pragma: 'no-cache',
          priority: 'u=1, i',
          'sec-ch-ua':
            '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          Referer: 'https://suno.com/',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
        body: null,
        method: 'GET',
      },
    );

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to get styles', res);

    // Get result
    const result: Record<string, any> = (await res.json()) as Record<
      string,
      any
    >;

    return result;
  }

  /**
   // region Songs Search
   * Get songs by search
   */
  async getSongSearch(
    search: string = '',
    rankBy: Suno.TRankBy = 'most_relevant',
  ) {
    const searchName = 'public_song' + search;
    const payload = {
      search_queries: [
        {
          from_index: 0,
          name: searchName,
          rank_by: rankBy,
          search_type: 'public_song',
          term: search,
        },
      ],
    };
    const res = await this.fetch(`${this.PROD_BASE_URL}/search/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: JSON.stringify(payload),
      method: 'POST',
    });

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to fetch feed', res);

    // Get result
    const result: Suno.TSearchResponse =
      (await res.json()) as Suno.TSearchResponse;
    return result?.result?.[searchName] as Suno.TSearchResult;
  }

  /**
   // region GET Playlist
   * Get playlist by Id
   */
  async getPlaylist(playlistId: string) {
    const res = await this.fetch(
      `${this.PROD_BASE_URL}/playlist/${playlistId}`,
      {
        headers: {
          accept: '*/*',
          'accept-language': 'en-US,en;q=0.5',
          //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
          'cache-control': 'no-cache',
          pragma: 'no-cache',
          priority: 'u=1, i',
          'sec-ch-ua':
            '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          Referer: 'https://suno.com/',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
        body: null,
        method: 'GET',
      },
      { isRefreshingToken: true },
    );

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to get playlist', res);

    // Get result
    const result: Record<string, any> = (await res.json()) as Record<
      string,
      any
    >;
    return result as Suno.IPlaylist;
  }

  /**
   // region Playlist Search
   * Get playlist by search
   */
  async getPlaylistSearch(
    search: string = '',
    rankBy: Suno.TRankBy = 'most_relevant',
  ) {
    const searchName = 'playlist' + search;
    const payload = {
      search_queries: [
        {
          from_index: 0,
          name: searchName,
          rank_by: rankBy,
          search_type: 'playlist',
          term: search,
        },
      ],
    };
    const res = await this.fetch(`${this.PROD_BASE_URL}/search/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: JSON.stringify(payload),
      method: 'POST',
    });

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to get playlist', res);

    // Get result
    const result: Record<string, any> = (await res.json()) as Record<
      string,
      any
    >;
    return result?.result?.[searchName]?.result as Suno.IPlaylist[];
  }

  /**
   // region Playlist Search
   * Get playlist by search
   */
  async getTrendingPlaylist() {
    const res = await this.fetch(
      `${this.PROD_BASE_URL}/trending/metaplaylist/`,
      {
        headers: {
          accept: '*/*',
          'accept-language': 'en-US,en;q=0.5',
          //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
          'cache-control': 'no-cache',
          pragma: 'no-cache',
          priority: 'u=1, i',
          'sec-ch-ua':
            '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          Referer: 'https://suno.com/',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
        body: null,
        method: 'GET',
      },
      { isRefreshingToken: true },
    );

    // Handle unknown non-ok statuses
    if (!res.ok) throw new Errors.FeedError('Failed to get playlist', res);

    // Get result
    const result: Record<string, any> = (await res.json()) as Record<
      string,
      any
    >;
    return result?.playlists as Suno.IPlaylist[];
  }

  // region Get Credit
  public async getCredits(): Promise<Suno.ICreditResponse> {
    const res = await this.fetch(`${this.PROD_BASE_URL}/billing/info/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: null,
      method: 'GET',
    });

    if (!res.ok) throw new Errors.SunoError('Failed to fetch billing');

    const result = (await res.json()) as unknown as IUnsafeObject;
    // console.log('billing ', result);
    return {
      credits_left: result.total_credits_left as number,
      period: result.period,
      monthly_limit: result.monthly_limit as number,
      monthly_usage: result.monthly_usage as number,
    };
  }

  // region Generate Song Lyrics
  public async generateSongLyrics(payload: {
    prompt?: string;
  }): Promise<IUnsafeObject> {
    const res = await this.fetch(`${this.PROD_BASE_URL}/generate/lyrics/`, {
      headers: {
        accept: '*/*',
        'accept-language': 'en-US,en;q=0.5',
        //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
        'cache-control': 'no-cache',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        Referer: 'https://suno.com/',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      body: JSON.stringify(payload),
      method: 'POST',
    });

    // If non-ok, throw custom errors
    if (!res.ok) {
      switch (res.status) {
        case 429:
          throw new Errors.RatelimitError();
        case 402:
          throw new Errors.InsufficientCreditsError();
        case 503:
          throw new Errors.ElevatedUsageError();
        default:
          throw new Errors.UnknownError(res.status);
      }
    }

    const result = (await res.json()) as unknown as IUnsafeObject;
    console.log('generateSongLyrics ', result);
    return result;
  }

  // region Get Song Lyrics
  public async getSongLyrics(id: string): Promise<IUnsafeObject> {
    const res = await this.fetch(
      `${this.PROD_BASE_URL}/generate/lyrics/${id}`,
      {
        headers: {
          accept: '*/*',
          'accept-language': 'en-US,en;q=0.5',
          //authorization: `Bearer ${this.session?.last_active_token.jwt}`,
          'cache-control': 'no-cache',
          pragma: 'no-cache',
          priority: 'u=1, i',
          'sec-ch-ua':
            '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          Referer: 'https://suno.com/',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
        body: null,
        method: 'GET',
      },
    );

    if (!res.ok) throw new Errors.SunoError('Failed to fetch lyrics');

    const result = (await res.json()) as unknown as IUnsafeObject;
    console.log('getSongLyrics ', result);
    return result;
  }
}

export const sunoError = Errors;
