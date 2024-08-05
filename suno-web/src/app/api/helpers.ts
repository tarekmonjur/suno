import {
  HttpStatus,
  EActionType,
  IUnsafeObject,
  ISunoAccount,
  ESubscriptionStatus,
  ISunoAccountQuery,
} from '@/shared/types';
import { headers } from 'next/headers';
import { verifyAuthToken } from '@api/auth/auth.service';
import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { getProfileSubscription } from '@/app/api/user/user.service';
import {
  SUBSCRIPTION_CREDIT_BASE,
  SUBSCRIPTION_INACTIVE_MESSAGE,
  SUBSCRIPTION_JOB_LIMIT_MESSAGE,
  SUBSCRIPTION_SONG_LIMIT_MESSAGE,
} from '@/shared/const';
import { ValidationError } from '@/shared/validations';

export class AuthenticationError extends Error {
  statusCode: number;
  error: any;

  constructor(
    message: string,
    statusCode = HttpStatus.FORBIDDEN,
    error: any = {},
  ) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
  }
}

export const IsAuthenticated = async (token?: string) => {
  token = token ?? headers().get('authorization')?.split('bearer ')[1];
  if (!token) {
    throw new AuthenticationError(
      'Access Denied. Authorization token is required.',
    );
  }

  try {
    return await verifyAuthToken(token);
  } catch (error) {
    throw new AuthenticationError(
      'Access Denied. Authorization token is mismatch.',
      HttpStatus.UNAUTHORIZED,
      error,
    );
  }
};

export const getSunoAccount = async (condition: ISunoAccountQuery) => {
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
  actionType?: EActionType,
) => {
  try {
    const user = await getProfileSubscription(userId);

    if (
      actionType &&
      user?.subscription?.status !== ESubscriptionStatus.ACTIVE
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

        sunoAccount = await getSunoAccount(dbQuery);
        if (sunoAccount?.job_remain <= 0) {
          sunoAccount = await getSunoAccount({
            orderBy: [{ field: 'job_remain', order: 'desc' }],
          });
        }
        break;
      case EActionType.SONG:
        if (
          !user?.subscription?.jobsRemain ||
          !user?.subscription?.songsRemain
        ) {
          throw new ValidationError(Error(SUBSCRIPTION_SONG_LIMIT_MESSAGE));
        }

        sunoAccount = await getSunoAccount(dbQuery);
        if (
          sunoAccount?.job_remain <= 0 ||
          sunoAccount?.credit_remain <= SUBSCRIPTION_CREDIT_BASE
        ) {
          sunoAccount = await getSunoAccount({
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
      default:
        sunoAccount = await getSunoAccount(dbQuery);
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
