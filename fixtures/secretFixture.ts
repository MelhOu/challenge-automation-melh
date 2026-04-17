import { test as baseTest, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { getEncryptedSecret } from '../helpers/encryption';

const readSecret = (): string => {
  const env = (process.env.ENVIRONMENT || 'qa').trim();
  const filePath = path.resolve(__dirname, `../.env.${env}`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const match = content.match(/^SECRET_KEY=(.+)$/m);
  if (!match) throw new Error(`SECRET_KEY not found in .env.${env}`);
  return match[1].trim();
};

export const test = baseTest.extend<{ logSecret: void }>({
  logSecret: [async ({}, use) => {
    console.log('Encrypted secret:', getEncryptedSecret(readSecret()));
    await use();
  }, { auto: false }],
});

export { expect };
