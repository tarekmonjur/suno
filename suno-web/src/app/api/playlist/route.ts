import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfile } from '../user/user.service';
import { IPlaylist } from '@/shared/types';
import * as playlistService from '@/app/api/playlist/playlist.service';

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
    // const requestBody = await request.json();
    // const playlistInfo: IPlaylist = requestBody;

    const playlistData: IPlaylist = {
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
 * GET PLAYLIST
 // #region GET - api/playlist
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfile(authData?.uid);
    const playlists = await playlistService.getPlaylists(profile?.uid);
    return PrepareApiResponse.response({
      data: playlists,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE PLAYLIST
 // #region PUT - api/playlist
 * @param _request 
 * @returns 
 */
export async function PUT(request: NextRequest) {
  try {
    await IsAuthenticated();
    // const profile = await getProfile(authData?.uid);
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
    return PrepareApiResponse.errorsResponse(error);
  }
}
