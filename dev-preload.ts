/**
 * Preload script for dev mode (`bun src/entrypoints/cli.tsx`).
 * Defines MACRO globals that are normally inlined at build time by build.ts.
 */
;(globalThis as any).MACRO = {
  VERSION: '2.1.88-dev',
  BUILD_TIME: new Date().toISOString(),
  ISSUES_EXPLAINER: 'report the issue at https://github.com/anthropics/claude-code/issues',
  FEEDBACK_CHANNEL: 'https://github.com/anthropics/claude-code/issues',
  PACKAGE_URL: 'https://www.npmjs.com/package/@anthropic-ai/claude-code',
  NATIVE_PACKAGE_URL: 'https://www.npmjs.com/package/@anthropic-ai/claude-code',
  VERSION_CHANGELOG: '',
}
