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
  isOptional: boolean = false,
) => {
  let schema;
  if (!isOptional) {
    schema = z
      .string({ required_error: requiredMessage(fieldName) })
      .trim()
      .min(minLength, { message: minLengthMessage(fieldName, minLength) })
      .max(maxLength, { message: maxLengthMessage(fieldName, maxLength) });
  } else {
    schema = z
      .string({ required_error: requiredMessage(fieldName) })
      .trim()
      .min(minLength, { message: minLengthMessage(fieldName, minLength) })
      .max(maxLength, { message: maxLengthMessage(fieldName, maxLength) })
      .optional();
  }
  return schema;
};

export const createEmailSchema = (fieldName: string, maxLength: number = 0) => {
  return createStringSchema(fieldName, 0, maxLength).email(
    emailMessage(fieldName),
  );
};
