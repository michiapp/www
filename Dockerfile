# Build with Bun
FROM oven/bun:latest AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY bun.lockb package.json ./
RUN bun install --frozen-lockfile

# Copy the rest of your project
COPY . .

# Build Astro site
RUN bun run build

# Serve static files with Nginx
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
