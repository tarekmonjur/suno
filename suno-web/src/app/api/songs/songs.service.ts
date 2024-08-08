import { FirebaseAdmin } from '@/lib/firebase';
import { v7 as uuidv7 } from 'uuid';
import { ISong, IUnsafeObject } from '@/shared/types';

export async function createSong(uid: string, songs: ISong[]) {
  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();
    const batch = firestore.batch();

    const songIds: string[] = [];
    songs.forEach(async (song: ISong) => {
      const songId = String(song?.id ?? uuidv7());
      const docRef = firestore
        .collection(firebase.collections.songs)
        .doc(songId);
      const doc = {
        id: songId,
        user_id: song?.user_id ?? uid,
        audio_url: song?.audio_url,
        video_url: song?.video_url,
        image_url: song?.image_url,
        image_large_url: song?.image_large_url,
        title: song?.title,
        status: song?.status,
        metadata: {
          tags: song?.metadata?.tags,
          prompt: song?.metadata?.prompt,
          gpt_description_prompt: song?.metadata.gpt_description_prompt,
          audio_prompt_id: song?.metadata?.audio_prompt_id,
          duration: song?.metadata?.duration,
          error_type: song?.metadata?.error_type,
          error_message: song?.metadata?.error_message,
        },
        play_count: song?.play_count ?? 0,
        like_count: song?.like_count ?? 0,
        is_public: song?.is_public ?? false,
        is_video_pending: song?.is_video_pending ?? false,
        likes: [],
        playlist: [],
        major_model_version: song?.major_model_version,
        is_trashed: false,
        created_at: new Date().toISOString(),
      };
      songIds.push(doc?.id);
      batch.set(docRef, doc);
    });
    await batch.commit();

    return songIds;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Create user error:', message);
    throw error;
  }
}
