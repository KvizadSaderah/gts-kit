/**
 * Detect the language/format of a file based on its name
 * Used for syntax highlighting in the raw code viewer
 */
export function detectFileLanguage(fileName: string): 'yaml' | 'typescript' | 'json' {
  const lower = fileName.toLowerCase()

  if (lower.endsWith('.yaml') || lower.endsWith('.yml')) {
    return 'yaml'
  }

  if (lower.endsWith('.tsp') || lower.endsWith('.ts')) {
    return 'typescript'
  }

  // Default to JSON for .json, .jsonc, .gts, and any other files
  return 'json'
}
