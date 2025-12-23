# Stage 1: Build dependencies
FROM node:20-slim AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy application files
COPY server.js .
COPY public ./public

# Stage 2: Production image
FROM node:20-slim

WORKDIR /app

# Copy necessary files from the builder stage
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/server.js .
COPY --from=builder /app/public ./public

# Expose the port Cloud Run expects
ENV PORT 8080
EXPOSE 8080

CMD ["node", "server.js"]
