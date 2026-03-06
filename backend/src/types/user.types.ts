import { Role } from "./role.types";
import { Types } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: Role;
  isActive: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserDocument extends IUser {
  _id: Types.ObjectId;
}