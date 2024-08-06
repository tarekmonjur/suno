import { HttpStatus } from '@/shared/types';
import { headers } from 'next/headers';
import { verifyAuthToken } from '@api/auth/auth.service';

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
