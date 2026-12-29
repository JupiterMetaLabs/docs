// Public web server: answers /api/zara and hands everything else to `serve`.
import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createZara } from './zara.mjs';

const PORT = Number(process.env.PORT) || 8080;
const STATIC_PORT = PORT === 8081 ? 8082 : 8081;

let pages = [];
try {
  pages = JSON.parse(readFileSync('build/docs-content.json', 'utf8')).pages;
} catch (err) {
  console.error(`[zara] Could not read docs-content.json: ${err.message}`);
}
const zara = createZara({ env: process.env, pages });

// The static server doesn't need the key, so it doesn't get it.
const { GEMINI_API_KEY, ...staticEnv } = process.env;
const files = spawn('serve', ['build', '-l', `tcp://127.0.0.1:${STATIC_PORT}`], { stdio: 'inherit', env: staticEnv });
files.on('error', err => { console.error(err.message); process.exit(1); });
files.on('exit', code => process.exit(code ?? 0)); // the container ends with it, and the host restarts it
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => files.kill(signal));

function toStatic(req, res) {
  const upstream = http.request(
    { host: '127.0.0.1', port: STATIC_PORT, method: req.method, path: req.url, headers: req.headers },
    reply => {
      res.writeHead(reply.statusCode, reply.headers);
      reply.pipe(res);
    },
  );
  upstream.on('error', () => {
    if (!res.headersSent) res.writeHead(502);
    res.end();
  });
  res.on('close', () => upstream.destroy());
  req.pipe(upstream);
}

const server = http.createServer((req, res) => {
  if (req.url.split('?')[0] !== '/api/zara') return toStatic(req, res);
  zara(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
});

// Listen only once the static files can be served.
(function waitForFiles(tries = 0) {
  http.get({ host: '127.0.0.1', port: STATIC_PORT, path: '/' }, reply => {
    reply.resume();
    server.listen(PORT);
  }).on('error', () => {
    if (tries > 100) process.exit(1);
    setTimeout(waitForFiles, 100, tries + 1);
  });
})();
