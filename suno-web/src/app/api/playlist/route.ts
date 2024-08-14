import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfile } from '../user/user.service';
import {
  ERankBy,
  IApiResponseMetadata,
  IPlaylist,
  ISongsQuery,
} from '@/shared/types';
import * as playlistService from '@/app/api/playlist/playlist.service';
import { v7 as uuidv7 } from 'uuid';

/**
 * PLAYLIST CREATE
 // #region POST - api/playlist
 * @param request 
 * @returns 
 */
export async function POST(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfile(authData?.uid);
    const uid = uuidv7();
    // const requestBody = await request.json();
    // const playlistInfo: IPlaylist = requestBody;

    const playlistData: IPlaylist = {
      id: uid,
      user_id: profile?.uid,
      image_url: '',
      name: 'Untitled',
      description: '',
      is_trashed: false,
      is_public: false,
      likes: [],
      like_count: 0,
      play_count: 0,
      songs: [],
      createdAt: new Date().toISOString(),
    };

    const playlist = await playlistService.createPlaylist(playlistData);

    return PrepareApiResponse.response({
      data: playlist,
      message: 'Playlist created',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE PLAYLIST WITH FILE
 // #region PUT - api/playlist
 * @param _request 
 * @returns 
 */
export async function PUT(request: NextRequest) {
  try {
    await IsAuthenticated();

    const playlistIdParam = request.nextUrl.searchParams.get(
      'playlist_id',
    ) as string;

    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();

      const file = formData.get('file') as File | null;
      const name = formData.get('name') as string;
      const description = formData.get('description') as string;
      const isPublic = formData.get('is_public') as string;

      const requestBody: {
        name?: string;
        description?: string;
        is_public?: string;
        image?: Buffer;
      } = {
        name,
        description,
        is_public: isPublic,
      };

      let buffer: Buffer | undefined;

      if (file && file instanceof File) {
        // convert file to buffer..
        buffer = Buffer.from(await file.arrayBuffer());
        requestBody.image = buffer;
      }

      const updatedPlaylist = await playlistService.updatePlaylistWithFile(
        playlistIdParam,
        requestBody,
      );

      return PrepareApiResponse.response({
        data: updatedPlaylist,
        message: 'Playlist updated',
      });
    } else {
      throw new Error('Invalid content-type');
    }
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE PLAYLIST DATA
 // #region PATCH - api/playlist
 * @param _request 
 * @returns 
 */
export async function PATCH(request: NextRequest) {
  try {
    await IsAuthenticated();
    const requestBody = await request.json();
    const playlistIdParam = request.nextUrl.searchParams.get(
      'playlist_id',
    ) as string;

    const updatedPlaylist = await playlistService.updatePlaylist(
      playlistIdParam,
      requestBody,
    );

    return PrepareApiResponse.response({
      data: updatedPlaylist,
      message: 'Playlist updated',
    });
  } catch (error) {
    console.log('ERROR: ', error);
  }
}

/**
 * GET PLAYLIST DATA
 // #region GET - api/playlist
 * @param _request 
 * @returns 
 */
export async function GET(request: NextRequest) {
  try {
    const isPublic = request.nextUrl.searchParams.get('is_public') === 'true';
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';
    const search = request.nextUrl.searchParams.get('search') ?? '';
    const rankBy = request.nextUrl.searchParams.get('rank_by') as ERankBy;

    let playlistData: any[] = [];
    const metadata = {
      total: 0,
    } as IApiResponseMetadata;

    if (isSuno !== true) {
      const query: ISongsQuery = {};
      if (isPublic) {
        query.isPublic = isPublic ? true : false;
      }
    }

    if (isSuno === true || (metadata?.total ?? 0) < 10 || rankBy) {
      const sunoPlaylistData = await playlistService.getPlaylistFromSuno({
        search,
        rankBy,
      });
      playlistData = [...playlistData, ...sunoPlaylistData];
      metadata.total = playlistData ? playlistData?.length : 0;
    }

    return PrepareApiResponse.response({
      metadata,
      data: playlistData,
      message: 'Get playlist list',
    });
  } catch (error) {
    console.log('ERROR: ', error);
  }
}
