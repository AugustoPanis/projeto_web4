import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync, existsSync } from 'fs';

const renderPath = '/etc/secrets/firebaseServiceAccount.json';
const localPath = new URL('./firebaseServiceAccount.json', import.meta.url);

const serviceAccount = JSON.parse(
  readFileSync(existsSync(renderPath) ? renderPath : localPath, 'utf-8')
);

if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
  });
}

export const authAdmin = getAuth();