import { ESubscriptionStatus } from './subscription.type';

export type TUserType = 'free' | 'premium';
export type TUserRole = 'user' | 'admin';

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
  type?: TUserType;
  displayName?: string;
  email?: string;
  userName?: string;
  photoUrl?: string;
  isVerified?: boolean;
  createdAt?: string | number;
  subscription?: IUserSubscription;
  uses?: IUserUses;
  sunoAccountID?: string;
}
