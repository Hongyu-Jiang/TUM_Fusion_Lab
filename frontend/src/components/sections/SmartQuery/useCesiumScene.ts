import { useState } from 'react';
import * as Cesium from 'cesium';
import type { CesiumViewerRef } from '../../common/CesiumViewer';
import type { LayerKey, LayerVisibility } from './types';
import { TILESET_CONFIG } from './constants';

export function useCesiumScene(cesiumRef: React.RefObject<CesiumViewerRef | null>) {
  const [layerVisibility, setLayerVisibility] = useState<LayerVisibility>({
    design: true,
    tumBlock: true,
    asBuilt: false,
    designSpace: false,
    asBuiltSpace: false,
  });

  const toggleLayer = (layer: LayerKey) => {
    setLayerVisibility(prev => {
      const newVisibility = !prev[layer];
      // Use the layer key directly as the tileset registry ID
      cesiumRef.current?.setTilesetVisibility(layer, newVisibility);
      return { ...prev, [layer]: newVisibility };
    });
  };

  // Directly set layer visibility (for programmatic control)
  const setLayer = (layer: LayerKey, visible: boolean) => {
    cesiumRef.current?.setTilesetVisibility(layer, visible);
    setLayerVisibility(prev => ({ ...prev, [layer]: visible }));
  };

  // Prepare scene for query highlight: turn off asBuilt, turn on design
  const prepareForHighlight = () => {
    setLayer('asBuilt', false);
    setLayer('design', true);
  };

  const handleViewerReady = () => {
    // ── Tileset positioning parameters (adjust values here) ──
    const TILESET_POSITIONS = {
      design: {
        repositionTo: {
          longitude: 11.567445,
          latitude: 48.15059,
          height: 7,
          rotation: 0,
        },
      },
      tumBlock: {
        heightOffset: -520,
      },
      asBuilt: {
        repositionTo: {
          longitude: 11.5674329,
          latitude: 48.150592,
          height: 7,
          rotation: 0,
        },
      },
      designSpace: {
        repositionTo: {
          longitude: 11.5674329,
          latitude: 48.150605,
          height: 8,
          rotation: 1.5,
        },
      },
      asBuiltSpace: {
        repositionTo: {
          longitude: 11.5674329,
          latitude: 48.150592,
          height: 7,
          rotation: 0,
        },
      },
    } as const;

    // Load design tileset
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.design.url, {
      id: 'design',
      ...TILESET_POSITIONS.design,
    });

    // Load tumBlock and hide DEBY_LOD2_4906982 feature (gml:id property)
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.tumBlock.url, {
      id: 'tumBlock',
      ...TILESET_POSITIONS.tumBlock,
    })?.then(tileset => {
      if (tileset) {
        tileset.style = new Cesium.Cesium3DTileStyle({
          show: {
            conditions: [
              ["${feature['gml:id']} === 'DEBY_LOD2_4906982'", "false"],
              ["true", "true"]
            ]
          }
        });
      }
    });

    // Hochvolthaus As-Built - load but hidden by default
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.asBuilt.url, {
      id: 'asBuilt',
      show: false,
      ...TILESET_POSITIONS.asBuilt,
    });

    // Design Space - hidden by default, rendered in blue
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.designSpace.url, {
      id: 'designSpace',
      show: false,
      ...TILESET_POSITIONS.designSpace,
    })?.then(tileset => {
      if (tileset) {
        tileset.style = new Cesium.Cesium3DTileStyle({
          color: "color('#01adef', 0.6)",
        });
      }
    });

    // As-Built Space - hidden by default, rendered in yellow
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.asBuiltSpace.url, {
      id: 'asBuiltSpace',
      show: false,
      ...TILESET_POSITIONS.asBuiltSpace,
    })?.then(tileset => {
      if (tileset) {
        tileset.style = new Cesium.Cesium3DTileStyle({
          color: "color('#f5c542', 0.6)",
        });
      }
    });
  };

  // Show designSpace layer (called after highlight styles are applied)
  const showDesignSpace = () => {
    setLayer('designSpace', true);
  };

  // Show asBuiltSpace layer (called after highlight styles are applied)
  const showAsBuiltSpace = () => {
    setLayer('asBuiltSpace', true);
  };

  // Hide space layers (used to undo prepareForHighlight)
  const resetAfterHighlight = () => {
    setLayer('designSpace', false);
    setLayer('asBuiltSpace', false);
  };

  return {
    layerVisibility,
    toggleLayer,
    setLayer,
    prepareForHighlight,
    resetAfterHighlight,
    showDesignSpace,
    showAsBuiltSpace,
    handleViewerReady,
  };
}
