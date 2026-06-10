# =========================================================================
# STAGE 1: Base Environment
# =========================================================================
FROM node:22-slim AS base

WORKDIR /app

# Copy dependency manifests first to leverage Docker layer caching
COPY package*.json ./

# =========================================================================
# STAGE 2: Development (docker-compose stops here)
# =========================================================================
FROM base AS development

# Install all dependencies including TypeScript, tsx, nodemon, etc.
RUN npm install

# Copy source code
COPY . .

EXPOSE 5678

# Start development server with hot reload
CMD ["npm", "run", "dev"]

# =========================================================================
# STAGE 3: Production Builder
# =========================================================================
FROM base AS builder

# Clean install
RUN npm ci

COPY . .

# Compile TypeScript -> dist
RUN npm run build

# =========================================================================
# STAGE 4: Production Runner
# =========================================================================
FROM node:22-slim AS production

WORKDIR /app

ENV NODE_ENV=production

# Install production dependencies only
COPY package*.json ./
RUN npm ci --omit=dev

# Copy compiled output
COPY --from=builder /app/dist ./dist

EXPOSE 5678

CMD ["node", "dist/index.js"]