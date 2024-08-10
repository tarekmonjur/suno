import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject, IPlaylist, IPlaylistUpdate } from '@/shared/types';
import { formatDate } from '@/shared/utils';
const firebaseAdminInit = FirebaseAdmin.init();
const DB = firebaseAdminInit.getFireStore();
import admin from 'firebase-admin';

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
    const playlistCollection = DB.collection('playlists');
    const result = await playlistCollection.doc(playlistId).get();
    const playlist = result.data();

    // ISO Date to Local and formated desired way..
    if (playlist?.createdAt) {
      playlist.createdAt = formatDate(playlist.createdAt);
    }

    if (playlist?.songs && playlist?.songs?.length) {
      // Fetch song IDs from the playlist's sub-collection..
      const songsCollection = await playlistCollection
        .doc(playlistId)
        .collection('songs')
        .get();

      // Fetch song details for each song ID..
      // Also it will remove the duplicates..
      const songIds = Array.from(
        new Set(songsCollection.docs.map((doc) => doc.data().song_id)),
      );

      // Fetch song details from the songs collection..
      const songs = await getPlaylistSongsByIds(songIds);

      // Update the playlist object with the fetched songs details..
      playlist.songs = songs;
    }

    return playlist;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Details Playlist ERROR: ', message);
    throw error;
  }
}

/**
 * GET SONG DETAILS BY IDS
 // #region Get Songs By Ids
 * @param songIds 
 * @returns 
 */
const getPlaylistSongsByIds = async (songIds: string[]) => {
  // Fetch song details using the song IDs..
  const songCollection = DB.collection('songs');
  const songPromises = songIds.map((songId) =>
    songCollection.doc(songId).get(),
  );
  const songDetails = await Promise.all(songPromises);

  // Map the fetched songs details to the playlist object..
  const songs = songDetails.map((songDoc) => songDoc.data());
  return songs;
};

/**
 // #region ADD SONGS TO PLAYLIST
 * Adding Songs to Playlist
 */
export async function addSongToPlaylist(playlistId: string, songId: string) {
  try {
    const playlistRef = DB.collection('playlists').doc(playlistId);

    // Use arrayUnion to add the songId to the songs array
    // Add the songId to the songs array, using arrayUnion to avoid duplicates
    await playlistRef.update({
      songs: admin.firestore.FieldValue.arrayUnion(songId),
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Add Songs to Playlist ERROR: ', message);
    throw error;
  }
}
