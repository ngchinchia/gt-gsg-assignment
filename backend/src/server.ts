import express, { type Request, type Response } from "express"

const app  = express()

app.use((req, _res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

app.get("/", (req: Request, res: Response) => {
    res.send("Server is running")
})

app.get("/api/health", (req: Request, res: Response) => {
    res.send("API is healthy")
})

app.get("/api/test", (req: Request, res: Response) => {
    res.send("Test is healthy")
})

app.get("/api/hello", (req: Request, res: Response) => {
    res.send("API is healthy v999")
})

app.get("/api/hehe", (req: Request, res: Response) => {
    res.send("API is healthy v999")
})

app.get("/api/dd", (req: Request, res: Response) => {
    res.send("API is healthy v999")
})

app.get("/api/ee", (req: Request, res: Response) => {
    res.send("API is healthy v999")
})

app.get("/api/cb", (req: Request, res: Response) => {
    res.send("API is healthy v")
})




export default app