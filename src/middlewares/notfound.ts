import { Request, Response, NextFunction } from "express";

const notFound = (req: Request, res: Response, next: NextFunction) => {
  next(new Error(`Route ${req.originalUrl} not found`));
};

export default notFound;
