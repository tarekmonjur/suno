import { ISong } from './songs.type';
import { ISubscription } from './subscription.type';

export type TUserType = 'free' | 'premium';
export type TUserRole = 'user' | 'admin';

export interface IUserProfile {
  uid: string;
  stripeCustomerId?: string;
  type?: TUserType;
  displayName?: string;
  description?: string;
  email?: string;
  userName?: string;
  photoUrl?: string;
  isVerified?: boolean;
  createdAt?: string | number;
  subscription?: ISubscription;
  sunoAccountID?: string;
  lastSunoAccountID?: string;
  play_count?: number;
  likes?: string[];
  likes_count?: number;
  songs?: ISong[];
}

export interface IUpdateUserProfile {
  displayName?: string | null;
  description?: string | null;
  photoUrl?: string | null;
  image?: Buffer | null;
}
