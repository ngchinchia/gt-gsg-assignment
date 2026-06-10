import { Router } from 'express';
import { getTeachers, registerTeacher } from '../controllers/teacher-controller.js';
import { validateRequest } from '../middleware/validate.js';
import { teacherSchema } from '../models/teacher-zod-schema.js';

const router = Router();

router.post('/', validateRequest(teacherSchema), registerTeacher);
router.get('/', getTeachers);
export default router;
