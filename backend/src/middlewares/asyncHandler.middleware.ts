// handle all the async error tpoh apan ko har jagah try catch laaagan ke jarurat nahi
import { Request, Response, NextFunction } from "express";
type AsyncController = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export const asyncHandler =
  (controller: AsyncController) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
