# Render deployment checklist

The repository is ready for a Docker-based Render Web Service. The service listens on Render's `PORT` environment variable and exposes `GET /health` for readiness checks.

## One-time setup

1. Commit and push this repository's changes to the `main` branch.
2. In Render, select **New** > **Blueprint**, connect this GitHub repository, and import `render.yaml`.
   - Rename `calculator-microservice` in `render.yaml` first if that name is already taken in your Render workspace.
   - Select the desired region and compute plan in Render if prompted.
3. Confirm these settings before creating the service:
   - Runtime: **Docker**
   - Branch: **main**
   - Dockerfile: `./Dockerfile`
   - Health check path: `/health`
   - Auto-deploy: **Off**
4. Complete the initial deploy and confirm the Render service URL returns `200` from `/health`.
5. In the Render service, open **Settings** > **Deploy Hook** and copy the deploy hook URL.
6. In GitHub, open this repository's **Settings** > **Secrets and variables** > **Actions** and add a repository secret named `RENDER_DEPLOY_HOOK_URL` with that URL as its value.

## Ongoing deploy behavior

`.github/workflows/test.yml` runs tests for every push. `.github/workflows/deploy.yml` runs only for pushes to `main`; it triggers Render only after its test job succeeds. The deploy-hook URL must remain only in the GitHub Actions secret and must never be committed.
