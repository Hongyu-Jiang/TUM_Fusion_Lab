export interface FeatureInfo {
  id: string;
  properties: Record<string, unknown>;
}

/** Re-export TilesetId from constants for convenience */
export type { TilesetId } from './constants';

export type LayerKey = 'design' | 'tumBlock' | 'asBuilt' | 'designSpace' | 'asBuiltSpace';

export interface LayerVisibility {
  design: boolean;
  tumBlock: boolean;
  asBuilt: boolean;
  designSpace: boolean;
  asBuiltSpace: boolean;
}
