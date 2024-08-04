import { ISunoAccount, IUnsafeObject, TSunoAccountType } from '@/shared/types';
import { FirebaseAdmin } from '@/lib/firebase';
import { sunoError, SunoSDK } from '@/lib/suno/suno';
import { sunoDefaultAccounts } from './account';

export async function getSunoSongs() {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const sunoAccount = (
      await firestore
        .collection('sunoAccounts')
        .doc(sunoDefaultAccounts[0].account_id)
        .get()
    ).data();

    const suno: SunoSDK = await SunoSDK.authenticate(
      String(sunoAccount?.session_client),
    );
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}
