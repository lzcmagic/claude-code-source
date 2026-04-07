import { z } from 'zod'

export class SandboxViolationStore {
  constructor() { this._violations = [] }
  add(violation) { this._violations.push(violation) }
  getAll() { return this._violations }
  getViolationsForCommand(_command) { return [] }
  getTotalCount() { return this._violations.length }
  subscribe(_callback) { return () => {} }
  clear() { this._violations = [] }
}

const sandboxViolationStore = new SandboxViolationStore()

// SandboxManager stub - static class-like object
export const SandboxManager = {
  isSupportedPlatform() { return false },
  checkDependencies() { return { errors: [], warnings: [] } },
  async initialize(_config, callback) { if (callback) await callback() },
  updateConfig(_config) {},
  async reset() {},
  async wrapWithSandbox(_config, fn) { return fn() },
  getFsReadConfig() { return null },
  getFsWriteConfig() { return null },
  getNetworkRestrictionConfig() { return null },
  getIgnoreViolations() { return null },
  getAllowUnixSockets() { return false },
  getAllowLocalBinding() { return false },
  getEnableWeakerNestedSandbox() { return false },
  getProxyPort() { return null },
  getSocksProxyPort() { return null },
  getLinuxHttpSocketPath() { return null },
  getLinuxSocksSocketPath() { return null },
  async waitForNetworkInitialization() {},
  getSandboxViolationStore() { return sandboxViolationStore },
  annotateStderrWithSandboxFailures(_command, stderr) { return stderr },
  cleanupAfterCommand() {},
  getLinuxGlobPatternWarnings() { return [] },
  getConfig() { return null },
  isSandboxingEnabled() { return false },
}

export const SandboxRuntimeConfigSchema = z.object({}).passthrough()
