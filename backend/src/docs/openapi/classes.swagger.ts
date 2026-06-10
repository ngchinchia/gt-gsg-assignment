
/**
 * @swagger
 * /api/classes:
 *   get:
 *     summary: Retrieve a list of classes
 *     description: Fetches all classes ordered by level and name, including their assigned form teacher details.
 *     tags: [Classes]
 *     security:
 *     - AuthToken: []
 *     responses:
 *       200:
 *         description: A JSON object containing class entities wrapped inside a 'data' array property.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       level:
 *                         type: string
 *                         example: "Primary 1"
 *                       name:
 *                         type: string
 *                         example: "Class A"
 *                       formTeacher:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: "Mary"
 *             example:
 *               data:
 *                 - level: "Primary 1"
 *                   name: "Class A"
 *                   formTeacher:
 *                     name: "Mary"
 *                 - level: "Primary 2"
 *                   name: "Class B"
 *                   formTeacher:
 *                     name: "Jane Doe"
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

/**
 * @swagger
 * /api/classes:
 *   post:
 *     summary: Add a new class
 *     description: Creates a new class and links it to an existing teacher using their email address.
 *     tags: [Classes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - level
 *               - name
 *               - teacherEmail
 *             properties:
 *               level:
 *                 type: string
 *                 example: "Primary 2"
 *               name:
 *                 type: string
 *                 example: "Class 1B"
 *               teacherEmail:
 *                 type: string
 *                 format: email
 *                 example: "Mary@gmail.com"
 *     responses:
 *       201:
 *         description: Class created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 level:
 *                   type: string
 *                   example: "Primary 2"
 *                 name:
 *                   type: string
 *                   example: "Class 1B"
 *                 teacherEmail:
 *                   type: string
 *                   example: "Mary@gmail.com"
 *       404:
 *         description: Not Found. The assigned teacher email does not exist.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "The assigned teacher does not exist."
 *       409:
 *         description: Conflict. Database constraint violation.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *             examples:
 *               teacherAssigned:
 *                 summary: Teacher already assigned
 *                 value:
 *                   error: "This teacher is already assigned to another class."
 *               classExists:
 *                 summary: Class combination exists
 *                 value:
 *                   error: "This class name & level already existed"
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
