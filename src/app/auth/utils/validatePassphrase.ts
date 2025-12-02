import argon2Key from './argon2Key';
import { decrypt } from './encryption';

export async function validatePassphrase(
  passphrase: string,
  encryptedPassphrase: string,
  salt: string,
): Promise<boolean> {
  try {
    const { password } = await argon2Key(passphrase, salt);
    const decryptedPassphrase = decrypt(encryptedPassphrase, password);

    // This logic should be uncessary, but just in case the library changes.
    if (decryptedPassphrase !== passphrase) {
      throw new Error('Invalid Data');
    }
    return true;
  } catch {
    throw new Error('Invalid Data');
  }
}
