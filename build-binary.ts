/**
 * Build standalone binary executables for all supported platforms.
 * Requires dist/cli.js to exist (run `bun run build.ts` first).
 *
 * Usage:
 *   bun run build-binary.ts              # build all platforms
 *   bun run build-binary.ts linux-x64    # build specific target
 */

const TARGETS = [
  { name: 'linux-x64', bunTarget: 'bun-linux-x64' },
  { name: 'linux-arm64', bunTarget: 'bun-linux-arm64' },
  { name: 'darwin-arm64', bunTarget: 'bun-darwin-arm64' },
  { name: 'darwin-x64', bunTarget: 'bun-darwin-x64' },
] as const

const fs = await import('fs/promises')
const path = await import('path')
const { execSync } = await import('child_process')

const inputFile = path.resolve('dist/cli.js')
try {
  await fs.stat(inputFile)
} catch {
  console.error('Error: dist/cli.js not found. Run `bun run build.ts` first.')
  process.exit(1)
}

const requestedTarget = process.argv[2]
const targets = requestedTarget
  ? TARGETS.filter(t => t.name === requestedTarget)
  : [...TARGETS]

if (requestedTarget && targets.length === 0) {
  console.error(`Unknown target: ${requestedTarget}`)
  console.error(`Available targets: ${TARGETS.map(t => t.name).join(', ')}`)
  process.exit(1)
}

console.log(`Building ${targets.length} binary target(s)...\n`)

const results: { name: string; size: string; ok: boolean }[] = []

for (const target of targets) {
  const outFile = path.resolve('dist', `claude-${target.name}`)
  const cmd = `bun build --compile --target=${target.bunTarget} --external sharp --external @img/sharp-darwin-arm64 --external @img/sharp-darwin-x64 --external @img/sharp-linux-x64 --external @img/sharp-linux-arm64 ${inputFile} --outfile ${outFile}`

  process.stdout.write(`  Building ${target.name}...`)
  try {
    execSync(cmd, { stdio: 'pipe' })
    const stat = await fs.stat(outFile)
    const sizeMB = (stat.size / 1024 / 1024).toFixed(1)
    results.push({ name: target.name, size: `${sizeMB}MB`, ok: true })
    console.log(` done (${sizeMB}MB)`)
  } catch (err) {
    results.push({ name: target.name, size: '-', ok: false })
    const msg = err instanceof Error ? err.message : String(err)
    console.log(` FAILED`)
    console.error(`    ${msg.split('\n')[0]}`)
  }
}

console.log('\nResults:')
for (const r of results) {
  const status = r.ok ? '✓' : '✗'
  console.log(`  ${status} claude-${r.name}  ${r.size}`)
}

const failed = results.filter(r => !r.ok)
if (failed.length > 0) {
  process.exit(1)
}
