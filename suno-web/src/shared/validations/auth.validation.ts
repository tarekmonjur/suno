import { z } from 'zod';
import { TSingUp, IValidation, IApiResError } from '@/shared/types';
import { createEmailSchema, createStringSchema } from './messages.validation';

export const SingUpSchema = z.object({
  name: createStringSchema('Name', 3, 50),
  email: createEmailSchema('Email', 100),
  password: createStringSchema('Password', 6, 50),
  verification_code: createStringSchema('Verification code').optional(),
});

export function validateSignupRequest(payload: TSingUp) {
  const validation: IValidation = {
    valid: true,
    error: [],
    format: null,
    message: '',
  };

  try {
    SingUpSchema.parse(payload);
  } catch (error) {
    const errors = error as z.ZodError;
    validation.valid = false;
    validation.format = errors.flatten().fieldErrors;
    validation.error = errors.errors as unknown as IApiResError;
    validation.message = 'SignUp Validation Errors!';
  }

  return validation;
}
