import fbAdmin from 'firebase-admin';
import { FirebaseAdmin } from '@/lib/firebase';
import { v7 as uuidv7 } from 'uuid';
import {
  ISongsQuery,
  ISong,
  ISearchSong,
  ISongUpdate,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';
import { Suno } from '@/lib/suno/types/Suno';
import { getProfile } from '@/app/api/user/user.service';
import { getSunoAccount } from '@/app/api/suno/suno.service';
import { getSearchSunoSongs, getSunoSongs } from '@/lib/suno/sunoService';
import { CustomError } from '@/shared/validations';

// region Prepare Song Data
export function prepareSongData(
  song: Suno.TClip,
  songData: ISong,
  user?: IUserProfile,
) {
  const { upvote_count: like_count } = song as unknown as any;
  const songDoc: ISong = {
    id: song?.id ?? songData?.id,
    user_id: user?.uid ?? songData?.user_id ?? song?.user_id,
    author: {
      display_name: user?.displayName ?? song?.display_name ?? '',
      avatar_image_url: user?.photoUrl ?? song?.avatar_image_url ?? '',
      user_name: user?.userName ?? '',
    },
    audio_url: song?.audio_url ?? '',
    video_url: song?.video_url ?? '',
    image_url: song?.image_url ?? songData?.image_url ?? '',
    image_large_url: song?.image_large_url ?? songData?.image_large_url ?? '',
    title: songData?.title ?? song?.title ?? '',
    status: song?.status,
    metadata: {
      tags: song?.metadata?.tags ?? '',
      prompt: song?.metadata?.prompt ?? '',
      gpt_description_prompt: song?.metadata?.gpt_description_prompt ?? '',
      audio_prompt_id: song?.metadata?.audio_prompt_id ?? '',
      duration: song?.metadata?.duration ?? 0,
      error_type: song?.metadata?.error_type ?? '',
      error_message: song?.metadata?.error_message ?? '',
      history: JSON.stringify(song?.metadata?.history) ?? '',
      concat_history: JSON.stringify(song?.metadata?.concat_history) ?? '',
      type: song?.metadata?.type ?? '',
    },
    play_count: songData?.play_count ?? song?.play_count ?? 0,
    like_count: songData?.play_count ?? like_count ?? 0,
    likes: songData?.likes || [],
    is_public: songData?.is_public ?? song?.is_public ?? false,
    is_video_pending: song?.is_video_pending ?? false,
    major_model_version:
      song?.major_model_version ?? songData?.major_model_version ?? '',
    is_trashed: false,
    created_at: new Date().toISOString(),
  };
  return songDoc;
}

// region Upsert Song Data
export async function upsertSunoSongs(uid: string, songs: Suno.TClip[]) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();
    const batch = firestore.batch();

    const songIds: string[] = [];
    const data: ISong[] = [];
    const user = await getProfile(uid);

    for (const song of songs) {
      const songId = String(song?.id ?? uuidv7());
      const docRef = firestore
        .collection(firebase.collections.songs)
        .doc(songId);
      const songData = ((await docRef.get()).data() ?? { id: songId }) as ISong;

      if (songData?.user_id && songData?.user_id != uid) {
        continue;
      }

      const songDoc = prepareSongData(song, songData, user);
      songIds.push(songDoc?.id);
      data.push(songDoc);
      batch.set(docRef, songDoc, { merge: true });
    }
    await batch.commit();

    return { ids: songIds, data };
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Create/Update songs error:', message);
    throw error;
  }
}

// region Prepare Song for Suno
export function prepareSunoSongs(songs: Suno.TClip[]) {
  let data: ISong[] = [];
  if (songs?.length) {
    data = songs.map((song: Suno.TClip) => {
      return { ...prepareSongData(song, {} as ISong), is_source: true };
    });
  }
  return data;
}

// region Get Songs
export async function getSongs(condition?: ISongsQuery) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    let docRef: any = firestore.collection(firebase.collections.songs);

    if (condition?.userId) {
      docRef = docRef.where('user_id', '==', condition?.userId);
    }

    if (condition?.search) {
      docRef = docRef
        .where('title', '>=', condition?.search)
        .where('title', '<=', condition?.search + '\uf8ff');
    }

    if (condition?.isPublic === true || condition?.isPublic === false) {
      docRef = docRef.where('is_public', '==', condition?.isPublic);
    }

    if (condition?.isTrashed === true || condition?.isTrashed === false) {
      docRef = docRef.where('is_trashed', '==', condition?.isTrashed);
    }

    if (condition?.isLike) {
      docRef = docRef.where('like_count', '>', 0);
    }

    if (Array.isArray(condition?.where) && condition?.where?.length) {
      for (const where of condition.where) {
        docRef = docRef.where(where?.field, where?.operator, where?.value);
      }
    }

    if (Array.isArray(condition?.orderBy) && condition?.orderBy?.length) {
      for (const orderBy of condition.orderBy) {
        docRef = docRef.orderBy(orderBy?.field, orderBy?.order);
      }
    }

    if (condition?.isRecent) {
      docRef = docRef.orderBy('created_at', 'desc');
    }

    if (condition?.isPopular) {
      docRef = docRef.orderBy('like_count', 'desc');
      docRef = docRef.orderBy('play_count', 'desc');
    }

    if (condition?.limit) {
      docRef = docRef.limit(condition?.limit);
    }

    const results = (await docRef.get()).docs;
    const songs: ISong[] = results.map(
      (songDoc: any) => songDoc.data() as ISong,
    );

    return songs;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('get songs error:', message);
    throw error;
  }
}

