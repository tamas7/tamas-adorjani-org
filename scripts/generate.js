import { readFileSync, writeFileSync } from 'fs';
import matter from 'gray-matter';

const src = readFileSync('data.md', 'utf-8');
const { data, content } = matter(src);

writeFileSync('public/api/profile', JSON.stringify(data, null, 2), 'utf-8');
console.log('✓ public/api/profile');

writeFileSync('public/llms.txt', content.trim() + '\n', 'utf-8');
console.log('✓ public/llms.txt');
