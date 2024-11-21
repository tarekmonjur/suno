import { v7 as uuidv7 } from 'uuid';
import {
  EActionType,
  IUnsafeObject,
  ISunoAccount,
  ESubscriptionStatus,
  ISunoAccountQuery,
} from '@/shared/types';
import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { getSubscription } from '@/app/api/subscription/subscription.service';
import {
  SUBSCRIPTION_CREDIT_BASE,
  SUBSCRIPTION_INACTIVE_MESSAGE,
  SUBSCRIPTION_JOB_LIMIT_MESSAGE,
  SUBSCRIPTION_SONG_LIMIT_MESSAGE,
} from '@/shared/const';
import { ValidationError } from '@/shared/validations';
import { getSunoAccountCredit, sunoDefaultAccounts } from '@/lib/suno/account';

export async function addSunoAccount(payload: Partial<ISunoAccount>) {
  try {
    const { suno, sunoPackage } = await getSunoAccountCredit(
      payload?.session_client as string,
    );
    if (!sunoPackage) {
      throw new Error('Suno Account not found');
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
    payload.user_remain = +(payload?.user_limit ?? 10);
    const accountID = await upsertSunoAccount(payload);
    return await getSunoAccount(accountID);
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('failed add suno account', message);
    throw error;
  }
}

export async function getSunoAccount(
  accountId: string = sunoDefaultAccounts[0].account_id,
) {
  try {
    const firestore = FirebaseAdmin.init().getFireStore();
    const docRef = await firestore
      .collection('sunoAccounts')
      .doc(accountId)
      .get();
    return docRef.data() as ISunoAccount;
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
    return sunoAccounts?.docs[0]?.data() as ISunoAccount;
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

export const findSunoAccount = async (condition: ISunoAccountQuery) => {
  try {
    if (
      !condition?.accountId &&
      !condition?.where?.length &&
      !condition?.orderBy?.length
    ) {
      throw Error('Query condition is required');
    }

    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    let docRef: any = firestore.collection(firebase.collections.sunoAccounts);
    if (condition?.accountId) {
      return (
        await docRef.doc(condition?.accountId).get()
      ).data() as ISunoAccount;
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

    const result = (await docRef.limit(1).get()).docs[0];
    return (result ? result.data() : {}) as ISunoAccount;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('SunoAccount get error:', message);
    throw error;
  }
};

export const getSunoOperationAccount = async (
  userId: string,
  actionType: EActionType = EActionType.OTHER,
) => {
  try {
    const user = await getSubscription(userId);

    if (
      actionType &&
      EActionType.SONG_CREATE == actionType &&
      ![ESubscriptionStatus.ACTIVE, ESubscriptionStatus.FREE].includes(
        (user?.subscription?.status ?? '') as ESubscriptionStatus,
      )
    ) {
      throw Error(SUBSCRIPTION_INACTIVE_MESSAGE);
    }

    let sunoAccount: ISunoAccount;
    const dbQuery: ISunoAccountQuery = {
      accountId: user?.sunoAccountID as string,
    };

    switch (actionType) {
      case EActionType.LYRICS:
        if (!user?.subscription?.jobsRemain) {
          throw new ValidationError(Error(SUBSCRIPTION_JOB_LIMIT_MESSAGE));
        }

        sunoAccount = await findSunoAccount(dbQuery);
        if (sunoAccount?.job_remain <= 0) {
          sunoAccount = await findSunoAccount({
            orderBy: [{ field: 'job_remain', order: 'desc' }],
          });
        }
        break;
      case EActionType.SONG_CREATE:
        if (
          !user?.subscription?.jobsRemain ||
          !user?.subscription?.songsRemain
        ) {
          throw new ValidationError(Error(SUBSCRIPTION_SONG_LIMIT_MESSAGE));
        }

        sunoAccount = await findSunoAccount(dbQuery);
        if (
          sunoAccount?.job_remain <= 0 ||
          sunoAccount?.credit_remain <= SUBSCRIPTION_CREDIT_BASE
        ) {
          sunoAccount = await findSunoAccount({
            where: [
              {
                field: 'credit_remain',
                operator: '>=',
                value: SUBSCRIPTION_CREDIT_BASE,
              },
            ],
            orderBy: [{ field: 'job_remain', order: 'desc' }],
          });
        }
        break;
      case EActionType.SONG:
        if (user?.lastSunoAccountID && user?.lastSunoAccountID !== '') {
          const dbQuery: ISunoAccountQuery = {
            accountId: user?.lastSunoAccountID as string,
          };
          sunoAccount = await findSunoAccount(dbQuery);
        } else {
          sunoAccount = await findSunoAccount(dbQuery);
        }

        break;
      default:
        sunoAccount = await findSunoAccount(dbQuery);
    }

    if (!sunoAccount?.account_id) {
      throw new ValidationError(Error('Suno account not found'));
    }

    return sunoAccount;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('User suno account error:', message);
    throw error;
  }
};
