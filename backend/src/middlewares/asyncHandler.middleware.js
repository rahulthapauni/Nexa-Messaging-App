// handle all the async error tpoh apan ko har jagah try catch laaagan ke jarurat nahi

export const asyncHandler = controller => async (req, res, next) => {
  try {
    await controller(req, res, next);
  } catch (error) {
    next(error);
  }
};