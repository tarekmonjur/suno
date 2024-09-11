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
  prompt: createStringSchema('Prompt', 10, 1000, true),
});

export function validateCreateLyricsRequest(payload: IUnsafeObject) {
  try {
    payload = { ...payload };
    if (payload?.prompt === '') {
      delete payload.prompt;
    }
    CreateLyricsRequestSchema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Generate lyrics!');
  }
}

export const CreateSongRequestSchema = z.object({
  prompt: createStringSchema('Lyrics/Description', 10, 2000),
  title: createStringSchema('Title', 5, 100, true),
  tags: createStringSchema('Style', 3, 100, true),
});

export function validateCreateSongRequest(payload: IUnsafeObject) {
  try {
    payload = { ...payload };
    if (payload?.title === '') {
      delete payload.title;
    }
    if (payload?.tags === '') {
      delete payload.tags;
    }
    CreateSongRequestSchema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Generate song!');
  }
}

export function validateUploadSongRequest(payload: IUnsafeObject) {
  try {
    const maxSizeInBytes = 5 * 1024 * 1024; // 5MB
    const ValidMimeTypes = ['audio/mp3', 'audio/mpeg'];
    const schema = z.object({
      title: createStringSchema('Title', 5, 100),
      audio: z
        .instanceof(File)
        .refine(
          (file: File) => file?.size <= maxSizeInBytes,
          `Max audio size is 5MB.`,
        )
        .refine(
          (file: File) => ValidMimeTypes.includes(file?.type),
          'Only .mp3 and .mpeg formats are supported.',
        ),
    });
    console.log(payload);
    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Upload song!');
  }
}

export function validateUpdateSongRequest(payload: IUnsafeObject) {
  try {
    const schema = z.object({
      title: createStringSchema('Title', 5, 100),
    });
    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Update song!');
  }
}

// region Profile Update
export function validateProfileUpdateRequest(payload: IUnsafeObject) {
  try {
    const schema = z.object({
      displayName: createStringSchema('displayName', 3, 100),
    });
    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Update profile!');
  }
}

// region Follow/Unfollow
export function validateFollowRequest(payload: IUnsafeObject) {
  try {
    const schema = z.object({
      follower_id: createStringSchema('follower_id', 1, 100),
      following_id: createStringSchema('following_id', 1, 100),
      follow: z.boolean(),
    });
    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Follow/Unfollow!');
  }
}

// region Password/Username Update
export function validateUsernamePasswordUpdate(payload: IUnsafeObject) {
  try {
    const schema = z
      .object({
        newUsername: createStringSchema('newUsername', 3, 100).optional(),
        newPassword: createStringSchema('newPassword', 6, 100).optional(),
      })
      .refine((data) => data.newUsername || data.newPassword, {
        message: 'Either New Username or New Password must be provided',
        path: ['newUsername', 'newPassword'],
      });

    schema.parse(payload);
  } catch (error) {
    throw new ValidationError(error as z.ZodError, 'Username/Password');
  }
}
