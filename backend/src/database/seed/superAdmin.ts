import bcrypt from "bcrypt";
import { env } from "../../config/env";
import { Role } from "../../types/role.types";
import User from "../../modules/auth/user.model";
export const seedSuperAdmin = async (): Promise<void> => {
  const existingAdmin = await User.findOne({
    email: env.SUPERADMIN_EMAIL,
  });

  if (existingAdmin) {
    return;
  }

  const hashedPassword = await bcrypt.hash(env.SUPERADMIN_PASSWORD, 10);

 await User.create({
  name: env.SUPERADMIN_NAME,
  email: env.SUPERADMIN_EMAIL,
  password: hashedPassword,
  role: Role.ADMIN,
});

  console.log("Super Admin Created");
};