// region Suno Songs
export async function getSongsFromSuno({
  songIds,
  search,
  rankBy,
}: ISearchSong) {
  try {
    const sunoAccount = await getSunoAccount();
    let sunoSongs;

    if (songIds && songIds?.length) {
      sunoSongs = await getSunoSongs(sunoAccount, songIds);
    } else if (search || rankBy) {
      sunoSongs = await getSearchSunoSongs(sunoAccount, search, rankBy);
    } else {
      return [] as ISong[];
    }

    const songsData: ISong[] = prepareSunoSongs(sunoSongs);
    return songsData;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('get suno songs error:', message);
    throw error;
  }
}

/**
 * GET SONG DETAILS
 * @description get song details from firestore
 * @param songId
 * @returns
 */
// #region Song Details
export async function getSongDetails(songId: string, userId: string) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();
    try {
      const docRef = firestore
        .collection(firebase.collections.songs)
        .doc(songId);
      const songDoc = (await docRef.get()).data() as ISong;

      if (
        (!userId && songDoc?.is_public === false) ||
        (userId &&
          songDoc?.user_id !== userId &&
          songDoc?.is_public === false) ||
        songDoc?.is_trashed === true
      ) {
        return null;
      }

      return songDoc;
    } catch (error) {
      const { message } = error as unknown as IUnsafeObject;
      console.error(message);
      throw new CustomError('Invalid Song ID', {
        message: 'Song id does not found in record',
      });
    }
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('get song details error:', message);
    throw error;
  }
}

/**
 // #region UPLOAD SONG
 * @param songId 
 * @param Payload 
 * @returns 
 */
export async function createSongWithFile(
  userId: string,
  payload: {
    title: string;
    audio: Buffer;
  },
) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    if (payload.title && payload?.audio) {
      const songId = uuidv7();
      const fileName = `${songId}-${Date.now()}`;
      const audioUrl = await firebase.storeFile({
        folderName: 'songs',
        fileName,
        file: payload.audio,
        type: 'audio/mp3',
      });

      const user = (
        await firestore
          .collection(firebase.collections.profiles)
          .doc(userId)
          .get()
      ).data() as IUserProfile;
      const songData = prepareSongData(
        {
          id: songId,
          title: payload.title,
          audio_url: audioUrl,
          status: 'complete',
        } as Suno.TClip,
        {} as any,
        user,
      );
      firestore
        .collection(firebase.collections.songs)
        .doc(songId)
        .create(songData);
      return songData;
    } else {
      throw new Error('Title/File is required');
    }
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update song error: ', message);
    throw error;
  }
}

/**
 // #region UPDATE SONG WITH FILE
 * @param songId 
 * @param Payload 
 * @returns 
 */
export async function updateSongWithFile(
  songId: string,
  payload: IUnsafeObject,
  userId: string,
) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    if (payload?.image) {
      const fileName = `${songId}-${Date.now()}`;
      const imageBuffer = payload.image as Buffer;
      payload.image_url = await firebase.storeFile({
        folderName: 'songs-images',
        fileName,
        file: imageBuffer,
        type: 'image/jpeg',
      });
      delete payload.image;
    }

    const docRef: any = firestore.collection(firebase.collections.songs);
    let result = (await docRef.doc(songId).get()).data();

    if (result?.user_id !== userId) {
      throw new CustomError('Invalid Request', {
        message: 'Song id is invalid',
      });
    }
    result = await docRef.doc(songId).set(payload, { merge: true });

    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update song error: ', message);
    throw error;
  }
}

/**
 // #region UPDATE SONG
 * @param songId
 * @param songInfo 
 * @returns 
 */
export async function updateSong(
  songId: string,
  songInfo: ISongUpdate,
  userId: string,
) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();
    const collection = firestore.collection(firebase.collections.songs);
    const song = (await collection.doc(songId).get()).data() as ISong;

    if (songInfo.play_count) {
      songInfo.play_count = fbAdmin.firestore.FieldValue.increment(1);
      songInfo.updated_at = new Date().toISOString();
    }

    if (song?.user_id === userId && songInfo?.is_trashed) {
      songInfo.timestamp = fbAdmin.firestore.Timestamp.now()
        .toDate()
        .setHours(24 * 7);
      songInfo.deleted_at = new Date().toISOString();
    }

    if (userId && songInfo.like_count === true) {
      songInfo.like_count = fbAdmin.firestore.FieldValue.increment(1);
      songInfo.likes = fbAdmin.firestore.FieldValue.arrayUnion(userId);
      songInfo.updated_at = new Date().toISOString();
    }

    if (userId && songInfo.like_count === false) {
      songInfo.like_count = fbAdmin.firestore.FieldValue.increment(-1);
      songInfo.likes = fbAdmin.firestore.FieldValue.arrayRemove(userId);
      songInfo.updated_at = new Date().toISOString();
    }

    const songUpdate = await collection
      .doc(songId)
      .set(songInfo, { merge: true });
    return songUpdate;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update Song ERROR: ', message);
    throw error;
  }
}
