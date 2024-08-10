import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject, IPlaylist, IPlaylistUpdate } from '@/shared/types';
import { formatDate } from '@/shared/utils';
const firebase = FirebaseAdmin.init();
const DB = firebase.getFireStore();

/**
 * CREATE PLAYLIST
 // #region Create Playlist
 * @param playlistInfo
 * @returns
 */
export async function createPlaylist(playlistInfo: IPlaylist) {
  try {
    const collection = DB.collection('playlists');
    const result = await collection.add(playlistInfo);
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Create Playlist ERROR: ', message);
    throw error;
  }
}

/**
 * GET PLAYLISTS
 // #region Get Playlists
 * @param userId 
 * @returns 
 */
export async function getPlaylists(userId: string) {
  try {
    const collection = DB.collection('playlists');
    const result = await collection
      .where('user_id', '==', userId)
      .where('is_trashed', '==', false)
      .orderBy('createdAt', 'desc')
      .get();
    const playlists: any[] = [];

    result.forEach((doc) => {
      playlists.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return playlists;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Get Playlists ERROR: ', message);
    throw error;
  }
}

/**
 // #region UPDATE PLAYLIST
 * @param playlistId 
 * @param playlistInfo 
 * @returns 
 */
export async function updatePlaylist(
  playlistId: string,
  playlistInfo: IPlaylistUpdate,
) {
  try {
    const collection = DB.collection('playlists');
    const playlistUpdate = await collection
      .doc(playlistId)
      .update(playlistInfo as IUnsafeObject);
    return playlistUpdate;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update Playlist ERROR: ', message);
    throw error;
  }
}

/**
 // #region DETAILS PLAYLIST
 * @param playlistId 
 * @returns 
 */
export async function getPlaylistDetails(playlistId: string) {
  try {
    const collection = DB.collection('playlists');
    const result = await collection.doc(playlistId).get();
    const playlist = result.data();

    // ISO Date to Local and formated desired way..
    if (playlist?.createdAt) {
      playlist.createdAt = formatDate(playlist.createdAt);
    }

    return playlist;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Details Playlist ERROR: ', message);
    throw error;
  }
}
