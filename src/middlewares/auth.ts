import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "You are not authorized",
      });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        success: false,
        message: "JWT secret is missing",
      });
    }

    const decoded = jwt.verify(token, jwtSecret);

    if (typeof decoded === "string" || decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access forbidden",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authenticateAdmin;
