import {
  ISunoAccount,
  IUnsafeObject,
  TCreateLyrics,
  TCreateSong,
  ERankBy,
} from '@/shared/types';
import { sunoError, SunoSDK } from '@/lib/suno/suno';
import { validateSunoAccountRequest } from '@/shared/validations';
import { getSunoAccountCredit, updateSunoAccount } from '@/lib/suno/account';
import { Suno } from './types/Suno';

// region Generate Lyrics
export async function generateLyrics(
  sunoAccount: ISunoAccount,
  payload: TCreateLyrics,
) {
  try {
    await validateSunoAccountRequest({
      session_client: sunoAccount?.session_client,
    });
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );
    await updateSunoAccount(sunoAccount, { job: true });
    const result = await suno.generateSongLyrics(payload);
    await updateSunoAccount(sunoAccount, { job: false });
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: failed generate lyrics', message);
    } else {
      console.error('failed generate lyrics', message);
    }
    throw error;
  }
}

// region Get Lyrics
export async function getLyrics(session_client: string, id: string) {
  try {
    await validateSunoAccountRequest({ session_client });
    const suno: SunoSDK = await SunoSDK.authenticate(session_client);
    return await new Promise((resolve, reject) => {
      const intervalId = setInterval(async () => {
        try {
          const result = await suno.getSongLyrics(id);
          if (result?.status === 'complete') {
            clearInterval(intervalId);
            resolve(result);
          }
        } catch (error) {
          reject(error);
        }
      }, 5_000);
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: get song lyrics', message);
    } else {
      console.error('failed get song lyrics', message);
    }
    throw error;
  }
}

// region Get Styles
export async function getStyles(session_client: string) {
  try {
    await validateSunoAccountRequest({ session_client });
    const suno: SunoSDK = await SunoSDK.authenticate(session_client);

    const result = await suno.getStyles();
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}

// region Get Songs
export async function getSunoSongs(sunoAccount: ISunoAccount, Ids: string[]) {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );

    const result = await suno.getFeed(...Ids);
    return (result?.clips ?? []) as Suno.TClip[];
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}

// region Search Songs
export async function getSearchSunoSongs(
  sunoAccount: ISunoAccount,
  search?: string,
  rankBy?: ERankBy | Suno.TRankBy,
) {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );

    const result = await suno.getSongSearch(search, rankBy as Suno.TRankBy);
    return (result?.result ?? []) as Suno.TClip[];
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}

// region Generate Song
export async function generateSong(
  sunoAccount: ISunoAccount,
  payload: TCreateSong,
) {
  try {
    await validateSunoAccountRequest({
      session_client: sunoAccount?.session_client,
    });
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );
    await updateSunoAccount(sunoAccount, { job: true });
    const result = await suno.generateSong(payload);
    const { sunoPackage } = await getSunoAccountCredit(
      sunoAccount.session_client,
      suno,
    );
    sunoAccount.credit_remain = sunoPackage.credits_left;
    await updateSunoAccount(sunoAccount, { credit: true });
    return (result?.clips ?? []) as Suno.TClip[];
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: failed generate song', message);
    } else {
      console.error('failed generate song', message);
    }
    throw error;
  }
}

// region Generate Full Song
export async function generateFullSong(
  sunoAccount: ISunoAccount,
  songId: string,
) {
  try {
    await validateSunoAccountRequest({
      session_client: sunoAccount?.session_client,
    });
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );
    await updateSunoAccount(sunoAccount, { job: true });
    const result = await suno.generateFullSong(songId);
    return (result ?? {}) as Suno.TClip;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: failed generate song', message);
    } else {
      console.error('failed generate song', message);
    }
    throw error;
  }
}

// region Get Generated Songs
export async function getGeneratedSongs(
  sunoAccount: ISunoAccount,
  Ids: string[],
) {
  try {
    await validateSunoAccountRequest({
      session_client: sunoAccount?.session_client,
    });
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccount?.session_client,
      sunoAccount?.account_id,
    );
    return await new Promise((resolve, reject) => {
      const intervalId = setInterval(async () => {
        try {
          const result = (await suno.getFeed(...Ids))?.clips || [];
          let totalSongs = 0;
          let totalCompleteSongs = 0;
          if (Array.isArray(result) && result.length) {
            totalSongs = result.length;
            result.forEach((song) => {
              if (song?.status === 'complete') {
                totalCompleteSongs = totalCompleteSongs + 1;
              }
            });
            if (totalSongs === totalCompleteSongs) {
              await updateSunoAccount(sunoAccount, { job: false });
              clearInterval(intervalId);
              resolve(result);
            }
          } else {
            clearInterval(intervalId);
            resolve(result);
          }
        } catch (error) {
          reject(error);
        }
      }, 2_000);
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: get generated song', error);
    } else {
      console.error('failed get generated song', message);
    }
    throw error;
  }
}

// region Search Playlist
export async function getSearchSunoPlaylist(
  search?: string,
  rankBy?: ERankBy | Suno.TRankBy,
  sunoAccount?: ISunoAccount,
) {
  try {
    let playlist = [];
    if (search || rankBy) {
      await validateSunoAccountRequest({
        session_client: sunoAccount?.session_client,
      });
      const suno: SunoSDK = await SunoSDK.authenticate(
        sunoAccount?.session_client as string,
        sunoAccount?.account_id,
      );
      playlist = await suno.getPlaylistSearch(search, rankBy as Suno.TRankBy);
    } else {
      const suno: SunoSDK = SunoSDK.init();
      playlist = await suno.getTrendingPlaylist();
    }

    return (playlist ?? []) as Suno.IPlaylist[];
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno playlist', message);
    throw error;
  }
}

// region Get Playlist
export async function getSunoPlaylist(playlistId: string) {
  try {
    const suno: SunoSDK = SunoSDK.init();
    const playlist = await suno.getPlaylist(playlistId);

    return (playlist ?? {}) as Suno.IPlaylist;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno playlist', message);
    throw error;
  }
}
