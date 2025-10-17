import type { ErrorObject } from "../interfaces/error.object.interface.js";

export abstract class CustomError extends Error {
  abstract statusCode: number;

  /**
   *
   */
  constructor() {
    super();
    Object.setPrototypeOf(this, CustomError.prototype);
  }

  abstract serializeErrors(): ErrorObject[];
}
