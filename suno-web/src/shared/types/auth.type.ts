import { z } from 'zod';
import { SingUpSchema } from '@/shared/validations';

export type TSingUp = z.infer<typeof SingUpSchema>;

export interface IUser {
  name: string;
  email: string;
  displayName: string;
  photoUrl: string;
  emailVerified: boolean;
  disabled: boolean;
}

export interface IUserProfile {
  uid: string;
  displayName?: string;
  email?: string;
  userName?: string;
  subscriptionId?: string;
  photoUrl?: string;
  isVerified?: boolean;
  createdAt?: string | number;
  idToken?: string;
}
