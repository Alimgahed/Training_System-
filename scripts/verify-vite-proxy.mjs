import assert from 'node:assert/strict';
import { createServer as createHttpServer } from 'node:http';
import { createServer } from 'vite';
import { once } from 'node:events';
import { retryRead } from '../src/core/api/queryRetry.ts';

const upstream = createHttpServer((_req, res) => res.writeHead(401).end());
upstream.listen(0, '127.0.0.1');
await once(upstream, 'listening');
process.env.TRAINING_API_URL = 'http://127.0.0.1:' + upstream.address().port;
const vite = await createServer({ logLevel: 'silent', server: { host: '127.0.0.1', port: 0, hmr: false } });
try {
  await vite.listen();
  const address = 'http://127.0.0.1:' + vite.httpServer.address().port + '/api/work-centers';
  const initial = await fetch(address);
  assert.equal(initial.status, 401);
  assert.equal(initial.headers.has('x-training-proxy-error'), false);
  upstream.close();
  await once(upstream, 'close');
  const failure = await fetch(address);
  assert.equal(failure.status, 502);
  assert.equal(failure.headers.get('x-training-proxy-error'), 'connection-refused');
  assert.equal(retryRead(0, {response:{status: failure.status, headers: Object.fromEntries(failure.headers)}}), false);
  console.log('PASS: Vite preserves 401 and flags refused connections without automatic retries.');
} finally {
  if (upstream.listening) upstream.close();
  await vite.close();
}
