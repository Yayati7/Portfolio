import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      // LeetCode sends no CORS headers, so the browser goes through the dev server.
      "/api/leetcode": {
        target: "https://leetcode.com",
        changeOrigin: true,
        rewrite: () => "/graphql",
        headers: { origin: "https://leetcode.com", referer: "https://leetcode.com" },
      },
    },
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
