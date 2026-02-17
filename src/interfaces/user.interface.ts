import { Request } from 'express';

export interface UserI {
  id: number;
  userId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  isVerified: boolean;
}

export type AuthenticatedRequest = Request & { user: UserI };
