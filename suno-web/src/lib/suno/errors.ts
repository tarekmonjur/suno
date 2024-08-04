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

  constructor(reason: string, title: string, description: string) {
    super(reason);

    this.reason = reason;
    this.title = title;
    this.description = description;
  }
}
class RatelimitError extends GenerateError {
  constructor() {
    super(
      'Rate limited',
      'Please wait.',
      'Please wait for your other generations to finish.',
    );
  }
}
class InsufficientCreditsError extends GenerateError {
  constructor() {
    super(
      'Insufficient credits',
      'Need at least 10 credits to create.',
      'Upgrade your account to get more credits!',
    );
  }
}
class ElevatedUsageError extends GenerateError {
  constructor() {
    super(
      'Elevated usage',
      'We are seeing elevated usage.',
      'Generations are currently only available for Pro and Premier subscribers.',
    );
  }
}
class UnknownError extends GenerateError {
  constructor() {
    super('Unknown error', 'An error occurred.', 'A system error occurred.');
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
