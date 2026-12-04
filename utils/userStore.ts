import fs from 'fs';
import path from 'path';

const filePath = path.resolve(process.cwd(), 'testData', 'generatedUser.json');

export interface SavedUser {
  email: string;
  password: string;
}

export function saveUser(user: SavedUser): void {
  fs.writeFileSync(filePath, JSON.stringify(user, null, 2), 'utf-8');
}

export function getUser(): SavedUser {
  if (!fs.existsSync(filePath)) {
    throw new Error('generatedUser.json not found. Run the registration test first.');
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}