# GitHub Pages Deployment Setup

This project is configured to automatically deploy to GitHub Pages on every push to `main`.

## One-Time Setup Steps

After exporting this code to GitHub (via the Manus Settings → GitHub panel), complete these steps **once** in your GitHub repository:

### 1. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under **Source**, select **GitHub Actions**
4. Click **Save**

### 2. Verify Workflow Permissions

1. Go to **Settings** → **Actions** → **General**
2. Scroll to **Workflow permissions**
3. Select **Read and write permissions**
4. Check **Allow GitHub Actions to create and approve pull requests**
5. Click **Save**

### 3. Trigger Your First Deployment

Push any change to `main` (or re-run the workflow manually):

1. Go to the **Actions** tab in your repository
2. Select **Deploy to GitHub Pages**
3. Click **Run workflow** → **Run workflow**

### 4. Access Your Live Site

Once the workflow completes, your site will be live at:

```
https://<your-github-username>.github.io/<repository-name>/
```

---

## How It Works

| File | Purpose |
|------|---------|
| `.github/workflows/deploy.yml` | GitHub Actions workflow — triggers on push to `main`, builds, and deploys |
| `vite.config.github-pages.ts` | Vite config used during CI — sets the correct `base` path for GitHub Pages |

The workflow automatically detects your repository name from `GITHUB_REPOSITORY` and sets the correct base URL so all assets and routes resolve properly.

---

## Optional: Add Analytics Secrets

If you want analytics tracking to work on the GitHub Pages deployment, add these as **Repository Secrets** (Settings → Secrets and variables → Actions):

| Secret Name | Description |
|-------------|-------------|
| `VITE_ANALYTICS_ENDPOINT` | Your Umami analytics endpoint URL |
| `VITE_ANALYTICS_WEBSITE_ID` | Your Umami website ID |

---

## Troubleshooting

**Build fails with "Cannot find module" errors**
- Run `pnpm install` locally and commit the updated `pnpm-lock.yaml`

**Site loads but assets are missing (404s)**
- Ensure the repository name in `vite.config.github-pages.ts` matches your actual GitHub repo name exactly

**Workflow has no permission to deploy**
- Re-check Step 2 above (Workflow permissions)
