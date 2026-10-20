import { spawnSync } from 'node:child_process';

// Opt-in per deployment: secrets remain in the existing Vercel build environment.
// Normal local builds never make a model request.
if (process.env.REBUILD_RESUME_INDEX === '1') {
  const result = spawnSync(process.execPath, ['scripts/build-embeddings.mjs'], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status || 1;
}
