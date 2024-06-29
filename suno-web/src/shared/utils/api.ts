import { NextResponse } from 'next/server';
import {
  HttpStatus,
  IApiResError,
  IUnsafeObject,
  IApiResponse,
} from '@shared/types';

export class PrepareApiResponse implements IApiResponse {
  metadata = {
    timestamp: new Date().toUTCString(),
  };
  statusCode: HttpStatus = HttpStatus.OK;
  error?: IApiResError;
  data: IUnsafeObject | null = null;
  message: string = 'Request Success';

  constructor(
    response: IApiResponse<IUnsafeObject>,
    statusCode: HttpStatus = HttpStatus.OK,
  ) {
    this.prepareResponse(response, statusCode);
  }

  prepareResponse(
    response: IApiResponse<IUnsafeObject>,
    statusCode: HttpStatus,
  ) {
    this.metadata = { ...this.metadata, ...response.metadata };
    this.data = response.data || (response as unknown as IUnsafeObject);
    if (response?.message) {
      this.message = response.message;
    }
    this.statusCode = response?.statusCode || statusCode;
    if (response?.error) {
      this.error = response.error;
    }

    if (this.data?.metadata) {
      delete this.data.metadata;
    }
  }

  static response(
    response: IApiResponse<IUnsafeObject>,
    statusCode: HttpStatus = HttpStatus.OK,
  ) {
    const result = new PrepareApiResponse(response, statusCode);
    return NextResponse.json(result, { status: result.statusCode });
  }
}
