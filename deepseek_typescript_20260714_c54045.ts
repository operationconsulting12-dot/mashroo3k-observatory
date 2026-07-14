import { createHash } from 'crypto';

export function generateContentHash(url: string, title: string, publishedAt: Date): string {
  return createHash('sha256')
    .update(`${url}|${title}|${publishedAt.toISOString()}`)
    .digest('hex');
}