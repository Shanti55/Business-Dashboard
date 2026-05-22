import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

/** `server/.env` — works no matter which directory you run Node from */
const serverRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = join(serverRoot, '.env');

const result = dotenv.config({ path: envPath });

if (result.error) {
  console.warn(`[env] Could not load ${envPath} — using process environment only.`);
}

/** Local dev convenience — set a real secret in production */
if (!process.env.JWT_SECRET?.trim() && process.env.NODE_ENV !== 'production') {
  process.env.JWT_SECRET = 'dev-jwt-secret-change-me';
}
