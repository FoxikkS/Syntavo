import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      // Lets `npm run dev` talk to the Go backend started with
      // `go run ./backend/cmd -headless -port 3000`.
      "/redact": "http://127.0.0.1:3000",
    },
  },
});
