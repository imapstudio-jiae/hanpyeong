import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMAGES_DIR = path.resolve(__dirname, 'public/images');
const SITE_CONFIG_PATH = path.resolve(__dirname, 'src/data/siteConfig.js');
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

function updateSiteConfigHeroImage(imageSrc) {
  const source = fs.readFileSync(SITE_CONFIG_PATH, 'utf8');
  const updated = source.replace(
    /imageSrc:\s*'[^']*'/,
    `imageSrc: '${imageSrc}'`
  );
  fs.writeFileSync(SITE_CONFIG_PATH, updated, 'utf8');
}

function removeExistingHeroFiles() {
  if (!fs.existsSync(IMAGES_DIR)) return;
  for (const file of fs.readdirSync(IMAGES_DIR)) {
    if (file.startsWith('hero-main.')) {
      fs.unlinkSync(path.join(IMAGES_DIR, file));
    }
  }
}

function devHeroImagePlugin() {
  return {
    name: 'dev-hero-image-upload',
    configureServer(server) {
      server.middlewares.use('/api/dev-hero-image', (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (req.method === 'DELETE') {
          try {
            removeExistingHeroFiles();
            updateSiteConfigHeroImage('');
            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, imageSrc: '' }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
          return;
        }

        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
          return;
        }

        const chunks = [];
        let totalBytes = 0;
        let aborted = false;

        req.on('data', (chunk) => {
          totalBytes += chunk.length;
          if (totalBytes > MAX_UPLOAD_BYTES * 1.4) {
            aborted = true;
            res.statusCode = 413;
            res.end(JSON.stringify({ ok: false, error: '이미지 용량이 너무 큽니다 (최대 15MB).' }));
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('end', () => {
          if (aborted) return;
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(
              body.dataUrl || ''
            );
            if (!match) {
              res.statusCode = 400;
              res.end(
                JSON.stringify({
                  ok: false,
                  error: 'PNG, JPG, WEBP, GIF 형식의 이미지 파일만 업로드할 수 있습니다.',
                })
              );
              return;
            }

            const rawExt = match[1].toLowerCase();
            const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
            const buffer = Buffer.from(match[2], 'base64');

            if (buffer.length > MAX_UPLOAD_BYTES) {
              res.statusCode = 413;
              res.end(JSON.stringify({ ok: false, error: '이미지 용량은 15MB 이하만 가능합니다.' }));
              return;
            }

            fs.mkdirSync(IMAGES_DIR, { recursive: true });
            removeExistingHeroFiles();

            const targetFile = `hero-main.${ext}`;
            fs.writeFileSync(path.join(IMAGES_DIR, targetFile), buffer);

            const publicSrc = `/images/${targetFile}`;
            updateSiteConfigHeroImage(publicSrc);

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, imageSrc: publicSrc }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devHeroImagePlugin()],
});
