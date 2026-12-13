import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    // settings for the tests (npm test)
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/setupTests.js"
    }
});
