import dotenv from "dotenv"
dotenv.config()
import express, { type Request, type Response } from "express"
import teacherRoutes from "./routes/teacher-routes.js"
import classRoutes from "./routes/class-routes.js"
import { errorHandler } from "./middleware/errorHandler.js"

const app  = express()
app.use(express.json())

app.get("/", (req: Request, res: Response) => {
    res.send("Server is running")
})

app.get("/api/health", (req: Request, res: Response) => {
    res.send("API is healthy")
})

app.use('/api/teachers', teacherRoutes);
app.use('/api/classes', classRoutes);


app.use(errorHandler);


export default app