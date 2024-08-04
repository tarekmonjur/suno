import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfile } from '../user/user.service';
import { IPlaylist } from '@/shared/types';
import * as playlistService from '@/app/api/playlist/playlist.service';

/**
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
      createdAt: new Date().getDate(),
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
 // #region GET - api/playlist
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfile(authData?.uid);
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 // #region PUT - api/playlist
 * @param _request 
 * @returns 
 */
export async function PUT(request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfile(authData?.uid);
    const requestBody = await request.json();
    const updatedPlaylist = await playlistService.updatePlaylist();
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
