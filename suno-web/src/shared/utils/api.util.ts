import { NextResponse } from 'next/server';
import {
  HttpStatus,
  IApiResError,
  IUnsafeObject,
  IApiResponse,
  IValidation,
} from '@shared/types';

type TResponse = Partial<IApiResponse<IUnsafeObject> & IValidation>;

export class PrepareApiResponse implements IApiResponse {
  metadata = {
    timestamp: new Date().toUTCString(),
  };
  statusCode = HttpStatus.OK;
  error: IApiResError = null;
  data: IUnsafeObject | null = null;
  message: string = 'Request Success';
  success: boolean = true;

  constructor(response: TResponse, statusCode: HttpStatus = HttpStatus.OK) {
    this.prepareResponse(response, statusCode);
  }

  prepareResponse(response: TResponse, statusCode: HttpStatus) {
    this.metadata = { ...this.metadata, ...response.metadata };
    this.data =
      Object.hasOwn(response, 'data') && response.data === undefined
        ? (response as unknown as IUnsafeObject)
        : response.data ?? null;

    if (response?.message) {
      this.message = response.message;
    }

    if (response?.valid === false) {
      this.statusCode = HttpStatus.BAD_REQUEST;
      this.data = response?.format ?? this.data;
    } else {
      this.statusCode = response?.statusCode || statusCode;
    }

    if (response?.error) {
      this.error = response.error;
    }

    if (response?.error && !response.message) {
      if (this.statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
        this.message = 'Something went wrong. Try again later.';
      }
    }

    if (this.statusCode >= HttpStatus.BAD_REQUEST) {
      this.success = false;
    }

    if (this.data?.metadata) {
      delete this.data.metadata;
    }
  }

  static response(response: TResponse, statusCode: HttpStatus = HttpStatus.OK) {
    const result = new PrepareApiResponse(response, statusCode);
    return NextResponse.json(result, { status: result.statusCode });
  }
}
