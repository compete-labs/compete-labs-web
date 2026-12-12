export const DEFAULT_IPFS_BASE_URL = "http://localhost:8003"
export const DEFAULT_IPFS_GATEWAY = `${DEFAULT_IPFS_BASE_URL}/api/ipfs`
export const DEFAULT_IPFS_API_URL = `${DEFAULT_IPFS_BASE_URL}/api/ipfs`
export const DEFAULT_IPFS_API_KEY = "da33e3d02af0b592730131c495ee50c3"

/**
 * Normalizes an IPFS service base URL (e.g. "http://localhost:8003") into the
 * gateway base that maps to the fetch endpoint: `${base}/api/ipfs`.
 * Values that already end with "/api/ipfs" or "/ipfs" are preserved.
 */
function normalizeFromBase(baseUrl: string): string {
  const clean = baseUrl.replace(/\/$/, "")
  if (clean.endsWith("/api/ipfs") || clean.endsWith("/ipfs")) {
    return clean
  }
  return `${clean}/api/ipfs`
}

/**
 * Legacy gateway values keep their own path conventions: a value ending in
 * "/ipfs" is used as-is, anything else gets the "/api/ipfs" suffix.
 */
function normalizeFromGateway(gatewayUrl: string): string {
  const clean = gatewayUrl.replace(/\/$/, "")
  if (clean.endsWith("/ipfs")) {
    return clean
  }
  return `${clean}/api/ipfs`
}

/**
 * Returns the normalized base URL used to build IPFS fetch URLs.
 * Prefers `NEXT_PUBLIC_IPFS_BASE_URL` (service root, e.g. http://localhost:8003)
 * and falls back to the legacy `NEXT_PUBLIC_IPFS_GATEWAY_URL`.
 */
export function getIpfsGatewayBase(): string {
  // Server-side rendering and route handlers run inside the container where
  // the public host name (127.0.0.1) is not reachable; prefer the runtime URL.
  const serverBase = process.env.IPFS_BASE_URL?.trim()
  if (serverBase) {
    return normalizeFromBase(serverBase)
  }

  const baseEnv = process.env.NEXT_PUBLIC_IPFS_BASE_URL?.trim()
  if (baseEnv) {
    return normalizeFromBase(baseEnv)
  }

  const legacyEnv = process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL?.trim()
  if (!legacyEnv) {
    return DEFAULT_IPFS_GATEWAY
  }
  return normalizeFromGateway(legacyEnv)
}

/**
 * Converts a CID or IPFS URI (e.g. "ipfs://Qm..." or "bafy...") to a full HTTP
 * gateway URL. Preserves URLs that already start with http:// or https://.
 */
export function resolveIpfsUrl(cidOrUri?: string | null): string {
  if (!cidOrUri) return ""
  const trimmed = cidOrUri.trim()
  if (!trimmed) return ""
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed
  }

  const rawCid = trimmed.replace(/^ipfs:\/\//, "")
  if (!rawCid) return ""
  return `${getIpfsGatewayBase()}/${rawCid}`
}

/**
 * Returns the normalized IPFS upload endpoint URL (`/api/ipfs`).
 * Prefers `NEXT_PUBLIC_IPFS_BASE_URL` / `IPFS_BASE_URL` (service root).
 */
export function getIpfsApiUrl(): string {
  const baseEnv =
    process.env.IPFS_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_IPFS_BASE_URL?.trim()
  if (baseEnv) {
    return normalizeFromBase(baseEnv)
  }

  const legacyEnv = (
    process.env.IPFS_API_URL ||
    process.env.NEXT_PUBLIC_IPFS_API_URL ||
    ""
  ).trim()
  if (!legacyEnv) {
    return DEFAULT_IPFS_API_URL
  }
  return normalizeFromBase(legacyEnv)
}
