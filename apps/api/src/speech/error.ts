export class SpeechError extends Error {
  constructor(public readonly statusCode: number, message: string, public readonly terminal = false) { super(message); }
}

const attemptFailures = {
  cancelled: { status: 409, message: 'Speech request cancelled. Generate again with a new request.' },
  expired: { status: 409, message: 'Speech attempt expired. Generate again with a new request.' },
  interrupted: { status: 409, message: 'Speech attempt ended without a confirmed result. Generate again with a new request.' },
  providerFailed: { status: 502, message: 'Speech generation failed. Generate again with a new request.' },
  timedOut: { status: 504, message: 'Speech generation timed out. Generate again with a new request.' },
  unknown: { status: 409, message: 'Speech attempt ended. Generate again with a new request.' },
} as const;

export function speechAttemptError(kind: keyof typeof attemptFailures): SpeechError {
  const failure = attemptFailures[kind];
  return new SpeechError(failure.status, failure.message, true);
}

/** Older ledgers may contain arbitrary adapter text. Replay only known public failures. */
export function publicSpeechAttemptError(status: unknown, message: unknown): SpeechError {
  const failure = Object.values(attemptFailures).find(entry => entry.status === status && entry.message === message);
  return failure ? new SpeechError(failure.status, failure.message, true) : speechAttemptError('unknown');
}
