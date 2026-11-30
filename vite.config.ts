import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

function resolvePagesBase(): string {
  if (process.env.GITHUB_PAGES !== 'true') {
    return '/';
  }
  const configured = process.env.GITHUB_PAGES_BASE;
  if (configured !== undefined) {
    const trimmed = configured.replace(/^\/+|\/+$/g, '');
    return trimmed ? `/${trimmed}/` : '/';
  }
  const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
  if (repo) {
    return owner && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`
      ? '/'
      : `/${repo}/`;
  }
  return '/Neuroplastic.blogs/';
}

export default defineConfig(() => {
  return {
    // Project Pages serves assets below the repository name; local/Sites builds stay at /.
    base: resolvePagesBase(),
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
