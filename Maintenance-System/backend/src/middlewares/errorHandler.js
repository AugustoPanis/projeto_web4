import { AppError } from "../errors/AppError.js";
import { translateError } from "../errors/translateError.js";

export function errorHandler(err, req, res, next) {
  const error = translateError(err);

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      code: error.code,
      message: error.message,
      field: error.field,
    });
  }
  console.error("Erro não tratado:", error);

  return res.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Erro interno do servidor",
  });
}
