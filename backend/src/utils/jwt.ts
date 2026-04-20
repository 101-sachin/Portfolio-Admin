import jwt from 'jsonwebtoken';

const getJWTSecret = () => process.env.secret_key as string;
const getJWTExpiresIn = () => process.env.jwt_expire_time as string;

export interface TokenPayload {
  userId: string;
  username: string;
  role: 'admin' | 'user';
}

export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, getJWTSecret(), {
    expiresIn: getJWTExpiresIn(),
  } as jwt.SignOptions);
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, getJWTSecret()) as TokenPayload;
}
