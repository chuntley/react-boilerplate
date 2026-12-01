import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		react(),
		babel({
			presets: [reactCompilerPreset()],
		}),
	],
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
