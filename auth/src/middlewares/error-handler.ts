import type { NextFunction, Request, Response } from "express";
import { RequestValidationError } from "../errors/request-valiation-error.js";
import { DatabaseConnectionError } from "../errors/database-connection-error.js";
import { CustomError } from "../errors/custom-error.js";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof CustomError) {
    return res.status(err.statusCode).send({ errors: err.serializeErrors() });
  } else {
    res.status(400).send({ errors: [{ message: err.message }] });
  }
};
