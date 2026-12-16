export interface BrainMemoryItem {
  id: string;
  category: string;
  title: string;
  lesson: string;
  tags: string[];
  confidence: number;
}

export interface VaultAssetItem {
  id: string;
  name: string;
  assetType: string;
  tags: string[];
  style: string;
  sizeBytes: number;
}

export const CONTROLLER_URL =
  process.env.NEXT_PUBLIC_CONTROLLER_URL || "http://localhost:4040";

export async function fetchBrainRecall(query: string): Promise<{
  memories: BrainMemoryItem[];
  assets: VaultAssetItem[];
}> {
  try {
    const res = await fetch(
      `${CONTROLLER_URL}/api/brain/recall?q=${encodeURIComponent(query)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return { memories: [], assets: [] };
    return (await res.json()) as { memories: BrainMemoryItem[]; assets: VaultAssetItem[] };
  } catch {
    return { memories: [], assets: [] };
  }
}

export async function fetchVaultAssets(query = ""): Promise<VaultAssetItem[]> {
  try {
    const res = await fetch(
      `${CONTROLLER_URL}/api/vault/search?q=${encodeURIComponent(query)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: VaultAssetItem[] };
    return data.items ?? [];
  } catch {
    return [];
  }
}
