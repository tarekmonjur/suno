import { IUnsafeObject, TCreateLyrics } from '@/shared/types';
import { sunoError, SunoSDK } from '@/lib/suno/suno';
import { validateSunoAccountRequest } from '@/shared/validations';

export async function getSunoSongs(session_client: string) {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(session_client);
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}

export async function generateLyrics(
  session_client: string,
  payload: TCreateLyrics,
) {
  try {
    await validateSunoAccountRequest({ session_client });
    const suno: SunoSDK = await SunoSDK.authenticate(session_client);
    await suno.generateSongLyrics(payload);
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    if (error instanceof sunoError.SunoError) {
      console.error('SunoError: get suno account credit', message);
    } else {
      console.error('failed get suno account credit', message);
    }
    throw error;
  }
}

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
      console.error('SunoError: get suno accounts', message);
    } else {
      console.error('failed get suno accounts', message);
    }
    console.log('failed get suno accounts', message);
    throw error;
  }
}
