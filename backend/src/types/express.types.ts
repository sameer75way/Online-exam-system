import { Role } from "./role.types";

export interface AuthUser {
  userId: string;
  role?: Role;
}

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthUser;
    }
  }
}

export {};