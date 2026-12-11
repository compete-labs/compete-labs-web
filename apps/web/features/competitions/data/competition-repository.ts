import type { Competition } from "../types"
import {
  fetchCompetitions,
  fetchCompetitionById,
  mapApiCompetitionToCompetition,
} from "@/lib/competitions-api"

export async function getCompetitions(): Promise<readonly Competition[]> {
  return fetchCompetitions(968)
}

export async function getCompetitionById(
  id: string
): Promise<Competition | undefined> {
  if (!id) return undefined

  // Try the default chain first, then the other configured chains
  // (e.g. Celo Sepolia 11142220) since competitions can be indexed
  // on different chains.
  const candidateChains = Array.from(new Set([968, 11142220]))
  for (const chainId of candidateChains) {
    const directComp = await fetchCompetitionById(chainId, id)
    if (directComp) {
      return directComp
    }
  }

  // Last resort: find it in the competitions list of each chain.
  for (const chainId of candidateChains) {
    const list = await fetchCompetitions(chainId)
    const found = list.find((c) => c.id === id || c.slug === id)
    if (found) return found
  }

  return undefined
}

export async function getCompetitionBySlug(
  slug: string
): Promise<Competition | undefined> {
  return getCompetitionById(slug)
}

export async function getFeaturedCompetitions(): Promise<readonly Competition[]> {
  const competitions = await getCompetitions()
  return competitions.slice(0, 3)
}




