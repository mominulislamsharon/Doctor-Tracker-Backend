import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { AuthServices } from "./auth.service";

const loginAdmin = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthServices.loginAdminService(req.body);

  res.status(200).json({
    success: true,
    message: "Admin login successful",
    data: result,
  });
});

export const AuthControllers = {
  loginAdmin,
};
