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
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}
