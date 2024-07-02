import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';

export async function verifyAuthToken(authToken: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const result = await firebase.getAuth().verifyIdToken(authToken);
    console.log(result);
    return result;
  } catch (error) {
    console.error('Token verify error:', error);
    throw error;
  }
}

export async function generateToken(userUID: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const idToken = await firebase.getAuth().createCustomToken(userUID);
    console.log(idToken);
    return idToken;
  } catch (error) {
    console.error('Token verify error:', error);
    throw error;
  }
}
