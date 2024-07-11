import { z } from 'zod';
import { SingUpSchema, SingInSchema } from '@/shared/validations';
import Stripe from 'stripe';
import { IUnsafeObject } from './type';
import { TUserRole, TUserType } from './user.type';

export type TSingUp = z.infer<typeof SingUpSchema>;
export type TSingIn = z.infer<typeof SingInSchema>;
export enum EAuthAction {
  SIGNIN = 'signin',
  SIGNUP = 'singup',
}
export interface IAuthSliceState {
  user: null | IUnsafeObject;
  isLoading: boolean;
  result: null | IUnsafeObject;
}

export interface ICreateCustomer extends Stripe.CustomerCreateParams {
  name: string;
  email: string;
  metadata: {
    uid: string;
  };
}

export interface IAdditionalClaims {
  role: TUserRole;
  type: TUserType;
}

export interface IAuthUser {
  uid: string;
  displayName: string;
  email: string;
  photoUrl: string;
  emailVerified: boolean;
  disabled?: boolean;
  accessToken: string;
  tokenExpireAt?: number;
}
