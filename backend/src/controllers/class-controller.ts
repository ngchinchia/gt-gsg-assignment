import type { NextFunction, Request, Response } from "express";
import { db } from "../config/database.js";
import { type ClassForm } from "../models/class-zod-schema.js";

export const addClass = async (
  req: Request<{}, {}, ClassForm>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { level, name, teacherEmail } = req.body;

    const teacherResult = await db.query(
      "SELECT id FROM teachers WHERE email = $1",
      [teacherEmail],
    );

    if (!teacherResult.rows || teacherResult.rows.length === 0) {
      res.status(404).json({ error: "The assigned teacher does not exist." });
      return;
    }

    const teacherId = teacherResult.rows[0].id;

    const insertQuery = `
      INSERT INTO classes (level, name, teacher_id)
      VALUES ($1, $2, $3)
      RETURNING level, name
    `;

    const result = await db.query(insertQuery, [level, name, teacherId]);


    if (!result.rows || result.rows.length === 0) {
      res
        .status(500)
        .json({ error: "Failed to create class." });
      return;
    }

    res.status(201).json({
      level: result.rows[0].level,
      name: result.rows[0].name,
      teacherEmail: teacherEmail,
    });
    return;
  } catch (error: any) {
    if (error.code === "23505") {
      // Differentiate between a duplicated class-name & class-level vs an already-assigned Teacher
      const isTeacherViolation = error.detail?.includes("teacher_id");

      res.status(409).json({
        error: isTeacherViolation
          ? "This teacher is already assigned to another class."
          : "This class name & level already existed",
      });
      return;
    }

    next(error);
  }
};

export const getClasses = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const queryText = `SELECT 
                       c.level, 
                       c.name,json_build_object('name', t.name) AS "formTeacher"
                       FROM classes c
                       INNER JOIN teachers t ON c.teacher_id = t.id
                       ORDER BY c.level ASC, c.name ASC`;

    const result = await db.query(queryText);

    res.status(200).json({ data: result.rows });
    return;
  } catch (error) {
    next(error);
  }
};
