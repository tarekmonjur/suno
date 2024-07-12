import { ISunoAccount, TSunoAccountType } from '@/shared/types';
// import { FirebaseAdmin } from '@/lib/firebase';
import { SunoSDK } from '@/lib/suno/suno';

const sunoAccounts: ISunoAccount[] = [
  {
    account_id: 'free_account_1',
    credit_limit: 50,
    credit_usage: 0,
    credit_remain: 50,
    period: TSunoAccountType.MONTHLY,
    job_limit: 10,
    job_usage: 0,
    job_remain: 10,
    session_client:
      'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImNsaWVudF8yaWVqNUk1MDlYcVhWbFpsQmFOOUMzUURUaGQiLCJyb3RhdGluZ190b2tlbiI6IjBvYjRzZWphdnJtYnE0b2ZreDh5cHJreHpqdGtwaXV3aG1rbW5wN2kifQ.Uv3T0JmMBcejQDeL6NUi_oL2RjuMm4_XBBJzP8FqEFyt2lydcR_UHan4EQBjlnOfu3GSl7ieCzZyieS7Uqpalr8Br0fQQuCYi3XBWrhKnUyTUmxXAGP8-XzMBqfjcI8Wfm_uzQkNW3pqg737r-s3xTDM2lovR4yeBlu_Sl658M0hVfwc42BefY2W6O3Y1Azx1sIELWQF5OXm6c3BLvIF_q4PIvUSW1JkycxN0TREEd8CQ4GQf4C8rE68QbcS2W1EgQeFS08zf0G5gITK3aIu4hIdFzt5OpWy0GcutU8zwprXL_Q9Ljv_EkpqYiKHn_bkScYdZ_0ojc7afz_sfk0JXg',
    user_limit: 10,
    user_usage: 0,
    user_remain: 10,
  },
];

export async function upsertSunoAccount() {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(
      sunoAccounts[0].session_client,
    );
    const sunoPackage = await suno.getCredits();
    // const firestore = FirebaseAdmin.init().getFireStore();
    // const batch = firestore.batch();
    // sunoAccounts.forEach((doc: ISunoAccount) => {
    //   const docRef = firestore.collection('sunoAccounts').doc(doc.account_id);
    //   batch.set(docRef, doc);
    // });
    // batch.commit();
  } catch (error) {
    console.log(error);
    // if (error instanceof sunoError.SunoError) {
    //   console.error('suno error', error);
    // } else {
    //   console.error('failed suno account upsert', error);
    // }
  }
}

// (async () => {
//   await upsertSunoAccount();
// })();
