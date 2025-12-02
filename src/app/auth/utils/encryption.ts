import { decrypt as sjclDecrypt, encrypt as sjclEncrypt } from 'sjcl';

export const decrypt = (encryptedObject: string, secretKey: string): string => {
  const sensitiveString = sjclDecrypt(secretKey, encryptedObject);

  return sensitiveString;
};

export const encrypt = (sensitiveString: string, secretKey: string): string => {
  const encryptedObject = sjclEncrypt(secretKey, sensitiveString);

  return encryptedObject as unknown as string;
};
