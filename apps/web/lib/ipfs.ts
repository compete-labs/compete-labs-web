export const DEFAULT_IPFS_GATEWAY = "http://0.0.0.0:8003/api/ipfs"
export const DEFAULT_IPFS_API_URL = "http://0.0.0.0:8003/api/ipfs"
export const DEFAULT_IPFS_API_KEY = "da33e3d02af0b592730131c495ee50c3"

/**
 * Returns the normalized base URL for the IPFS gateway.
 * Defaults to "http://0.0.0.0:8003/api/ipfs".
 * If the environment variable provides a base URL like "http://0.0.0.0:8003" without
 * an "/ipfs" path suffix, it normalizes it to "http://0.0.0.0:8003/api/ipfs".
 */
export function getIpfsGatewayBase(): string {
  const envUrl = process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL?.trim()
  if (!envUrl) {
    return DEFAULT_IPFS_GATEWAY
  }

  const clean = envUrl.replace(/\/$/, "")
  if (!clean.endsWith("/ipfs")) {
    return `${clean}/api/ipfs`
  }
  return clean
}

/**
 * Converts a CID or IPFS URI (e.g. "ipfs://Qm..." or "bafy...") to a full HTTP gateway URL.
 * Preserves URLs that already start with http:// or https://.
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
 * Returns the normalized IPFS API upload endpoint URL.
 * Defaults to "http://0.0.0.0:8003/api/ipfs".
 */
export function getIpfsApiUrl(): string {
  const envUrl = (
    process.env.IPFS_API_URL ||
    process.env.NEXT_PUBLIC_IPFS_API_URL ||
    ""
  ).trim()

  if (!envUrl) {
    return DEFAULT_IPFS_API_URL
  }

  const clean = envUrl.replace(/\/$/, "")
  if (clean.endsWith("/api/ipfs")) {
    return clean
  }
  return `${clean}/api/ipfs`
}
