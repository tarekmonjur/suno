import { v7 as uuidv7 } from 'uuid';
import { ISunoAccount, IUnsafeObject, TSunoAccountType } from '@/shared/types';
import { FirebaseAdmin } from '@/lib/firebase';
import { sunoError, SunoSDK } from '@/lib/suno/suno';

export const sunoDefaultAccounts: ISunoAccount[] = [
  {
    account_id: 'free_account_1',
    account_name: 'suno app',
    account_identifier: '',
    credit_limit: 50,
    credit_usage: 0,
    credit_remain: 50,
    period: TSunoAccountType.MONTHLY,
    job_limit: 2,
    job_usage: 0,
    job_remain: 2,
    session_client: process.env.SUNO_DEFAULT_ACCOUNT as string,
    user_limit: 10,
    user_usage: 0,
    user_remain: 10,
  },
];

export async function syncSunoDefaultAccounts() {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const batch = firestore.batch();
    await new Promise((resolve) => {
      let accountLength = sunoDefaultAccounts.length;
      sunoDefaultAccounts.forEach(async (doc: ISunoAccount) => {
        const suno: SunoSDK = await SunoSDK.authenticate(doc.session_client);
        const sunoPackage = await suno.getCredits();
        doc.credit_remain = +sunoPackage.credits_left;
        doc.credit_limit = +sunoPackage.monthly_limit;
        doc.credit_usage = +sunoPackage.monthly_usage;
        doc.account_identifier = suno.session?.public_user_data
          ?.identifier as string;
        const docRef = firestore.collection('sunoAccounts').doc(doc.account_id);
        batch.set(docRef, doc, { merge: true });
        accountLength = accountLength - 1;
        if (accountLength === 0) {
          resolve(true);
        }
      });
    });
    batch.commit();
  } catch (error) {
    if (error instanceof sunoError.SunoError) {
      console.error('suno error', error);
    } else {
      console.error('failed suno account upsert', error);
    }
  }
}

export async function syncSunoAccounts() {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const sunoAccounts = await firestore.collection('sunoAccounts').get();
    // sunoAccounts.docs.map((doc) => console.log(doc.ref, doc.id));
    const batch = firestore.batch();
    await new Promise((resolve) => {
      let accountLength = sunoAccounts.docs.length;
      sunoAccounts.docs.forEach(async (sunoDoc: any) => {
        const doc = sunoDoc.data();
        const suno: SunoSDK = await SunoSDK.authenticate(doc.session_client);
        const sunoPackage = await suno.getCredits();
        if (!doc?.account_id) {
          batch.delete(sunoDoc.ref);
        }
        doc.credit_remain = +sunoPackage.credits_left;
        doc.credit_limit = +sunoPackage.monthly_limit;
        doc.credit_usage = +sunoPackage.monthly_usage;
        doc.account_id = doc.account_id ?? suno.session?.user?.id;
        doc.account_name = `${suno.session?.user?.first_name} ${suno.session?.user?.last_name}`;
        doc.account_identifier = suno.session?.public_user_data?.identifier;
        doc.job_limit = +doc?.job_limit || 10;
        doc.job_usage = +doc?.job_limit || 0;
        doc.job_remain = +doc?.job_remain || 10;
        doc.user_limit = +doc?.user_limit || 10;
        doc.user_usage = +doc?.user_usage || 0;
        doc.user_remain = +doc?.user_remain || 10;
        const docRef = firestore.collection('sunoAccounts').doc(doc.account_id);
        batch.set(docRef, doc, { merge: true });
        accountLength = accountLength - 1;
        if (accountLength === 0) {
          resolve(true);
        }
      });
    });
    batch.commit();
  } catch (error) {
    if (error instanceof sunoError.SunoError) {
      console.error('suno error', error);
    } else {
      console.error('failed suno account upsert', error);
    }
  }
}

export async function addSunoAccount(payload: Partial<ISunoAccount>) {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(
      String(payload?.session_client),
    );
    const sunoPackage = await suno.getCredits();
    if (sunoPackage?.credits_left <= 0) {
      throw new Error('Account does not has any credit');
    }
    payload.credit_remain = +sunoPackage.credits_left;
    payload.credit_limit = +sunoPackage.monthly_limit;
    payload.credit_usage = +sunoPackage.monthly_usage;
    payload.account_id = payload.account_id ?? suno.session?.user?.id;
    payload.account_name = `${suno.session?.user?.first_name} ${suno.session?.user?.last_name}`;
    payload.account_identifier = suno.session?.public_user_data?.identifier;
    payload.job_limit = +(payload?.job_limit ?? 10);
    payload.job_usage = +(payload?.job_limit ?? 0);
    payload.job_remain = +(payload?.job_remain ?? 10);
    payload.user_limit = +(payload?.user_limit ?? 10);
    payload.user_usage = +(payload?.user_usage ?? 0);
    payload.user_remain = +payload?.user_limit ?? 10;
    const accountID = await upsertSunoAccount(payload);
    return await getSunoAccount(accountID);
  } catch (error) {
    if (error instanceof sunoError.SunoError) {
      console.error('suno error', error);
    } else {
      console.error('failed suno account upsert', error);
    }
  }
}

