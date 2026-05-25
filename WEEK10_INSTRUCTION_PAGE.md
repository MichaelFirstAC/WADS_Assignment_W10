# Week 10 Docker Deployment Flow

Use this flow to go from a local Next.js app to a Docker image, Docker Compose, a smoke test, a pushed tag, and a deployment proof.

Assumption: you already have a working Next.js app locally.

## 0. Check the app locally

From your project folder:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Make sure the app works before Dockerizing it.

## 1. Build the image

### 1.1 Create `Dockerfile`

Create a `Dockerfile` in the project root with:

```dockerfile
# ---------- Base dependencies ----------
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install

# ---------- Build stage ----------
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------- Production runner ----------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["npm", "start"]
```

Make sure `package.json` includes:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

### 1.2 Create `.dockerignore`

Create `.dockerignore` with:

```gitignore
node_modules
.next
.git
.gitignore
Dockerfile
docker-compose.yml
npm-debug.log
README.md
.env
```

### 1.3 Build the image

```bash
docker build -t nextjs-week10-app:local .
docker images
```

Expected result: an image named `nextjs-week10-app` with tag `local`.

## 2. Run the stack

Create `docker-compose.yml`:

If port 3000 is already in use on your machine, map the host to `3001` instead and keep the container on `3000`.

```yaml
services:
  web:
    image: nextjs-week10-app:local
    container_name: nextjs-week10-container
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run it:

```bash
docker compose up -d
docker ps
```

Open:

```text
http://localhost:3001
```

View logs:

```bash
docker compose logs -f
```

Stop log streaming with `Ctrl + C`.

## 3. Smoke test

```bash
curl http://localhost:3001
curl -I http://localhost:3001
docker compose logs --tail=50
docker ps
```

Expected result:

```text
HTTP/1.1 200 OK
```

## 4. Push the tag

### 4.1 Login to Docker Hub

```bash
docker login
```

### 4.1.1 Choose your Docker Hub username

Use `michaelfirstac` as your Docker Hub username in the next two commands.

### 4.2 Tag the image

Use `michaelfirstac` as your Docker Hub username.

```bash
docker tag nextjs-week10-app:local michaelfirstac/nextjs-week10-app:v1
```

### 4.3 Push the image

```bash
docker push michaelfirstac/nextjs-week10-app:v1
```

### 4.4 Confirm on Docker Hub

Open your Docker Hub repository page and confirm the `v1` image tag is listed.

Confirm the image exists in Docker Hub.

## 5. Deploy

On the server, create a new `docker-compose.yml` or use the provided `docker-compose.server.yml` template:

```yaml
services:
  web:
    image: michaelfirstac/nextjs-week10-app:v1
    container_name: nextjs-week10-deployed
    ports:
      - "80:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run:

```bash
docker compose pull
docker compose up -d
docker ps
docker inspect nextjs-week10-deployed --format='{{.Config.Image}}'
```

If you use the server template file directly, run:

```bash
docker compose -f docker-compose.server.yml pull
docker compose -f docker-compose.server.yml up -d
docker ps
docker inspect nextjs-week10-deployed --format='{{.Config.Image}}'
```

Open the server IP in a browser:

```text
http://SERVER_PUBLIC_IP
```

## 6. Proof to collect

Use these commands for submission screenshots:

```bash
docker images
docker ps
curl -I http://localhost:3000
docker compose logs --tail=100
docker inspect nextjs-week10-deployed --format='{{.Config.Image}}'
```

For a deployed server, use:

```bash
curl -I http://SERVER_PUBLIC_IP
```

## Submission checklist

- Image builds successfully
- Stack starts using Docker Compose
- Health check or `curl` test passes
- Image is pushed to Docker Hub
- Server runs the expected image tag
- Logs are clean

## Suggested demo script

### Local app

```bash
npm install
npm run dev
```

### Docker build

```bash
docker build -t nextjs-week10-app:local .
```

### Docker Compose

```bash
docker compose up -d
```

### Smoke test

```bash
curl -I http://localhost:3001
```

### Push to Docker Hub

```bash
docker login
docker tag nextjs-week10-app:local yourdockerhubusername/nextjs-week10-app:v1
docker push yourdockerhubusername/nextjs-week10-app:v1
```

### Deploy

```bash
docker compose pull
docker compose up -d
```
