# =========================================================================
# STAGE 1: Base Environment
# =========================================================================
FROM node:22-slim AS base

WORKDIR /app
# Copy dependency manifests first to leverage Docker layer caching
COPY package*.json ./

# =========================================================================
# STAGE 2: Development (Your docker-compose stops here)
# =========================================================================
FROM base AS development
# Install ALL dependencies (including devDependencies like Vite/Tailwind)
RUN npm install
# Copy the rest of the local source code
COPY . .
EXPOSE 5173
# Start the Vite development hot-reloading server
CMD ["npm", "run", "dev"]

# =========================================================================
# STAGE 3: Production Builder
# =========================================================================
FROM base AS builder
# Use npm ci for clean, exact installations during automated builds
RUN npm ci
COPY . .
# Compiles React Router v7 into optimized build/server and build/client folders
RUN npm run build

# =========================================================================
# STAGE 4: Production Runner (Final lightweight container)
# =========================================================================
FROM node:24-slim AS production
WORKDIR /app
ENV NODE_ENV=production

# Copy manifests and install ONLY runtime/production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy only the compiled output from the builder stage
COPY --from=builder /app/build ./build

EXPOSE 3000
# Runs the production server (typically using react-router-serve)
CMD ["npm", "run", "start"]
