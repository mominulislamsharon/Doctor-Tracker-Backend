import AppError from "../../utils/appError";
import Admin from "./auth.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const loginAdminService = async (payload: {
  email: string;
  password: string;
}) => {
  const admin = await Admin.findOne({ email: payload.email });

  if (!admin) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    admin.password,
  );

  if (!isPasswordMatched) {
    throw new AppError("Invalid email or password", 401);
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new AppError("JWT secret is missing", 500);
  }

  const token = jwt.sign(
    {
      id: admin._id,
      role: admin.role,
    },
    jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  return {
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
};

export const AuthServices = {
  loginAdminService,
};
