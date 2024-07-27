import { z } from 'zod';
import { createStringSchema } from './messages.validation';
import { IUnsafeObject } from '@/shared/types';
import { ValidationError } from './error.validation';

export function validateSunoAccountRequest(payload: IUnsafeObject) {
  try {
    const schema = z.object({
      session_client: createStringSchema('Session client', 1, 1000),
    });
    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'validation errors!');
  }
}
