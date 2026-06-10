import { Router } from "express";
import { addClass, getClasses } from "../controllers/class-controller.js";
import { validateRequest } from "../middleware/validate.js";
import { classSchema } from "../models/class-zod-schema.js";

const router = Router();

router.post("/", validateRequest(classSchema), addClass);

router.get("/", getClasses);

export default router;
