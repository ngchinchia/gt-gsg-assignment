import type { NextFunction, Request, Response } from "express";
import { db } from "../config/database.js";
import { type TeacherForm } from "../models/teacher-zod-schema.js";



export const registerTeacher = async (
  req: Request<{}, {}, TeacherForm>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, subject, email, contactNumber } = req.body;

    const createTeacherRecord = `
      INSERT INTO teachers (name, subject, email, contact_number) 
      VALUES ($1, $2, $3, $4) 
      RETURNING id, name, subject, email, contact_number, created_at AS "createdAt"
    `;
    const values = [name, subject, email, contactNumber];

    const result = await db.query(createTeacherRecord, values);

    if (!result.rows || result.rows.length === 0) {
      res.status(500).json({ error: "Failed to create teacher record." });
      return;
    }

    res.status(201).json(result.rows[0]);
  } catch (error: any) {

    if (error.code === "23505") {
      res.status(409).json({
        error: "A teacher with this email address already exists.",
      });
      return;
    }

    next(error);
  }
};

export const getTeachers = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const shouldFilterAvailableOnly = req.query.status === "available";

    const getAllTeachersQuery = `
      SELECT name, subject, email, contact_number AS "contactNumber"
      FROM teachers
      ORDER BY created_at ASC
    `;

    const getAvailableTeachersQuery = `
      SELECT t.name, t.email
      FROM teachers t
      LEFT JOIN classes c ON t.id = c.teacher_id
      WHERE c.teacher_id IS NULL
      ORDER BY t.name ASC
    `;

    const activeSqlQuery = shouldFilterAvailableOnly
      ? getAvailableTeachersQuery
      : getAllTeachersQuery;

    const result = await db.query(activeSqlQuery);

    res.status(200).json({ data: result.rows });
    return;
  } catch (error) {
    next(error);
  }
};
