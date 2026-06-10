import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from "swagger-ui-express";
import { Router } from "express";


const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "School Administration Management API",
      version: "1.0.0",
      description: "API documentation for teachers and classes",
    },
    servers: [
      {
        url: process.env.VERCEL_ENV === "production" 
          ? process.env.BACKEND_URL
          : process.env.REVERSE_PROXY_URL, 
        description: "Target Server",
      },
    ],
  },
  
  apis: [
  "./*.{ts,js}",
  "./src/*.{ts,js}",
  "./routes/*.{ts,js}",
  "./src/routes/*.{ts,js}",
  "./src/docs/openapi/*.{ts, js}"
] 
};

const swaggerSpec = swaggerJsdoc(options);
const swaggerRouter = Router();
swaggerRouter.use("/", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default swaggerRouter;
