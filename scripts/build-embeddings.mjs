#!/usr/bin/env node
/** Optional semantic index: built from the same public copy as the resume. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { resumeRecords, passageText } from '../lib/resume-search.mjs';

const REPO_ROOT = resolve(new URL('..', import.meta.url).pathname);
const OUT_PATH = resolve(REPO_ROOT, 'data/resume_index.json');
const envFile = resolve(REPO_ROOT, '.env.local');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const separator = line.indexOf('=');
    if (separator < 0) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '');
    if (/^[A-Z0-9_]+$/.test(key) && !process.env[key]) process.env[key] = value;
  }
}
const BASE_URL = process.env.ARK_EMBEDDING_BASE_URL || 'https://ark.cn-beijing.volces.com/api/coding/v3';
const MODEL = process.env.ARK_EMBEDDING_MODEL || 'doubao-embedding-vision';

async function main() {
  if (!process.env.ARK_API_KEY || process.env.ARK_API_KEY === '[SENSITIVE]') throw new Error('A usable server-side ARK_API_KEY is required only when rebuilding semantic vectors. Keyword search works without it.');
  const records = [];
  let dimensions = 0;
  let resolvedModel = MODEL;
  for (const record of resumeRecords) {
    const embedded = { ...record };
    for (const lang of ['en', 'zh']) {
      const response = await fetch(`${BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL}/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.ARK_API_KEY}` },
        body: JSON.stringify({ model: MODEL, input: [passageText(record[lang])], encoding_format: 'float' }),
      });
      if (!response.ok) throw new Error(`Embedding request failed with HTTP ${response.status}`);
      const body = await response.json();
      const raw = body?.data?.[0]?.embedding;
      const vector = Array.isArray(raw?.[0]) ? raw[0] : raw;
      if (!Array.isArray(vector) || !vector.length || !vector.every(Number.isFinite)) throw new Error('Invalid embedding vector');
      if (dimensions && dimensions !== vector.length) throw new Error('Embedding dimensions changed during the build');
      dimensions = vector.length;
      resolvedModel = body.model ?? MODEL;
      embedded[lang] = { ...record[lang], embedding: vector };
      console.log(`${record.id} ${lang}: ${dimensions} dimensions`);
    }
    records.push(embedded);
  }
  // Replace the cache only after every vector has been validated.
  writeFileSync(OUT_PATH, JSON.stringify({
    provider: 'volcengine', base_url: BASE_URL, model: resolvedModel,
    dimensions, generated_at: new Date().toISOString(), records,
  }) + '\n');
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
