import type { Request, Response, NextFunction } from 'express';
import type { Schema } from 'joi';

export const validateSchema = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
          res.status(400).json({
            message: "Error de validación",
            details: error.details.map(d => d.message)
          });
          return;
        }

        next();
    };
};