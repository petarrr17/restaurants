import * as crypto from 'crypto';

import { argon2id, hash } from 'argon2';
import { hashInput } from './hashInput';

export const KEY_LENGTH = 32;
export const SALT_LENGTH = 8;
const ITERATIONS = 20;
const MEMORY_COST = 256 * 1024;
const PARALLELISM = 4;

const ensureSalt = (): string => {
  const saltBuffer = crypto.randomBytes(SALT_LENGTH);
  const salt = hashInput(saltBuffer);

  return salt;
};

const argon2Key = async (
  inputPassword: string,
  inputSalt?: string,
): Promise<{ password: string; salt: string }> => {
  let saltHex: string;

  if (inputSalt) saltHex = inputSalt;
  else saltHex = ensureSalt();

  const salt = Buffer.from(saltHex, 'hex');
  const passwordBuffer = await hash(inputPassword, {
    hashLength: KEY_LENGTH,
    memoryCost: MEMORY_COST,
    parallelism: PARALLELISM,
    raw: true,
    salt,
    timeCost: ITERATIONS,
    type: argon2id,
  });
  const password = hashInput(passwordBuffer);
  return {
    password,
    salt: saltHex,
  };
};

export default argon2Key;
