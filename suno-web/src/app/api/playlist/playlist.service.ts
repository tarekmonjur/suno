import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { getSearchSunoPlaylist } from '@/lib/suno/sunoService';
import { Suno } from '@/lib/suno/types/Suno';
import {
  IUnsafeObject,
  IPlaylist,
  ERankBy,
  IPlaylistData,
  IUserProfile,
  ISong,
} from '@/shared/types';
import { formatDate } from '@/shared/utils';
const firebaseAdminInit = FirebaseAdmin.init();
const DB = firebaseAdminInit.getFireStore();
import admin from 'firebase-admin';
import { v7 as uuidv7 } from 'uuid';
import { prepareSongData } from '../songs/songs.service';
import { getSunoAccount } from '@/app/api/suno/suno.service';

/**
 * CREATE PLAYLIST
 // #region Create Playlist
 * @param playlistInfo
 * @returns
 */
export async function createPlaylist(playlistInfo: IPlaylist) {
  try {
    const collection = DB.collection('playlists');
    const uid = uuidv7();
    const playlistData = {
      ...playlistInfo,
      uid: uid,
    };
    const result = await collection.doc(uid).set(playlistData);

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
export async function updatePlaylist(playlistId: string, playlistInfo: any) {
  try {
    const collection = DB.collection('playlists');
    const playlistUpdate = await collection
      .doc(playlistId)
      .update(playlistInfo);
    return playlistUpdate;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update Playlist ERROR: ', message);
    throw error;
  }
}

/**
 // #region UPDATE PLAYLIST WITH FILE
 * @param playlistId 
 * @param playlistInfo 
 * @returns 
 */
export async function updatePlaylistWithFile(
  playlistId: string,
  playlistInfo: IUnsafeObject,
) {
  try {
    const collection = DB.collection('playlists');

    // Checking for image buffer here or not..
    if (playlistInfo?.image) {
      const storage = firebaseAdminInit.getStorage();
      const bucket = storage.bucket();
      const fileName = `${playlistId}-${Date.now()}`;
      const fileUpload = bucket.file(`playlist-images/${fileName}`);

      // Ensure image is a Buffer
      const imageBuffer = playlistInfo.image as Buffer;
      // Upload the file
      await fileUpload.save(imageBuffer, {
        contentType: 'image/jpeg',
      });

      await fileUpload.makePublic();
      const imagePubilicUrl = `https://storage.googleapis.com/${bucket.name}/${fileUpload.name}`;

      playlistInfo.image_url = imagePubilicUrl;
      delete playlistInfo.image;
    }

    const playlistUpdate = await collection
      .doc(playlistId)
      .update(playlistInfo);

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

    if (playlist?.user_id) {
      const userCollection = DB.collection('profiles');
      const userResult = await userCollection.doc(playlist?.user_id).get();
      const user = userResult.data();
      playlist.author_name = user?.displayName;
    }

    // ISO Date to Local and formated desired way..
    if (playlist?.createdAt) {
      playlist.createdAt = formatDate(playlist.createdAt);
    }

    if (playlist && playlist?.songs?.length > 0) {
      // it will remove the duplicates..
      const songIds = Array.from(new Set(playlist?.songs)) as string[];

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
 // #region Songs Details to Playlist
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

// region PREPARE PLAYLIST
export function preparePlaylistData(
  sunoPlaylist: Suno.IPlaylist,
  playlist: IPlaylist,
  user?: IUserProfile,
) {
  return {
    id: sunoPlaylist?.id ?? playlist?.id,
    user_id: user?.uid ?? playlist?.user_id,
    image_url: sunoPlaylist?.image_url ?? playlist?.image_url,
    name: sunoPlaylist?.name ?? playlist?.name,
    description: sunoPlaylist?.description ?? playlist?.description,
    author: {
      display_name:
        user?.displayName ??
        sunoPlaylist?.user_display_name ??
        playlist?.author?.display_name,
      avatar_image_url:
        user?.photoUrl ?? sunoPlaylist?.user_avatar_image_url ?? '',
      user_name: user?.userName ?? playlist?.author?.display_name ?? '',
    },
    is_trashed: playlist?.is_trashed ?? false,
    is_public: sunoPlaylist?.is_public ?? playlist?.is_public ?? false,
    like_count: sunoPlaylist?.upvote_count ?? playlist?.like_count ?? 0,
    play_count: sunoPlaylist?.play_count ?? playlist?.play_count ?? 0,
    createdAt: playlist?.createdAt ?? new Date().toISOString(),
  } as IPlaylistData;
}

// region PREPARE PLAYLIST
export function prepareSunoPlaylist(playlists: Suno.IPlaylist[]) {
  let data: IPlaylistData[] = [];
  if (playlists?.length) {
    data = playlists.map((playlist: Suno.IPlaylist) => {
      const playlistData = preparePlaylistData(playlist, {} as IPlaylist);
      if (
        Array.isArray(playlist?.playlist_clips) &&
        playlist?.playlist_clips?.length
      ) {
        playlistData.songs = playlist.playlist_clips.map(
          (clip: IUnsafeObject) => {
            return prepareSongData(clip.clip as Suno.TClip, {} as ISong);
          },
        );
      }
      return playlistData;
    });
  }
  return data;
}

// region GET SUNO PLAYLIST
export async function getPlaylistFromSuno({
  search,
  rankBy,
}: {
  search: string;
  rankBy: ERankBy;
}) {
  try {
    const sunoAccount = await getSunoAccount();
    const sunoPlaylist = await getSearchSunoPlaylist(
      search,
      rankBy,
      sunoAccount,
    );
    const playlistData: IPlaylistData[] = prepareSunoPlaylist(sunoPlaylist);
    return playlistData;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('get suno songs error:', message);
    throw error;
  }
}
