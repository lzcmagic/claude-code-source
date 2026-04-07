// Stub: color-diff-napi is a private native module for syntax highlighting
// API must match src/native-ts/color-diff/index.ts
export class ColorDiff {
  constructor(hunk, firstLine, filePath, prefixContent) {}
  render(themeName, width, dim) { return null }
}

export class ColorFile {
  constructor(code, filePath) {}
  render(themeName, width, dim) { return null }
}

export function getSyntaxTheme(themeName) { return { theme: themeName, source: null } }

export const SyntaxTheme = {}
