
/**
 * @swagger
 * /api/teachers:
 *   post:
 *     summary: Register a new teacher record
 *     description: Creates a new teacher record inside the database using the payload validation guidelines.
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - subject
 *               - email
 *               - contactNumber
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Jane Doe"
 *               subject:
 *                 type: string
 *                 example: "Mathematics"
 *               email:
 *                 type: string
 *                 example: "jane.doe@school.com"
 *               contactNumber:
 *                 type: string
 *                 example: "89203108"
 *     responses:
 *       201:
 *         description: Teacher record created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "teacher_67890"
 *                 message:
 *                   type: string
 *                   example: "Teacher registered successfully."
 *       400:
 *         description: Bad Request. Input validation failed.
 *       409:
 *         description: Conflict. A teacher with this email address already exists.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Email address is already in use."
 *       500:
 *         description: Internal Server Error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected server error occurred."
 */

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     summary: Retrieve a list of teachers
 *     description: Fetches all registered teachers by default, or filters down to available teachers not assigned to any classes.
 *     tags: [Teachers]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [available]
 *         required: false
 *         description: Pass 'available' to filter out teachers without assigned classes.
 *     responses:
 *       200:
 *         description: A JSON object containing teacher entities wrapped inside a 'data' array property.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     oneOf:
 *                       - type: object
 *                         description: Full details (Returned when status is NOT 'available')
 *                         properties:
 *                           name:
 *                             type: string
 *                           subject:
 *                             type: string
 *                           email:
 *                             type: string
 *                           contactNumber:
 *                             type: string
 *                       - type: object
 *                         description: Limited details (Returned when status equals 'available')
 *                         properties:
 *                           name:
 *                             type: string
 *                           email:
 *                             type: string
 *             examples:
 *               allTeachers:
 *                 summary: Default response (All Teachers)
 *                 description: Returned when the status query parameter is omitted.
 *                 value:
 *                   data:
 *                     - name: "Mary"
 *                       subject: "Mathematics"
 *                       email: "Mary@gmail.com"
 *                       contactNumber: "68129414"
 *                     - name: "Jane Doe"
 *                       subject: "Mathematics"
 *                       email: "jane.doe@school.com"
 *                       contactNumber: "89203108"
 *               availableTeachers:
 *                 summary: Filtered response (status=available)
 *                 description: Returned when passing ?status=available. Only shows unassigned teachers with limited fields.
 *                 value:
 *                   data:
 *                     - name: "Mary"
 *                       email: "Mary@gmail.com"
 *                     - name: "Jane Doe"
 *                       email: "jane.doe@school.com"
 *       500:
 *         description: Internal Server Error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "An unexpected server error occurred."
 */
