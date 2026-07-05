FROM node:20-bullseye-slim

# Install ffmpeg and clean apt caches
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package descriptors and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of the application source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate --schema=src/prisma/schema.prisma

# Build TypeScript code
RUN npm run build

# Expose backend port
EXPOSE 3000

ENV PORT=3000
ENV NODE_ENV=production

# Start the built application
CMD ["node", "dist/index.js"]
