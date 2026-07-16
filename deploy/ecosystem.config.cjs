/**
 * PM2 process file for the three ILS apps.
 *
 * Usage (on the VPS, from the repo root after build):
 *   pm2 start deploy/ecosystem.config.cjs
 *   pm2 save
 *   pm2 startup
 *
 * Replace /var/www/ils-website with your actual deploy path.
 * Ensure each app has its production env file (see docs/PHASE_6_DEPLOYMENT.md).
 */

const ROOT = "/var/www/ils-website";

module.exports = {
  apps: [
    {
      name: "ils-api",
      cwd: `${ROOT}/apps/api`,
      script: "dist/index.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 4000,
      },
      // Prefer loading secrets from the process environment or a dotenv file
      // managed outside git. Example with dotenv-cli:
      //   script: "node",
      //   args: "--env-file=.env.local dist/index.js",
    },
    {
      name: "ils-web",
      cwd: `${ROOT}/apps/web`,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
    {
      name: "ils-admin",
      cwd: `${ROOT}/apps/admin`,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3001,
      },
    },
  ],
};
