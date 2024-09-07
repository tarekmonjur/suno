import { HttpStatus } from '@/shared/types';

export default class StripeError extends Error {
  code: number;
  originalName: string;

  constructor(error: any) {
    super(error?.message);
    const stripeError = StripeError.handle(error);
    this.name = 'StripeError';
    this.originalName = stripeError?.errorName;
    this.message = stripeError.errorMessage;
    this.code = stripeError.statusCode;
    this.stack = stripeError.errorStack;
  }

  static handle(error: any) {
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessage = 'Invalid operation, Unknown error occurred';
    const errorName = error?.name;
    const errorStack = error?.stack;

    if (error?.type) {
      switch (error.type) {
        case 'StripeCardError':
          error.message = `A payment error occurred: ${error.message}`;
          errorMessage = error.message;
          statusCode = HttpStatus.BAD_REQUEST;
          break;
        case 'StripeRateLimitError':
          error.message = 'Too many requests made to the API too quickly.';
          errorMessage = error.message;
          statusCode = HttpStatus.TOO_MANY_REQUESTS;
          break;
        case 'StripeInvalidRequestError':
          error.message = "Invalid parameters were supplied to Stripe's API";
          if (error.param) {
            error.message = `The parameter ${error.param} is invalid or missing.`;
          }
          errorMessage = error.message;
          statusCode = HttpStatus.BAD_REQUEST;
          break;
        case 'StripeAPIError':
          error.message = "An error occurred internally with Stripe's API";
          errorMessage = error.message;
          statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
          break;
        case 'StripeConnectionError':
          error.message =
            'Some kind of error occurred during the HTTPS communication';
          errorMessage = error.message;
          statusCode = HttpStatus.BAD_REQUEST;
          break;
        case 'StripeAuthenticationError':
          error.message = 'You probably used an incorrect API key';
          errorMessage = error.message;
          statusCode = HttpStatus.UNAUTHORIZED;
          break;
        default:
          errorMessage = error.message;
          break;
      }
    }

    return {
      errorMessage,
      statusCode,
      errorName,
      errorStack,
    };
  }
}
