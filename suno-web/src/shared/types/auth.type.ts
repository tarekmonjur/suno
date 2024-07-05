import { z } from 'zod';
import { SingUpSchema, SingInSchema } from '@/shared/validations';
import Stripe from 'stripe';
import { ESubscriptionStatus } from './const.type';

export type TSingUp = z.infer<typeof SingUpSchema>;
export type TSingIn = z.infer<typeof SingInSchema>;

export interface IUser {
  name: string;
  email: string;
  displayName: string;
  photoUrl: string;
  emailVerified: boolean;
  disabled: boolean;
}

export interface IUserSubscription {
  subscriptionId?: string;
  productId?: string;
  planName?: string;
  startDate?: string;
  endDate?: string;
  status?: ESubscriptionStatus;
  creditsLimit?: number;
  creditsRemain?: number;
  songsLimit?: number;
  songsRemain?: number;
  jobsLimit?: number;
  jobsRemain?: number;
}

export interface IUserUses {
  creditsUse: number;
  songsUse: number;
  jobsUse: number;
}

export interface IUserProfile {
  uid: string;
  stripeCustomerId?: string;
  displayName?: string;
  email?: string;
  userName?: string;
  photoUrl?: string;
  isVerified?: boolean;
  createdAt?: string | number;
  idToken?: string;
  subscription?: IUserSubscription;
  uses?: IUserUses;
  sunoAccountID?: string;
}

export interface ICreateCustomer extends Stripe.CustomerCreateParams {
  name: string;
  email: string;
  metadata: {
    uid: string;
  };
}
