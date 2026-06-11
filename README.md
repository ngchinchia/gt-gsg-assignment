# Full Stack Coding Assessment

## Tech Stack

* React Router v7 (SPA)
* Tailwind CSS
* shadcn/ui
* Node.js
* Express.js
* PostgreSQL
* Nginx
* Docker

## Deployment

Application is deployed on Vercel.

For simplicity sake, all commits are pushed directly to main instead of using a seperate branch.
Working across team should create their own feat branch and submit a merge request.

---

## Prerequisites

* Docker 22.0 or above

---

## Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Create Environment File

Create a `.env` file in the project root directory.

Copy the contents of `.env.example` into the `.env` file.

### 3. Start the Application

```bash
docker compose up --build
```

This will start:

* PostgreSQL
* Nginx
* React Frontend
* Node.js Backend

The initial build may take a few minutes.

---

## Accessing the Application

Once all containers have started successfully:

```text
Frontend:         http://localhost:5679
Backend API:      http://localhost:5679/api
Swagger API Docs: http://localhost:5679/api/docs
```

The application should now be fully operational.

Any code changes made while the Docker containers are running will automatically be reflected in real time via hot reloading.

---

## Implementation Notes & Assumptions

### Assumptions

1. The provided `.env.example` contains all required environment variables for local development.
2. No additional software installation is required beyond Docker.
3. Docker Compose handles service startup order and networking between all containers.

### Application Design Decisions

1. The API documentation did not include an `id` field in the response payload. To closely match the provided Figma design, the frontend currently generates an auto-incrementing identifier for display purposes. In a production environment, the preferred approach would be for the backend to return the resource `id` directly.

2. A form teacher can only be assigned to a single class. Therefore, the endpoint:

   ```text
   /teachers?status=available
   ```

   is used to populate the teacher selection dropdown and excludes teachers who are already assigned to a class.

3. The combination of **Class Level + Class Name** is treated as a unique pair.

4. Subjects and class levels are validated against predefined constraints based on the values specified in the Figma design.

   Examples:

   * `Primary 7` is not a valid class level.
   * `Physics` is not a valid subject.

5. The backend follows an MVC folder structure. One possible improvement would be to move database queries into a dedicated model/data-access layer instead of keeping them within controllers, further improving separation of concerns and maintainability.

6. The frontend is implemented as a component-based SPA. Server-side rendering (SSR) has been disabled, and the application is rendered entirely on the client.

---

## Security Considerations

1. Frontend form validation is implemented using Zod schemas.

2. Backend request validation is implemented using Zod middleware to ensure incoming payloads conform to expected schemas.

3. The deployed application benefits from Vercel's request body size limit of approximately 4.5 MB, helping mitigate oversized payload attacks such as JSON bombs.

4. Rate limiting is configured at **100 requests per minute per IP address** in the production deployment.

5. Bot protection is enabled through challenge requests for suspicious non-browser traffic.

6. CORS Access Allowed Origin is set to frontend domain.

7. Database constraints are implemented.

8. If deploying via containers, nginx can be configured for reverse proxy, headers, rate limiting.

9. If using docker for production, select a smaller image version to reduce attack surface, configured low-privilege non-root user inside images, consider rootless
   docker daemon setup for system level security link as follow: https://docs.docker.com/engine/security/rootless/


---

## Stopping the Application

```bash
docker compose down
```

