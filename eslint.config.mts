import tsparser from "@typescript-eslint/parser";
import { defineConfig } from "eslint/config";
import globals from "globals";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
	{ ignores: ["main.js", "coverage/", "node_modules/", "eslint.config.mts", "tools/**"] },
	...obsidianmd.configs.recommended,
	{
		files: ["**/*.ts"],
		languageOptions: {
			parser: tsparser,
			parserOptions: { project: "./tsconfig.json", tsconfigRootDir: import.meta.dirname },
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			"@typescript-eslint/no-non-null-assertion": "off",
			"obsidianmd/ui/sentence-case": "warn",
		},
	},
	{
		files: ["**/*.mjs"],
		languageOptions: { globals: { ...globals.node } },
		rules: {
			"obsidianmd/no-nodejs-modules": "off",
			"obsidianmd/rule-custom-message": "off",
		},
	},
	{
		// Node fixture scripts own a deliberately fixed configDir and do not run in a popout window.
		files: ["tests/**/*.mjs"],
		rules: { "obsidianmd/hardcoded-config-path": "off", "obsidianmd/prefer-window-timers": "off" },
	},
	{
		// A copy of BaseStudio's recorder, kept as it is there (see its header).
		files: ["tests/screencast.mjs"],
		linterOptions: { reportUnusedDisableDirectives: "off" },
		rules: { "eslint-comments/disable-enable-pair": "off", "obsidianmd/no-global-this": "off" },
	},
	{ files: ["vitest.config.ts"], rules: { "obsidianmd/no-nodejs-modules": "off" } },
	{ files: ["tests/**/*.ts"], rules: { "obsidianmd/prefer-create-el": "off" } },
]);
