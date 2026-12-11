'use client';

import { useEffect, useRef, useState, useCallback, forwardRef, useImperativeHandle, use } from 'react';
import * as Cesium from 'cesium';
import { env } from '@/lib/env';
import { assetUrl } from '@/lib/basePath';

// Set Cesium base URL for static assets BEFORE any Cesium code runs
if (typeof window !== 'undefined') {
  (window as any).CESIUM_BASE_URL = assetUrl('/cesium');
}

// Cesium Ion access token from environment
Cesium.Ion.defaultAccessToken = env.cesiumIonToken;

// Munich TUM Hochvolthaus actual location (from tileset transform matrix)
const HOCHVOLTHAUS_LOCATION = {
  latitude: 48.1500,
  longitude: 11.5672,
  height: 55  // Camera viewing height (meters above ground)
};

// Theme color for highlights and markers
const HIGHLIGHT_COLOR = '#01adef';

// Helper function to apply consistent lighting to tilesets
const applyTilesetLighting = (tileset: Cesium.Cesium3DTileset) => {
  const lighting = new Cesium.ImageBasedLighting();
  lighting.imageBasedLightingFactor = new Cesium.Cartesian2(1.0, 1.0);
  tileset.imageBasedLighting = lighting;
};

/**
 * Methods exposed via ref for external control
 */
export interface CesiumViewerRef {
  /** Fly camera to a specific location */
  flyTo: (longitude: number, latitude: number, height: number, duration?: number) => void;
  /** Highlight a feature/room by ID with optional color */
  highlightFeature: (featureId: string, color?: string) => void;
  /** Highlight multiple features by GlobalId (only on specified tileset, default: design) */
  highlightFeatures: (guids: string[], color?: string, tilesetId?: string, hideOthers?: boolean, alpha?: number) => void;
  /** Clear all feature highlights (only on specified tileset, default: design) */
  clearHighlights: (tilesetId?: string) => void;
  /** Zoom to and highlight a specific feature by ID */
  zoomToFeature: (featureId: string) => Promise<void>;
  /** Add a 3D Tileset from URL */
  add3DTileset: (url: string, options?: Cesium3DTilesetOptions) => Promise<Cesium.Cesium3DTileset | null>;
  /** Add a 3D Tileset from Cesium Ion Asset ID */
  addIonTileset: (assetId: number) => Promise<Cesium.Cesium3DTileset | null>;
  /** Get the Cesium Viewer instance */
  getViewer: () => Cesium.Viewer | null;
  /** Add a marker/entity at location */
  addMarker: (id: string, longitude: number, latitude: number, label?: string) => void;
  /** Set visibility of a tileset by its URL (handles async-safe queueing) */
  setTilesetVisibility: (url: string, visible: boolean) => void;
}

interface Cesium3DTilesetOptions {
  show?: boolean;
  modelMatrix?: Cesium.Matrix4;
  maximumScreenSpaceError?: number;
  /** Height offset in meters (negative = lower, positive = higher) */
  heightOffset?: number;
  /** Rotation around Z-axis in degrees */
  rotation?: number;
  /** Reposition tileset to specific location (for incorrectly georeferenced models) */
  repositionTo?: {
    longitude: number;
    latitude: number;
    height?: number;
    rotation?: number;
  };
  /** Optional ID to use as registry key instead of URL (shorter, more reliable) */
  id?: string;
}

interface CesiumViewerProps {
  className?: string;
  latitude?: number;
  longitude?: number;
  height?: number;
  /** URL to 3D Tileset (tileset.json) */
  tilesetUrl?: string;
  /** Cesium Ion Asset ID for 3D Tileset */
  ionAssetId?: number;
  /** Callback when a 3D Tile feature is clicked */
  onFeatureClick?: (feature: { id: string; properties: Record<string, unknown> }) => void;
  /** Callback when viewer is ready */
  onReady?: (viewer: Cesium.Viewer) => void;
  /** Receive shortest path GeoJSON data */
  geoJsonPath?: any;

