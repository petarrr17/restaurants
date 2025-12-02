import type { Request } from 'express';

interface CustomCookies {
  'access-token'?: string;
  'refresh-token'?: string;
}

interface CustomRequest extends Request {
  cookies: CustomCookies;
}

export const accessTokenExtractor = (req: CustomRequest) => {
  let access: string | null | undefined = null;

  if (req && req.cookies) {
    access = req.cookies['access-token'];
  }

  return access;
};

export const refreshTokenExtractor = (req: CustomRequest) => {
  let refresh: string | null | undefined = null;
  if (req && req.cookies) {
    refresh = req.cookies['refresh-token'];
  }

  return refresh;
};
