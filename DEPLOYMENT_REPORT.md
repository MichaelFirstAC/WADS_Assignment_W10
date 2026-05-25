# Deployment Report

Repository: `WADS_Assignment_W10`

## Summary

The Next.js assignment was prepared for Docker-based deployment and packaged for GitHub submission.

## Deployment Steps

1. Built the application with `npm run build`.
2. Prepared the production Docker image using the project `Dockerfile`.
3. Confirmed the Compose-based runtime setup in `docker-compose.yml`.
4. Kept the server deployment template in `docker-compose.server.yml` for remote hosting.
5. Added a `.gitignore` that excludes build output, local dependencies, and generated report artifacts.

## Current Status

- Source files are kept in the repository.
- Generated output such as `.next/`, `node_modules/`, and submission artifacts are excluded.
- The codebase is ready to be pushed to GitHub and used for Docker deployment.
