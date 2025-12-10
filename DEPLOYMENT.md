# Deployment Guide - GitHub Pages

## Overview
This e-commerce website is configured to deploy automatically to GitHub Pages using GitHub Actions.

## Setup Instructions

### 1. Enable GitHub Pages
1. Go to your GitHub repository: https://github.com/gnualdagrey/e-commerce
2. Click on **Settings** tab
3. In the left sidebar, click on **Pages**
4. Under **Build and deployment**:
   - **Source**: Select "GitHub Actions"
   - (Do NOT select "Deploy from a branch")

### 2. Automatic Deployment
Once GitHub Pages is enabled with GitHub Actions as the source:
- Every push to the `main` branch will automatically trigger a deployment
- The GitHub Actions workflow will:
  1. Install dependencies
  2. Build the project
  3. Deploy to GitHub Pages

### 3. View Your Deployment
- **Deployment URL**: https://gnualdagrey.github.io/e-commerce/
- You can check the deployment status in the **Actions** tab of your repository
- The first deployment may take 2-3 minutes to complete

### 4. Manual Deployment (Alternative)
If you prefer to deploy manually from your local machine:

```bash
npm run deploy
```

This will build the project and push to the `gh-pages` branch.

## Configuration Files

### vite.config.js
- **base**: Set to `/e-commerce/` to match the repository name
- This ensures all assets load correctly on GitHub Pages

### .github/workflows/deploy.yml
- Automated deployment workflow
- Triggers on push to `main` branch
- Builds and deploys the `dist` folder

## Troubleshooting

### 404 Error
If you see a 404 error:
1. Verify the `base` path in `vite.config.js` matches your repository name
2. Check that GitHub Pages is enabled in repository settings
3. Ensure the deployment workflow completed successfully in the Actions tab

### Build Failures
If the deployment fails:
1. Check the Actions tab for error logs
2. Ensure all dependencies are listed in `package.json`
3. Test the build locally: `npm run build`

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes
- The deployment uses Node.js 20
- The build output is in the `dist` folder (gitignored)
- GitHub Actions requires proper permissions (already configured in the workflow)
