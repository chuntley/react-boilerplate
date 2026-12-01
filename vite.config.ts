import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react()],
	resolve: {
		tsconfigPaths: true,
	},
	test: {
		environment: "happy-dom",
		dir: "src",
		coverage: { include: ["src/**/*.{ts,tsx}"] },
		setupFiles: ["./src/test-setup.ts"],
	},
});
