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
    throw new ValidationError(
      error as z.ZodError,
      'Suno account request errors!',
    );
  }
}

export const CreateLyricsRequestSchema = z.object({
  prompt: createStringSchema('Prompt', 10, 1000),
});

export function validateCreateLyricsRequest(payload: IUnsafeObject) {
  try {
    CreateLyricsRequestSchema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Generate lyrics errors!');
  }
}
