import { z } from 'zod';

export const requiredMessage = (field: string) => `${field} is required`;

export const maxLengthMessage = (field: string, max: number) =>
  `${field} must contain at most ${max} character(s)`;

export const minLengthMessage = (field: string, max: number) =>
  `${field} must contain at least ${max} character(s)`;

export const emailMessage = (field: string = 'Email') =>
  `${field} must be a valid email address`;

export const createStringSchema = (
  fieldName: string,
  minLength: number = 0,
  maxLength: number = 0,
) => {
  const schema = z.string({ required_error: requiredMessage(fieldName) });
  if (minLength) {
    schema.min(minLength, { message: minLengthMessage(fieldName, minLength) });
  }
  if (maxLength) {
    schema.max(maxLength, { message: maxLengthMessage(fieldName, maxLength) });
  }
  return schema;
};

export const createEmailSchema = (fieldName: string, maxLength: number = 0) => {
  return createStringSchema(fieldName, 0, maxLength).email(
    emailMessage(fieldName),
  );
};
