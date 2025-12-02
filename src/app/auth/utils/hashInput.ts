import * as crypto from 'crypto';

export const hashInput = (input: Buffer | string): string =>
  crypto.createHash('sha256').update(input).digest('hex');
