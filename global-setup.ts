import * as dotenv from 'dotenv';
import * as path from 'path';

export default async function globalSetup(): Promise<void> {
  const env = (process.env.ENVIRONMENT || 'qa').trim();
  dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });
  console.log(`Loaded environment: ${env}`);
}
