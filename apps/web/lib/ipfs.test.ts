import { describe, it, beforeEach, afterEach } from "node:test"
import assert from "node:assert/strict"
import {
  DEFAULT_IPFS_GATEWAY,
  DEFAULT_IPFS_API_URL,
  DEFAULT_IPFS_API_KEY,
  getIpfsGatewayBase,
  resolveIpfsUrl,
  getIpfsApiUrl,
} from "./ipfs"

describe("IPFS utility helpers", () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL
    delete process.env.NEXT_PUBLIC_IPFS_API_URL
    delete process.env.IPFS_API_URL
    delete process.env.IPFS_API_KEY
  })

  afterEach(() => {
    process.env = { ...originalEnv }
  })

  it("should use default 8003 gateway and API URL when env is not set", () => {
    assert.equal(getIpfsGatewayBase(), "http://0.0.0.0:8003/api/ipfs")
    assert.equal(getIpfsApiUrl(), "http://0.0.0.0:8003/api/ipfs")
    assert.equal(DEFAULT_IPFS_GATEWAY, "http://0.0.0.0:8003/api/ipfs")
    assert.equal(DEFAULT_IPFS_API_URL, "http://0.0.0.0:8003/api/ipfs")
    assert.equal(DEFAULT_IPFS_API_KEY, "da33e3d02af0b592730131c495ee50c3")
  })

  it("should normalize gateway URL when port 8003 root is provided without /api/ipfs", () => {
    process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL = "http://0.0.0.0:8003"
    assert.equal(getIpfsGatewayBase(), "http://0.0.0.0:8003/api/ipfs")

    process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL = "http://0.0.0.0:8003/"
    assert.equal(getIpfsGatewayBase(), "http://0.0.0.0:8003/api/ipfs")
  })

  it("should preserve custom gateway URL ending with /ipfs or /api/ipfs", () => {
    process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL = "http://0.0.0.0:8003/api/ipfs"
    assert.equal(getIpfsGatewayBase(), "http://0.0.0.0:8003/api/ipfs")

    process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL = "https://gateway.pinata.cloud/ipfs/"
    assert.equal(getIpfsGatewayBase(), "https://gateway.pinata.cloud/ipfs")
  })

  it("should resolve IPFS URLs correctly", () => {
    process.env.NEXT_PUBLIC_IPFS_GATEWAY_URL = "http://0.0.0.0:8003/api/ipfs"

    // Raw CID
    assert.equal(
      resolveIpfsUrl("bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi"),
      "http://0.0.0.0:8003/api/ipfs/bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi"
    )

    // ipfs:// prefix
    assert.equal(
      resolveIpfsUrl("ipfs://QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco"),
      "http://0.0.0.0:8003/api/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco"
    )

    // Full http/https URLs should be returned as-is
    assert.equal(
      resolveIpfsUrl("https://example.com/asset.png"),
      "https://example.com/asset.png"
    )
    assert.equal(
      resolveIpfsUrl("http://localhost:8003/api/ipfs/cid123"),
      "http://localhost:8003/api/ipfs/cid123"
    )

    // Empty or falsy
    assert.equal(resolveIpfsUrl(""), "")
    assert.equal(resolveIpfsUrl(null), "")
    assert.equal(resolveIpfsUrl(undefined), "")
  })

  it("should normalize IPFS API upload URL", () => {
    process.env.IPFS_API_URL = "http://0.0.0.0:8003"
    assert.equal(getIpfsApiUrl(), "http://0.0.0.0:8003/api/ipfs")

    process.env.IPFS_API_URL = "http://0.0.0.0:8003/api/ipfs/"
    assert.equal(getIpfsApiUrl(), "http://0.0.0.0:8003/api/ipfs")
  })
})
