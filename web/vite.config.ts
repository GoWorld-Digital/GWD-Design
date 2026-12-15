import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const REPO_ASSET_MOUNTS: ReadonlyArray<{ prefix: string; root: string }> = [
  { prefix: 'pilots/', root: path.resolve(REPO_ROOT, 'pilots') },
  { prefix: 'factory/', root: path.resolve(REPO_ROOT, 'factory') },
  {
    prefix: 'open-design/frames/',
    root: path.resolve(REPO_ROOT, 'adapted', 'open-design', 'frames'),
  },
  {
    prefix: 'sources/design-prompts/',
    root: path.resolve(REPO_ROOT, 'sources', 'design-prompts'),
  },
];

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function resolveSafeRepoAsset(rawPathname: string): string | null {
  if (!rawPathname.startsWith('/repo-assets/')) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPathname.slice('/repo-assets/'.length));
  } catch {
    return null;
  }

  if (decoded.includes('\0') || decoded.includes('\\')) return null;

  const cleanSegments = decoded.split('/').filter((seg) => seg.length > 0);
  if (
    cleanSegments.some(
      (seg) => seg === '.' || seg === '..' || seg === '.git' || seg.startsWith('.'),
    )
  ) {
    return null;
  }

  const normalizedRel = cleanSegments.join('/');
  const mount = REPO_ASSET_MOUNTS.find(
    (m) => normalizedRel === m.prefix.slice(0, -1) || normalizedRel.startsWith(m.prefix),
  );
  if (!mount || !fs.existsSync(mount.root)) return null;

  const mountReal = fs.realpathSync(mount.root);
  const subRel =
    normalizedRel === mount.prefix.slice(0, -1)
      ? ''
      : normalizedRel.slice(mount.prefix.length);

  let target = path.resolve(mountReal, subRel);
  if (!target.startsWith(mountReal + path.sep) && target !== mountReal) {
    return null;
  }

  if (!fs.existsSync(target)) return null;

  let stat = fs.statSync(target);
  if (stat.isDirectory()) {
    const indexPath = path.join(target, 'index.html');
    if (!fs.existsSync(indexPath)) return null;
    target = indexPath;
    stat = fs.statSync(target);
  }

  if (!stat.isFile()) return null;

  const realTarget = fs.realpathSync(target);
  if (!realTarget.startsWith(mountReal + path.sep)) {
    return null;
  }

  return realTarget;
}

function repoAssetsMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
): void {
  const url = req.url ?? '';
  const pathname = url.split('?')[0] ?? '';

  if (!pathname.startsWith('/repo-assets/')) {
    next();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveSafeRepoAsset(pathname);
  if (!filePath) {
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
  const stat = fs.statSync(filePath);
  const totalSize = stat.size;

  res.setHeader('Content-Type', contentType);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-cache');

  const rangeHeader = req.headers.range;
  if (rangeHeader && req.method === 'GET' && totalSize > 0) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (match) {
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(Number.parseInt(match[2], 10), totalSize - 1) : totalSize - 1;
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end && start < totalSize) {
        res.statusCode = 206;
        res.setHeader('Content-Range', `bytes ${start}-${end}/${totalSize}`);
        res.setHeader('Content-Length', String(end - start + 1));
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
    }
    res.statusCode = 416;
    res.setHeader('Content-Range', `bytes */${totalSize}`);
    res.end();
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Length', String(totalSize));

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

function gwdPlatformPlugin(): Plugin {
  return {
    name: 'gwd-platform-assets-and-spa',
    configureServer(server) {
      server.middlewares.use(repoAssetsMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(repoAssetsMiddleware);
      return () => {
        server.middlewares.use((req, res, next) => {
          const url = req.url ?? '';
          const pathname = url.split('?')[0] ?? '';
          if (
            (req.method !== 'GET' && req.method !== 'HEAD') ||
            pathname.startsWith('/repo-assets/') ||
            pathname.startsWith('/data/') ||
            pathname.startsWith('/assets/') ||
            pathname === '/llms.txt' ||
            pathname === '/llms-full.txt' ||
            path.posix.extname(pathname) !== ''
          ) {
            next();
            return;
          }

          const distIndex = path.resolve(__dirname, 'dist', 'index.html');
          if (!fs.existsSync(distIndex)) {
            next();
            return;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          if (req.method === 'HEAD') {
            res.end();
            return;
          }
          fs.createReadStream(distIndex).pipe(res);
        });
      };
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const fallback404 = path.join(distDir, '404.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, fallback404);
      }
    },
  };
}

export default defineConfig({
  appType: 'spa',
  plugins: [react(), gwdPlatformPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  preview: {
    port: 4173,
    strictPort: false,
  },
});
