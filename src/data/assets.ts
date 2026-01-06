import { loadJsonData } from "./loaders";

export interface AssetItem {
  id?: string;
  category?: string;
  name?: string;
  source?: string;
  url?: string;
  license?: string;
  status?: string;
  notes?: string;
  [key: string]: unknown;
}

interface AssetsData {
  assets?: AssetItem[];
}

export function loadAssets(): AssetItem[] {
  const data = loadJsonData<AssetsData>("assets.json");
  return data?.assets || [];
}
