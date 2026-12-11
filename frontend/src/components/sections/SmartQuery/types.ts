export interface FeatureInfo {
  id: string;
  properties: Record<string, unknown>;
}

/** Re-export TilesetId from constants for convenience */
export type { TilesetId } from './constants';

export type LayerKey = 'rooms' | 'tumBlock' | 'asBuilt';

export interface LayerVisibility {
  rooms: boolean;
  tumBlock: boolean;
  asBuilt: boolean;
}
