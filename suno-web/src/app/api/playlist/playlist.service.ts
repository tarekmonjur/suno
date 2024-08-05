import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject, IPlaylist, IPlaylistUpdate } from '@/shared/types';

/**
 * CREATE PLAYLIST
 // #region Create Playlist
 * @param playlistInfo
 * @returns
 */
export async function createPlaylist(playlistInfo: IPlaylist) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = firestore.collection('playlists').add(playlistInfo);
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
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = firestore
      .collection('playlists')
      .where('user_id', '==', userId)
      .get();
    return result;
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
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = firestore
      .collection('playlists')
      .doc(playlistId)
      .update(playlistInfo as IUnsafeObject);
    return result;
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
  const firebase = FirebaseAdmin.init();

  try {
    const firestore = firebase.getFireStore();
    const result = firestore.collection('playlists').doc(playlistId).get();
    console.log('RESULT -- ', result);
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Details Playlist ERROR: ', message);
    throw error;
  }
}
