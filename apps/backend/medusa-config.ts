import { loadEnv, defineConfig } from '@medusajs/framework/utils';
import { fileURLToPath } from 'url';
import path from 'path';

loadEnv(process.env.NODE_ENV || 'development', __dirname);

export default defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS || "http://localhost:3000",
      adminCors: process.env.ADMIN_CORS || "http://localhost:3000,http://localhost:7001",
      authCors: process.env.AUTH_CORS || "http://localhost:3000",
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    }
  },
  modules: [
    {
      resolve: "@medusajs/medusa/payment",
      options: {
        providers: [], // Medusa v2 includes the manual provider out of the box!
      },
    },
  ],
});
