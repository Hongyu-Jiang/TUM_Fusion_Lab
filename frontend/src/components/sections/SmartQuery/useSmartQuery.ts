import { useState, useRef, useEffect, useCallback } from 'react';
import type { Message } from '@/types';
import type { CesiumViewerRef } from '../../common/CesiumViewer';
import type { FeatureInfo } from './types';
import { INITIAL_MESSAGE, API_ENDPOINT, createDemoResponse } from './constants';

const extractAllGeoJSON = (node: any, collection: any[]) => {
  if (!node) return;
  if (Array.isArray(node)) {
    node.forEach(item => extractAllGeoJSON(item, collection));
  }
  else if (typeof node === 'object') {
    if (node.geojson) {
      collection.push(node);
    }
    if (node.sub_results) extractAllGeoJSON(node.sub_results, collection);
    if (node.context) extractAllGeoJSON(node.context, collection);
    if (node.data) extractAllGeoJSON(node.data, collection);
  }
};

interface UseSmartQueryOptions {
  prepareForHighlight?: () => void;
  resetAfterHighlight?: () => void;
  showDesignSpace?: () => void;
  showAsBuiltSpace?: () => void;
}

export function useSmartQuery(
  cesiumRef: React.RefObject<CesiumViewerRef | null>,
  options?: UseSmartQueryOptions
) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureInfo | null>(null);

  const [pathData, setPathData] = useState<any>(null);
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [showIntroPanel, setShowIntroPanel] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  // Auto-focus input after loading completes
  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const addMessage = (msg: Omit<Message, 'id' | 'timestamp'>) => {
    setMessages((prev) => [...prev, { ...msg, id: `${Date.now()}`, timestamp: new Date() }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userContent = input;
    // temporarily store user selected id
    const currentSelectedId = selectedFeature?.id || null;
    addMessage({ role: 'user', content: userContent });
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userContent, selected_id: currentSelectedId }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      cesiumRef.current?.clearHighlights();
      if (data.highlighted_guids?.length) {
        // Prepare scene: turn off asBuilt, turn on design + designSpace, then highlight all 4 tilesets
        options?.prepareForHighlight?.();
        cesiumRef.current?.highlightFeatures(data.highlighted_guids, '#008cff', 'design');                 // design (CMYK yellow, transparent others)
        cesiumRef.current?.highlightFeatures(data.highlighted_guids, '#008cff', 'asBuilt');              // asBuilt (same yellow style)
        cesiumRef.current?.highlightFeatures(data.highlighted_guids, '#008cff', 'designSpace', true, 1.0);     // designSpace (yellow, solid, hide others)
        cesiumRef.current?.highlightFeatures(data.highlighted_guids, '#008cff', 'asBuiltSpace', true, 1.0);    // asBuiltSpace (yellow, solid, hide others)
        options?.showDesignSpace?.();
        options?.showAsBuiltSpace?.();
      }

      if (data.analysis_types && Array.isArray(data.analysis_types) && data.analysis_types.length >0){
        const layerType = data.analysis_types[0].toLowerCase();
        setActiveLayer(layerType);
      } else {
        setActiveLayer(null);
      }

      let allGeoJsonItems: any[] = [];

      extractAllGeoJSON(data.context, allGeoJsonItems);
      extractAllGeoJSON(data.metadata, allGeoJsonItems);

      if (allGeoJsonItems.length > 0) {
        try {
          // package as FeatureCollection
          const featureCollection = {
            type: "FeatureCollection",
            features: allGeoJsonItems.map((item: any) => {
              const geometry = typeof item.geojson === 'string'
                ? JSON.parse(item.geojson)
                : item.geojson;

              return {
                type: "Feature",
                properties: item,
                geometry: geometry
              };
            })
          };
          
          setPathData(featureCollection);
        } catch (e) {
          console.error('Failed to construct FeatureCollection:', e);
          setPathData(null);
        }
      } else {
        setPathData(null);
      }
      
      addMessage({
        role: 'assistant',
        content: data.answer || data.response || 'No response generated.',
      });
    } catch {
      addMessage({ role: 'assistant', content: createDemoResponse(userContent, cesiumRef) });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearAll = useCallback(() => {
    setSelectedFeature(null);
    setInput('');
    setPathData(null);
    setActiveLayer(null);
    cesiumRef.current?.clearHighlights();
    cesiumRef.current?.clearHighlights('asBuilt');
    cesiumRef.current?.clearHighlights('designSpace');
    cesiumRef.current?.clearHighlights('asBuiltSpace');
    options?.resetAfterHighlight?.();
  }, [cesiumRef, options]);

  const handleFeatureClick = (feature: { id?: string; properties?: Record<string, unknown> }) => {
    // Clicked on empty space or non-feature
    if (!feature.id) {
      handleClearAll();
      return;
    }
    
    // Ignore clicks on permanently transparent features
    if (feature.id === 'DEBY_LOD2_4906982') return;
    // Highlighting is handled internally by CesiumViewer on click
    setSelectedFeature(feature.id ? { id: feature.id, properties: feature.properties || {} } : null);
    if (feature.id) {
      const newText = `Info for ${feature.id}: `;
      setInput(newText);
      inputRef.current?.focus();
    }
  };

  return {
    messages,
    input,
    setInput,
    isLoading,
    selectedFeature,
    showIntroPanel,
    setShowIntroPanel,
    handleSubmit,
    handleFeatureClick,
    handleClearAll,
    scrollRef,
    inputRef,
    pathData,
    activeLayer,
  };
}
