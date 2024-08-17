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
  ISongsQuery,
} from '@/shared/types';
import { formatDate } from '@/shared/utils';
const firebaseAdminInit = FirebaseAdmin.init();
const DB = firebaseAdminInit.getFireStore();
import admin from 'firebase-admin';
import { prepareSongData } from '../songs/songs.service';
import { getSunoAccount } from '@/app/api/suno/suno.service';

/**
 * CREATE PLAYLIST
 // #region Create Playlist
 * @param playlistInfo
 * @returns
 */
export async function createPlaylist(playlistInfo: IPlaylistData) {
  try {
    const collection = DB.collection(firebaseAdminInit.collections.playlists);
    await collection.doc(playlistInfo?.id).set(playlistInfo);
    return playlistInfo;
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
export async function getPlaylists(userId: string, sortBy: string) {
  try {
    const collection = DB.collection(firebaseAdminInit.collections.playlists);

    let query = collection
      .where('user_id', '==', userId)
      .where('is_trashed', '==', false);

    if (sortBy === 'latest') {
      query = query.orderBy('createdAt', 'desc');
    }

    if (sortBy === 'popular') {
      query = query.orderBy('play_count', 'desc').orderBy('createdAt', 'desc');
    }

    const result = await query.get();

    const playlists: IPlaylistData[] = result.docs.map(
      (doc) => doc.data() as IPlaylistData,
    );
    return playlists;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Get Playlists ERROR: ', message);
    throw error;
  }
}

/**
 * GET PLAYLISTS
 // #region Get Playlists
 * @param userId 
 * @returns 
 */
export async function getPlaylistsWithSongs(condition?: ISongsQuery) {
  try {
    let collection: any = DB.collection(
      firebaseAdminInit.collections.playlists,
    );
    if (condition?.userId) {
      collection = collection.where('user_id', '==', condition?.userId);
    }
    collection = collection.where('songs', '!=', []);
    if (condition?.search) {
      collection = collection
        .where('name', '>=', condition?.search)
        .where('name', '<=', condition?.search + '\uf8ff');
    }
    if (condition?.isPublic === true || condition?.isPublic === false) {
      collection = collection.where('is_public', '==', condition?.isPublic);
    }

    if (condition?.isTrashed === true || condition?.isTrashed === false) {
      collection = collection.where('is_trashed', '==', condition?.isTrashed);
    }

    if (condition?.isLike) {
      collection = collection.where('like_count', '>', 0);
    }

    if (condition?.isRecent) {
      collection = collection.orderBy('createdAt', 'desc');
      if (!condition?.limit) {
        collection = collection.limit(20);
      }
    }

    if (condition?.isPopular) {
      collection = collection.orderBy('like_count', 'desc');
      collection = collection.orderBy('play_count', 'desc');
      if (!condition?.limit) {
        collection = collection.limit(20);
      }
    }

    if (condition?.limit) {
      collection = collection.limit(condition?.limit);
    }

    const results = (await collection.get()).docs;
    const playlists: IPlaylistData[] = [];
    for (const doc of results) {
      const playlist = doc.data() as IPlaylist;
      if (playlist?.songs && playlist?.songs?.length > 0) {
        const songIds = Array.from(
          new Set(playlist?.songs as string[]),
        ) as string[];
        const songs = (await getPlaylistSongsByIds(songIds)) as ISong[];
        if (songs?.length > 0) {
          playlist.songs = songs;
          playlists.push(playlist as IPlaylistData);
        }
      }
    }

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
    const collection = DB.collection(firebaseAdminInit.collections.playlists);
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
    const collection = DB.collection(firebaseAdminInit.collections.playlists);

    if (playlistInfo?.image) {
      const fileName = `${playlistId}-${Date.now()}`;
      const imageBuffer = playlistInfo.image as Buffer;
      playlistInfo.image_url = await firebaseAdminInit.storeFile({
        folderName: 'playlist-images',
        fileName,
        file: imageBuffer,
        type: 'image/jpeg',
      });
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
export async function getPlaylistDetails(playlistId: string, userId?: string) {
  try {
    const playlistCollection = DB.collection(
      firebaseAdminInit.collections.playlists,
    );
    const result = await playlistCollection.doc(playlistId).get();
    const playlist = result.data() as IPlaylist;

    if (
      (!userId && playlist?.is_public === false) ||
      (userId &&
        playlist?.user_id !== userId &&
        playlist?.is_public === false) ||
      playlist?.is_trashed === true
    ) {
      return null;
    }

    // ISO Date to Local and formated desired way..
    if (playlist?.createdAt) {
      playlist.createdAt = formatDate(playlist.createdAt);
    }

    if (playlist?.songs && playlist?.songs?.length > 0) {
      // it will remove the duplicates..
      const songIds = Array.from(
        new Set(playlist?.songs as string[]),
      ) as string[];
      // Fetch song details from the songs collection..
      const songs = (await getPlaylistSongsByIds(songIds)) as ISong[];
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
  const songCollection = DB.collection(firebaseAdminInit.collections.songs);
  const docs = (
    await songCollection
      .where('id', 'in', songIds)
      .where('is_trashed', '==', false)
      .get()
  ).docs;
  const songs = docs.map((songDoc) => songDoc.data());
  return songs;
};

/**
 // #region ADD SONG TO PLAYLIST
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

/**
 // #region REMOVE SONGS FROM PLAYLIST
 * Removing Songs from Playlist
 * @param playlistId 
 * @param songId 
 */
export async function removeSongFromPlaylist(
  playlistId: string,
  songId: string,
) {
  try {
    const playlistRef = DB.collection('playlists').doc(playlistId);

    // Use arrayRemove to remove the songId from the songs array
    // Remove the songId from the songs array, using arrayRemove to remove only the specified songId
    await playlistRef.update({
      songs: admin.firestore.FieldValue.arrayRemove(songId),
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Remove Songs from Playlist ERROR: ', message);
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
    likes: [],
    songs: [],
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
      const playlistData = {
        ...preparePlaylistData(playlist, {} as IPlaylist),
        is_source: true,
      };
      if (
        Array.isArray(playlist?.playlist_clips) &&
        playlist?.playlist_clips?.length
      ) {
        playlistData.songs = playlist.playlist_clips.map(
          (clip: IUnsafeObject) => {
            return {
              ...prepareSongData(clip.clip as Suno.TClip, {} as ISong),
              is_source: true,
            };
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