export async function getSunoAccount(accountId: string) {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const docRef = await firestore
      .collection('sunoAccounts')
      .doc(accountId)
      .get();
    return docRef.data();
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno account', message);
    throw error;
  }
}

export async function getSunoAccounts() {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const result = await firestore.collection('sunoAccounts').get();
    return result.docs.map((doc) => doc.data());
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed get suno accounts', message);
    throw error;
  }
}

export async function upsertSunoAccount(payload: Partial<ISunoAccount>) {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const accountID = String(payload?.account_id ?? uuidv7());
    await firestore
      .collection('sunoAccounts')
      .doc(accountID)
      .set(payload, { merge: true });
    return accountID;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed update suno account:', message);
    throw error;
  }
}

export async function getSunoAccountForAssignToUser() {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const sunoAccounts = await firestore
      .collection('sunoAccounts')
      .where('user_remain', '>', 0)
      .where('job_remain', '>', 0)
      .orderBy('user_remain', 'desc')
      .limit(1)
      .get();
    return sunoAccounts.docs[0].data() as ISunoAccount;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('failed get suno account: ', message);
    throw error;
  }
}

export async function assignUserToSunoAccount(uid: string) {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const sunoAccount = await getSunoAccountForAssignToUser();
    await firestore
      .collection('sunoAccounts')
      .doc(`${sunoAccount?.account_id}/users/${uid}`)
      .set({}, { merge: true });
    return sunoAccount;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('Failed assign suno account:', message);
    throw error;
  }
}

// billing  {
//   subscription_platform: null,
//   is_active: false,
//   is_past_due: false,
//   credits: 0,
//   subscription_type: false,
//   renews_on: null,
//   cancel_on: null,
//   period: null,
//   changing_to: null,
//   monthly_usage: 10,
//   monthly_limit: 50,
//   credit_packs: [
//     {
//       id: 'a79f3640-d366-4c21-8d85-b35dad751f70',
//       amount: 500,
//       price_usd: 4
//     },
//     {
//       id: '98a80157-c3af-489f-84ab-a1db33913d1c',
//       amount: 1000,
//       price_usd: 8
//     },
//     {
//       id: '00f996ac-7674-42db-8135-851f25cac2c0',
//       amount: 2000,
//       price_usd: 16
//     },
//     {
//       id: '4cb5c6d9-bdb2-4bc1-9f62-c2cc55d48586',
//       amount: 4000,
//       price_usd: 30
//     }
//   ],
//   plan: null,
//   plans: [
//     {
//       id: '4497580c-f4eb-4f86-9f0e-960eb7c48d7d',
//       level: 0,
//       name: 'Basic Plan',
//       features: '50 credits renew daily (10 songs)\r\n' +
//         'Non-commercial terms\r\n' +
//         'No credit top ups\r\n' +
//         'Shared generation queue\r\n' +
//         '2 running jobs at once',
//       monthly_price_usd: 0
//     },
//     {
//       id: '3eaebef3-ef46-446a-931c-3d50cd1514f1',
//       level: 10,
//       name: 'Pro Plan',
//       features: '2,500 credits renew monthly (500 songs)\r\n' +
//         'General commercial terms\r\n' +
//         'Optional credit top ups\r\n' +
//         'Priority generation queue\r\n' +
//         '10 running jobs at once',
//       monthly_price_usd: 10
//     },
//     {
//       id: 'e1235dd7-9f4d-4738-aeb2-1470466cba27',
//       level: 30,
//       name: 'Premier Plan',
//       features: '10,000 credits renew monthly (2,000 songs)\r\n' +
//         'General commercial terms\r\n' +
//         'Optional credit top ups\r\n' +
//         'Priority generation queue\r\n' +
//         '10 running jobs at once',
//       monthly_price_usd: 30
//     }
//   ],
//   total_credits_left: 40
// }
