import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The service reads the same variables.
const serviceAddr =
  process.env.LOCAL_REFACTOR_ADDR ?? `127.0.0.1:${process.env.LOCAL_REFACTOR_PORT ?? "7373"}`;

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": `http://${serviceAddr}`,
    },
  },
});

