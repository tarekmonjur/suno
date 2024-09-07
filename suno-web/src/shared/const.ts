export const API_BASE_URL =
  (process.env.NODE_ENV || process.env.NEXT_PUBLIC_NODE_ENV) === 'development'
    ? `http://localhost:${process.env.PORT ?? process.env.NEXT_PUBLIC_PORT}/api`
    : `${process.env.NEXT_PUBLIC_API_URL}/api`;

export const X_NEXT_TOKEN = 'x-next-token';

export const SUBSCRIPTION_CREDIT_BASE = 5;

export const SUBSCRIPTION_INACTIVE_MESSAGE =
  'Your subscription status not active';
export const SUBSCRIPTION_EXPIRED_MESSAGE =
  'Your subscription has been expired';
export const SUBSCRIPTION_JOB_LIMIT_MESSAGE =
  'Your subscription job limit exceeded';
export const SUBSCRIPTION_SONG_LIMIT_MESSAGE =
  'Your subscription song limit exceeded';

export const BG_GRADIENT =
  'bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]';

export const SUBSCRIPTION_SUCCESS_URL =
  (process.env.NODE_ENV || process.env.NEXT_PUBLIC_NODE_ENV) === 'development'
    ? `http://localhost:${process.env.PORT ?? process.env.NEXT_PUBLIC_PORT}/subscription?state=success`
    : `${process.env.NEXT_PUBLIC_API_URL}/subscription?state=success`;

export const SUBSCRIPTION_CANCEL_URL =
  (process.env.NODE_ENV || process.env.NEXT_PUBLIC_NODE_ENV) === 'development'
    ? `http://localhost:${process.env.PORT ?? process.env.NEXT_PUBLIC_PORT}/subscription?state=cancel`
    : `${process.env.NEXT_PUBLIC_API_URL}/subscription?state=cancel`;
