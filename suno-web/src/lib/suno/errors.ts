class SunoError extends Error {
  error?: object;
  constructor(message?: string, error?: object) {
    super(message);
    this.error = error;
  }
}
class SessionError extends SunoError {
  data?: object;
  constructor(message?: string, data?: object) {
    super(message);
    this.data = data;
  }
}

class FeedError extends SunoError {
  data?: object;
  constructor(message?: string, data?: object) {
    super(message);
    this.data = data;
  }
}

class GenerateError extends SunoError {
  title: string;
  description: string;
  reason: string;
  code: number;

  constructor(
    reason: string,
    title: string,
    description: string,
    code: number = 0,
  ) {
    super(reason);

    this.reason = reason;
    this.title = title;
    this.description = description;
    this.code = code;
  }
}
class RatelimitError extends GenerateError {
  constructor() {
    super(
      'Rate limited',
      'Please wait.',
      'Please wait for your other generations to finish.',
      429,
    );
  }
}
class InsufficientCreditsError extends GenerateError {
  constructor() {
    super(
      'Insufficient credits',
      'Need at least 10 credits to create.',
      'Upgrade your account to get more credits!',
      402,
    );
  }
}
class ElevatedUsageError extends GenerateError {
  constructor() {
    super(
      'Elevated usage',
      'We are seeing elevated usage.',
      'Generations are currently only available for Pro and Premier subscribers.',
      503,
    );
  }
}
class UnknownError extends GenerateError {
  constructor(code: number, text: string = '') {
    super(
      'Unknown error',
      text || 'An error occurred.',
      'A system error occurred.',
      code,
    );
  }
}

export {
  SunoError,
  SessionError,
  FeedError,
  GenerateError,
  RatelimitError,
  InsufficientCreditsError,
  ElevatedUsageError,
  UnknownError,
};
