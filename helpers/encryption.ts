import * as crypto from 'crypto';

export const getEncryptedSecret = (secret: string): string =>
  crypto.createHash('sha256').update(secret).digest('hex');
