import { HttpStatus } from '@/shared/types';
import { headers } from 'next/headers';
import { verifyAuthToken } from '@api/auth/auth.service';

export class AuthenticationError extends Error {
  statusCode: number = HttpStatus.FORBIDDEN;
  error: any;

  constructor(message: string) {
    super(message);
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
    );
  }
};
