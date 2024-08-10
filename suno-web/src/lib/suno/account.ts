import { ISunoAccount, TSunoAccountType } from '@/shared/types';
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

export async function getSunoAccountCredit(session_client: string) {
  try {
    const suno: SunoSDK = await SunoSDK.authenticate(String(session_client));
    const sunoPackage = await suno.getCredits();

    if (sunoPackage?.credits_left <= 0) {
      throw new Error('Account does not has any credit');
    }

    return { suno, sunoPackage };
  } catch (error) {
    if (error instanceof sunoError.SunoError) {
      console.error('suno call error', error);
    } else {
      console.error('failed get suno account credit', error);
    }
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
