import { NextFunction, Request, Response } from "express";
import { ZodError, type ZodObject } from "zod";
import { fail } from "../utils/response";

export const validate =
	(schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
		try {
			schema.parse({
				body: req.body,
				query: req.query,
				params: req.params,
			});
			return next();
		} catch (err) {
			if (err instanceof ZodError) {
				return fail(
					res,
					"Validation error",
					400,
					err.issues.map((e) => ({ path: e.path, message: e.message })),
				);
			}
			return fail(res, "Validation error", 400);
		}
	};