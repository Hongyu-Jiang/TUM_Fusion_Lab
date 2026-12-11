import { useState } from 'react';
import * as Cesium from 'cesium';
import type { CesiumViewerRef } from '../../common/CesiumViewer';
import type { LayerKey, LayerVisibility } from './types';
import { TILESET_CONFIG } from './constants';

export function useCesiumScene(cesiumRef: React.RefObject<CesiumViewerRef | null>) {
  const [layerVisibility, setLayerVisibility] = useState<LayerVisibility>({
    rooms: true,
    tumBlock: true,
    asBuilt: false,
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

  // Prepare scene for query highlight: turn off asBuilt, turn on rooms
  const prepareForHighlight = () => {
    setLayer('asBuilt', false);
    setLayer('rooms', true);
  };

  const handleViewerReady = () => {
    // Load rooms tileset
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.rooms.url, {
      id: 'rooms',
      heightOffset: -560,
      rotation: 0,
    });

    // Load tumBlock and hide DEBY_LOD2_4906982 feature (gml:id property)
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.tumBlock.url, {
      id: 'tumBlock',
      heightOffset: -520,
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

    // Hochvolthaus_As_Built - load but hidden by default
    cesiumRef.current?.add3DTileset(TILESET_CONFIG.asBuilt.url, {
      id: 'asBuilt',
      show: false,
      repositionTo: {
        longitude: 11.567445,
        latitude: 48.15059,
        height: 12.5,
        rotation: 2.5,
      }
    });
  };

  return {
    layerVisibility,
    toggleLayer,
    setLayer,
    prepareForHighlight,
    handleViewerReady,
  };
}
