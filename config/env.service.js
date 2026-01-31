import dotenv from 'dotenv';

dotenv.config({ path: './config/.env' });
const databaseUri = process.env.DATABASE_URI;
const databaseName = process.env.DATABASE_NAME;

export { databaseUri, databaseName };