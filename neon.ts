import { defineConfig } from "@neon/config/v1";

// Showcase runs on Vercel. Postgres is queried with the serverless driver;
// screenshots are public_read Object Storage URLs, so the browser loads them
// with no Function and no credentials.
export default defineConfig({
  buckets: {
    screenshots: { access: "public_read" },
  },
});
