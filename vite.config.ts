import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

/**
 * Staging (eldora.dev) builds this same landing. As written for production it
 * sends visitors to app.eldora.do, and its docs tell them to bookmark
 * app.eldora.do while they read it on eldora.dev, which is what phishing
 * scanners flag. Every non-production build is noindex, disallows crawling,
 * carries the mode in its title and, when VITE_APP_URL is set, points every
 * app.eldora.do reference in the shell and in src/ at that app instead.
 * Production builds are untouched.
 */
function nonProductionSite(mode: string, appUrl: string | undefined): Plugin {
  const app = appUrl ? new URL(appUrl) : null;
  const pointAtApp = (code: string) =>
    app
      ? code
          .replace(/https:\/\/app\.eldora\.do\b/g, app.origin)
          .replace(/\bapp\.eldora\.do\b/g, app.host)
      : code;

  return {
    name: "eldora-non-production-site",
    enforce: "pre",
    transform(code, id) {
      if (!id.startsWith(path.resolve(__dirname, "src"))) return null;
      return code.includes("app.eldora.do") ? pointAtApp(code) : null;
    },
    transformIndexHtml(html) {
      return pointAtApp(html)
        .replace(/<title>([^<]*)<\/title>/, `<title>$1 (${mode})</title>`)
        .replace(
          "</head>",
          `  <meta name="robots" content="noindex, nofollow" />\n  </head>`,
        );
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: "User-agent: *\nDisallow: /\n",
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_APP_URL } = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [
      react(),
      tailwindcss(),
      mode !== "production" && nonProductionSite(mode, VITE_APP_URL),
    ],
    build: {
      rollupOptions: {
        input: {
          landing: path.resolve(__dirname, "index.html"),
          help: path.resolve(__dirname, "help.html"),
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