  activeLayer?: {
    image: string;
    bounds: number[];
  } | null;
}

const CesiumViewerComponent = forwardRef<CesiumViewerRef, CesiumViewerProps>(({
  className = "w-full h-full",
  latitude = HOCHVOLTHAUS_LOCATION.latitude,
  longitude = HOCHVOLTHAUS_LOCATION.longitude,
  height = HOCHVOLTHAUS_LOCATION.height,
  tilesetUrl,
  ionAssetId,
  onFeatureClick,
  onReady,
  geoJsonPath,
  activeLayer,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const handlerRef = useRef<Cesium.ScreenSpaceEventHandler | null>(null);
  const tilesetsRef = useRef<Map<string, Cesium.Cesium3DTileset>>(new Map());
  const visibilityRef = useRef<Map<string, boolean>>(new Map());
  const highlightedFeaturesRef = useRef<Set<string>>(new Set());
  const selectedFeatureRef = useRef<Cesium.Cesium3DTileFeature | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cleanup function to destroy viewer completely
  const cleanupViewer = useCallback(() => {
    // Destroy event handler
    if (handlerRef.current && !handlerRef.current.isDestroyed()) {
      handlerRef.current.destroy();
      handlerRef.current = null;
    }
    
    // Destroy viewer
    if (viewerRef.current && !viewerRef.current.isDestroyed()) {
      viewerRef.current.destroy();
      viewerRef.current = null;
    }
    
    // Clear all children from container
    if (containerRef.current) {
      while (containerRef.current.firstChild) {
        containerRef.current.removeChild(containerRef.current.firstChild);
      }
    }
    
    tilesetsRef.current.clear();
    highlightedFeaturesRef.current.clear();
    selectedFeatureRef.current = null;
  }, []);

  // Initialize Cesium Viewer
  // Note: Dependencies intentionally limited - viewer should only initialize once on mount
  // Props (latitude, longitude, height, callbacks) are captured at initialization time
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Clean up any existing viewer first
    cleanupViewer();

    let isMounted = true;

    const initViewer = async () => {
      if (!containerRef.current || !isMounted) return;
      
      try {
        // Create viewer
        const viewer = new Cesium.Viewer(containerRef.current!, {
          animation: false,
          timeline: false,
          baseLayerPicker: false,
          navigationHelpButton: true,
          homeButton: false,
          geocoder: false,
          sceneModePicker: false,
          fullscreenButton: false,
          vrButton: false,
          infoBox: false,
          selectionIndicator: false,
          shadows: false,
        });
        
        if (!isMounted) {
          viewer.destroy();
          return;
        }
        
        // Ensure viewer is fully initialized
        if (!viewer.scene || !viewer.cesiumWidget) {
          viewer.destroy();
          throw new Error('Viewer failed to initialize properly');
        }
        
        viewerRef.current = viewer;
        
        // Force resize to fill container
        viewer.resize();
        viewer.forceResize();
    
        // Abort if unmounted during async operation
        if (!isMounted || viewer.isDestroyed()) return;

        // Hide credits
        const creditContainer = viewer.cesiumWidget?.creditContainer as HTMLElement;
        if (creditContainer) creditContainer.style.display = 'none';

        // Configure for clean architectural visualization
        if (viewer.scene) {
          const scene = viewer.scene;

          // Configure globe for grayscale map style
          if (scene.globe) {
            scene.globe.enableLighting = true;
            scene.globe.showGroundAtmosphere = false;
            scene.globe.baseColor = Cesium.Color.WHITE;
          }

          // Add directional light to brighten buildings
          scene.light = new Cesium.DirectionalLight({
            direction: new Cesium.Cartesian3(0.354925, -0.890918, -0.283358),
            intensity: 2.0
          });

          // Set white background to match Toner style
          scene.backgroundColor = Cesium.Color.WHITE;

          // Disable skybox and atmosphere for clean look
          if (scene.skyBox) scene.skyBox.show = false;
          if (scene.sun) scene.sun.show = false;
          if (scene.moon) scene.moon.show = false;
          if (scene.skyAtmosphere) scene.skyAtmosphere.show = false;

          // Enable anti-aliasing only (SSAO disabled for performance)
          if (scene.postProcessStages) {
            scene.postProcessStages.fxaa.enabled = true;
          }
        }

        // Use CartoDB Positron grayscale map style
        try {
          viewer.imageryLayers.removeAll();
          viewer.imageryLayers.addImageryProvider(
            new Cesium.UrlTemplateImageryProvider({
              url: 'https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
              credit: 'Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.',
              minimumLevel: 0,
              maximumLevel: 18
            })
          );
        } catch {
          // Fallback to default if CartoDB tiles fail
        }

        // Set initial camera position (will be overridden when tileset loads)
        viewer.camera.setView({
          destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height),
          orientation: {
            heading: Cesium.Math.toRadians(-10),
            pitch: Cesium.Math.toRadians(-35),
            roll: 0
          }
        });

        // Handle feature click for 3D Tiles - unified logic for all tile types
        const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        handlerRef.current = handler;
        handler.setInputAction((movement: { position: Cesium.Cartesian2 }) => {
          if (!viewerRef.current) return;
          const pickedFeature = viewerRef.current.scene.pick(movement.position);

          // Clear previous selection (wrap in try-catch as feature may be invalid after tileset reload)
          if (selectedFeatureRef.current) {
            try {
              selectedFeatureRef.current.color = Cesium.Color.WHITE;
            } catch {
              // Feature no longer valid (tileset was reloaded), ignore
            }
            selectedFeatureRef.current = null;
          }

          if (Cesium.defined(pickedFeature) && pickedFeature instanceof Cesium.Cesium3DTileFeature) {
            const feature = pickedFeature;
            const properties: Record<string, unknown> = {};

            // Get all properties from the feature
            const propertyIds = feature.getPropertyIds();
            propertyIds.forEach((id: string) => {
              properties[id] = feature.getProperty(id);
            });

            // Common ID property names (IFC + CityGML)
            const idProps = ['id', 'name', 'globalId', 'GlobalId', 'Name', 'ifc_global_id', 'ifc_name', 'ifc_element_id', 'gml_id', 'gml:id', 'GMLID', 'gml_name', 'cityobject_id', 'building_id'];
            let featureId = '';
            for (const prop of idProps) {
              const val = feature.getProperty(prop);
              if (val) { featureId = String(val); break; }
            }
            if (featureId && /^\d+$/.test(featureId)) {
              featureId = `DEBY_LOD2_${featureId}`;
            }
            if (!featureId && typeof feature.featureId === 'number') {
              featureId = `feature-${feature.featureId}`;
            }

            // Ignore permanently transparent/non-selectable features
            const IGNORED_FEATURE_IDS = ['DEBY_LOD2_4906982'];
            if (IGNORED_FEATURE_IDS.includes(featureId)) {
              return; // Skip highlighting and callback
            }

            // Highlight by directly setting feature color (works for all 3D Tiles)
            feature.color = Cesium.Color.fromCssColorString(HIGHLIGHT_COLOR).withAlpha(0.75);
            selectedFeatureRef.current = feature;

            onFeatureClick?.({ id: featureId || 'unknown', properties });
          } else {
            onFeatureClick?.({ id: '', properties: {} });
          }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
        
        if (isMounted) {
          setIsReady(true);
          onReady?.(viewer);
          
          // Force another resize after everything is loaded
          setTimeout(() => {
            if (viewerRef.current && !viewerRef.current.isDestroyed()) {
              viewerRef.current.resize();
            }
          }, 100);
        }

      } catch {
        if (isMounted) {
          setError('Failed to initialize 3D viewer. Please check your connection.');
        }
      }
    };

    initViewer();

    return () => {
      isMounted = false;
      cleanupViewer();
    };
  }, [cleanupViewer]);

  // Handle container resize
  useEffect(() => {
    if (!containerRef.current || !viewerRef.current) return;
    
    const resizeObserver = new ResizeObserver(() => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.resize();
      }
    });
    
    resizeObserver.observe(containerRef.current);
    
    return () => {
      resizeObserver.disconnect();
    };
  }, [isReady]);

  // Load initial 3D Tileset
  useEffect(() => {
    if (!viewerRef.current || !isReady) return;

    const loadTileset = async () => {
      try {
        let tileset: Cesium.Cesium3DTileset;

        if (ionAssetId) {
          tileset = await Cesium.Cesium3DTileset.fromIonAssetId(ionAssetId);
          viewerRef.current!.scene.primitives.add(tileset);
          tilesetsRef.current.set(`ion-${ionAssetId}`, tileset);

          // Apply default style if exists
          const extras = tileset.asset.extras;
          if (Cesium.defined(extras) && Cesium.defined(extras.ion) && Cesium.defined(extras.ion.defaultStyle)) {
            tileset.style = new Cesium.Cesium3DTileStyle(extras.ion.defaultStyle);
          }

          applyTilesetLighting(tileset);

          await viewerRef.current!.zoomTo(tileset, new Cesium.HeadingPitchRange(
            0,
            Cesium.Math.toRadians(-20),
            tileset.boundingSphere.radius * 2.5
          ));
        } else if (tilesetUrl) {
          tileset = await Cesium.Cesium3DTileset.fromUrl(tilesetUrl);
          viewerRef.current!.scene.primitives.add(tileset);
          tilesetsRef.current.set(tilesetUrl, tileset);

          applyTilesetLighting(tileset);

          await viewerRef.current!.zoomTo(tileset, new Cesium.HeadingPitchRange(
            0,
            Cesium.Math.toRadians(-20),
            tileset.boundingSphere.radius * 2.5
          ));
        }
      } catch (err) {
        // Don't break the viewer if tileset fails to load - user can still see the map
      }
    };

    loadTileset();
  }, [isReady, tilesetUrl, ionAssetId]);
  
  const pathDataSourceRef = useRef<Cesium.GeoJsonDataSource | null>(null);

  useEffect(() => {
    // 1. check viewer and geoJsonPath
    if (!isReady || !viewerRef.current || !geoJsonPath) return;

    const renderPath = async () => {
      try {
        // clean up old path
        if (pathDataSourceRef.current) {
          viewerRef.current?.dataSources.remove(pathDataSourceRef.current);
          pathDataSourceRef.current = null;
        }

        // load new path
        const dataSource = await Cesium.GeoJsonDataSource.load(geoJsonPath, {
          stroke: Cesium.Color.LIME,
          strokeWidth: 5,
          clampToGround: true
        });

        // here the viewerRef.current could be null
        await viewerRef.current?.dataSources.add(dataSource);
        pathDataSourceRef.current = dataSource;
      } catch (err) {
        console.error('Failed to render GeoJSON path:', err);
      }
    };

    renderPath();

    return () => {
      if (viewerRef.current && pathDataSourceRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.dataSources.remove(pathDataSourceRef.current);
      }
    };
  }, [geoJsonPath, isReady]);
  
  useEffect(() =>{
    if (!isReady || !viewerRef.current) return;

    const viewer = viewerRef.current;
    const layerId = 'analysis-layer-overlay';
    viewer.entities.removeById(layerId);
    
    if (activeLayer) {
      try {
        viewer.entities.add({
          id: layerId,
          rectangle: {
            coordinates: Cesium.Rectangle.fromDegrees(
              activeLayer.bounds[0],
              activeLayer.bounds[1],
              activeLayer.bounds[2],
              activeLayer.bounds[3]
            ),
            material: new Cesium.ImageMaterialProperty({
              image: activeLayer.image,
              transparent: true,
              color: new Cesium.Color(1.0, 1.0, 1.0, 0.7)
            }),
            height: -20,
          }
        });
      } catch (e) {
        console.error("Failed to add analysis layer:", e);
      }
    }
  }, [activeLayer, isReady]);

  // API Methods
  const flyTo = useCallback((lon: number, lat: number, h: number, duration = 2) => {
    viewerRef.current?.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(lon, lat, h),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-45),
        roll: 0
      },
      duration
    });
  }, []);

  const highlightFeature = useCallback((featureId: string, color = '#01adef') => {
    // Build condition that checks all common ID property names (IFC + CityGML)
    // Note: $ in GUIDs is literal inside Cesium style string literals — no escaping needed
    const idProps = ['globalId', 'GlobalId', 'id', 'name', 'Name', 'ifc_global_id', 'ifc_name', 'gml_id', 'GMLID', 'gml_name', 'cityobject_id', 'building_id'];
    const condition = idProps.map(p => `\${${p}} === '${featureId}'`).join(' || ');
    tilesetsRef.current.forEach((tileset) => {
      tileset.style = new Cesium.Cesium3DTileStyle({
        color: { conditions: [[condition, `color('${color}', 0.75)`], ['true', 'color("white", 1.0)']] }
      });
    });
    highlightedFeaturesRef.current.add(featureId);
  }, []);

  const highlightFeatures = useCallback((guids: string[], color = '#01adef', tilesetId = 'design', hideOthers = false, alpha = 1.0) => {
    if (!guids.length) return;

    // Note: $ in GUIDs is literal inside Cesium style string literals — no escaping needed
    // All common ID property names (IFC + CityGML)
    const idProps = ['globalId', 'GlobalId', 'id', 'name', 'Name', 'ifc_global_id', 'ifc_name', 'gml_id', 'GMLID', 'gml_name', 'cityobject_id', 'building_id'];

    const conditions: [string, string][] = guids.map(guid => {
      const condition = idProps.map(p => `\${${p}} === '${guid}'`).join(' || ');
      return [condition, `color('${color}')`];
    });
    // Make non-highlighted features transparent
    conditions.push(['true', 'color("white", 0.1)']);

    // Only apply style to the specified tileset (default: design)
    const tileset = tilesetsRef.current.get(tilesetId);
    if (tileset) {
      if (hideOthers) {
        // Use show conditions to completely hide non-matching features
        const showConditions: [string, string][] = guids.map(guid => {
          const condition = idProps.map(p => `\${${p}} === '${guid}'`).join(' || ');
          return [condition, 'true'];
        });
        showConditions.push(['true', 'false']);
        tileset.style = new Cesium.Cesium3DTileStyle({
          show: { conditions: showConditions },
          color: { conditions },
        });
      } else {
        tileset.style = new Cesium.Cesium3DTileStyle({ color: { conditions } });
      }
    }
    guids.forEach(g => highlightedFeaturesRef.current.add(g));
  }, []);

  const clearHighlights = useCallback((tilesetId = 'design') => {
    // Only clear style on the specified tileset (default: design)
    const tileset = tilesetsRef.current.get(tilesetId);
    if (tileset) {
      tileset.style = undefined;
    }
    highlightedFeaturesRef.current.clear();
  }, []);

  const zoomToFeature = useCallback(async (featureId: string) => {
    if (!viewerRef.current) return;

    // Highlight the feature
    highlightFeature(featureId, HIGHLIGHT_COLOR);

    // Zoom to the first tileset (in production, you'd query feature bounds from backend)
    const firstTileset = tilesetsRef.current.values().next().value;
    if (firstTileset) {
      await viewerRef.current.zoomTo(firstTileset);
    }
  }, [highlightFeature]);

  const add3DTileset = useCallback(async (url: string, options?: Cesium3DTilesetOptions) => {
    if (!viewerRef.current) return null;

    // Use id as registry key if provided, otherwise fall back to URL
    const key = options?.id ?? url;

    // Prevent duplicate tilesets: if already loaded, return existing
    const existingTileset = tilesetsRef.current.get(key);
    if (existingTileset) {
      return existingTileset;
    }

    try {
      const tileset = await Cesium.Cesium3DTileset.fromUrl(url, {
        show: options?.show ?? true,
        maximumScreenSpaceError: options?.maximumScreenSpaceError ?? 16
      });

      if (options?.modelMatrix) {
        tileset.modelMatrix = options.modelMatrix;
      }

      // Reposition tileset to specific location (for incorrectly georeferenced models)
      if (options?.repositionTo) {
        const currentCenter = tileset.boundingSphere.center;
        const targetPosition = Cesium.Cartesian3.fromDegrees(
          options.repositionTo.longitude,
          options.repositionTo.latitude,
          options.repositionTo.height ?? 0
        );
        const translation = Cesium.Cartesian3.subtract(
          targetPosition,
          currentCenter,
          new Cesium.Cartesian3()
        );

        let modelMatrix = Cesium.Matrix4.fromTranslation(translation);

        // Apply rotation if specified
        if (options.repositionTo.rotation !== undefined) {
          const rotationAngle = Cesium.Math.toRadians(options.repositionTo.rotation);
          const rotationMatrix = Cesium.Matrix4.fromRotationTranslation(
            Cesium.Matrix3.fromRotationZ(rotationAngle),
            Cesium.Cartesian3.ZERO
          );

          // Rotate around target position
          const toOrigin = Cesium.Matrix4.fromTranslation(Cesium.Cartesian3.negate(targetPosition, new Cesium.Cartesian3()));
          const fromOrigin = Cesium.Matrix4.fromTranslation(targetPosition);

          modelMatrix = Cesium.Matrix4.multiply(
            fromOrigin,
            Cesium.Matrix4.multiply(
              rotationMatrix,
              Cesium.Matrix4.multiply(toOrigin, modelMatrix, new Cesium.Matrix4()),
              new Cesium.Matrix4()
            ),
            new Cesium.Matrix4()
          );
        }

        tileset.modelMatrix = modelMatrix;
      }
      // Apply height offset and/or rotation if specified (and no reposition)
      else if ((options?.heightOffset !== undefined && options.heightOffset !== 0) || options?.rotation !== undefined) {
        const cartographic = Cesium.Cartographic.fromCartesian(
          tileset.boundingSphere.center
        );
        const surface = Cesium.Cartesian3.fromRadians(
          cartographic.longitude,
          cartographic.latitude,
          0
        );
        const offset = Cesium.Cartesian3.fromRadians(
          cartographic.longitude,
          cartographic.latitude,
          options?.heightOffset ?? 0
        );
        const translation = Cesium.Cartesian3.subtract(offset, surface, new Cesium.Cartesian3());

        // Start with translation matrix
        let modelMatrix = Cesium.Matrix4.fromTranslation(translation);

        // Apply rotation if specified
        if (options?.rotation !== undefined) {
          const center = tileset.boundingSphere.center;
          const rotationAngle = Cesium.Math.toRadians(options.rotation);

          // Create rotation matrix around the tileset center
          const rotationMatrix = Cesium.Matrix4.fromRotationTranslation(
            Cesium.Matrix3.fromRotationZ(rotationAngle),
            Cesium.Cartesian3.ZERO
          );

          // Transform: translate to origin, rotate, translate back, then apply height offset
          const toOrigin = Cesium.Matrix4.fromTranslation(Cesium.Cartesian3.negate(center, new Cesium.Cartesian3()));
          const fromOrigin = Cesium.Matrix4.fromTranslation(center);

          modelMatrix = Cesium.Matrix4.multiply(
            Cesium.Matrix4.multiply(
              Cesium.Matrix4.multiply(fromOrigin, rotationMatrix, new Cesium.Matrix4()),
              toOrigin,
              new Cesium.Matrix4()
            ),
            Cesium.Matrix4.fromTranslation(translation),
            new Cesium.Matrix4()
          );
        }

        tileset.modelMatrix = modelMatrix;
      }

      // Re-check after async load: viewer may be destroyed or tileset already added
      if (!viewerRef.current || viewerRef.current.isDestroyed()) {
        tileset.destroy();
        return null;
      }

      // Check again if tileset was added while we were loading (race condition)
      const existingAfterLoad = tilesetsRef.current.get(key);
      if (existingAfterLoad) {
        tileset.destroy();
        return existingAfterLoad;
      }

      viewerRef.current.scene.primitives.add(tileset);
      tilesetsRef.current.set(key, tileset);
      applyTilesetLighting(tileset);

      // Apply queued visibility (handles toggle-before-load race condition)
      const queuedVisibility = visibilityRef.current.get(key);
      if (queuedVisibility !== undefined) {
        tileset.show = queuedVisibility;
      }

      // Force render to ensure visibility changes are displayed
      viewerRef.current.scene.requestRender();

      return tileset;
    } catch {
      return null;
    }
  }, []);

  const addIonTileset = useCallback(async (assetId: number) => {
    if (!viewerRef.current) return null;

    try {
      const tileset = await Cesium.Cesium3DTileset.fromIonAssetId(assetId);
      viewerRef.current.scene.primitives.add(tileset);
      tilesetsRef.current.set(`ion-${assetId}`, tileset);

      // Apply default style if exists
      const extras = tileset.asset.extras;
      if (Cesium.defined(extras) && Cesium.defined(extras.ion) && Cesium.defined(extras.ion.defaultStyle)) {
        tileset.style = new Cesium.Cesium3DTileStyle(extras.ion.defaultStyle);
      }

      applyTilesetLighting(tileset);

      return tileset;
    } catch {
      return null;
    }
  }, []);

  const getViewer = useCallback(() => viewerRef.current, []);

  const addMarker = useCallback((id: string, lon: number, lat: number, label?: string) => {
    if (!viewerRef.current) return;

    viewerRef.current.entities.add({
      id,
      name: label || id,
      position: Cesium.Cartesian3.fromDegrees(lon, lat, 0),
      point: {
        pixelSize: 10,
        color: Cesium.Color.fromCssColorString(HIGHLIGHT_COLOR),
        outlineColor: Cesium.Color.WHITE,
        outlineWidth: 2,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      },
      label: label ? {
        text: label,
        font: '12px sans-serif',
        fillColor: Cesium.Color.WHITE,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 2,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(0, -12),
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      } : undefined
    });
  }, []);

  const setTilesetVisibility = useCallback((key: string, visible: boolean) => {
    visibilityRef.current.set(key, visible);
    const tileset = tilesetsRef.current.get(key);
    if (tileset) {
      tileset.show = visible;
      // Force render to ensure visibility change is displayed
      viewerRef.current?.scene.requestRender();
    }
  }, []);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    flyTo,
    highlightFeature,
    highlightFeatures,
    clearHighlights,
    zoomToFeature,
    add3DTileset,
    addIonTileset,
    getViewer,
    addMarker,
    setTilesetVisibility
  }), [flyTo, highlightFeature, highlightFeatures, clearHighlights, zoomToFeature, add3DTileset, addIonTileset, getViewer, addMarker, setTilesetVisibility]);

  if (error) {
    return (
      <div className={`${className} flex items-center justify-center bg-slate-900`}>
        <div className="text-white/60 text-center p-6">
          <p className="mb-2">Unable to load 3D viewer</p>
          <p className="text-xs text-white/40">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className={`${className} cesium-container-wrapper`}
      style={{ 
        position: 'relative', 
        width: '100%', 
        height: '100%',
        overflow: 'hidden'
      }}
    />
  );
});

CesiumViewerComponent.displayName = 'CesiumViewer';

export default CesiumViewerComponent;
