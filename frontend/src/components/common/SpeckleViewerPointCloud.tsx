'use client';

import { useEffect, useRef, useState } from 'react';
import { Viewer, DefaultViewerParams, SpeckleLoader, UrlHelper, CameraController, FilteringExtension, SelectionExtension } from '@speckle/viewer';

interface SpeckleViewerPointCloudProps {
    projectId: string;
    modelIds: string[];
    token?: string;
    className?: string;
}

export default function SpeckleViewerPointCloud({
    projectId,
    modelIds,
    token,
    className = "w-full h-full"
}: SpeckleViewerPointCloudProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const viewerRef = useRef<Viewer | null>(null);
    const initializing = useRef(false);

    // State
    const [status, setStatus] = useState('Initializing...');
    const [modelMap, setModelMap] = useState<Record<string, string>>({});
    const [hiddenModels, setHiddenModels] = useState<Set<string>>(new Set());
    const [reloads, setReloads] = useState(0);

    const MODEL_NAMES: Record<string, string> = {
        '92ade5cdbe': 'Point Cloud',
        '0cf496f8cf': 'As Built'
    };

    const toggleModelVisibility = (modelId: string) => {
        const viewer = viewerRef.current;
        if (!viewer) return;

        const objectId = modelMap[modelId];
        if (!objectId) return;

        const isHidden = hiddenModels.has(modelId);
        const newHidden = new Set(hiddenModels);
        const filtering = viewer.getExtension(FilteringExtension);

        if (filtering) {
            if (isHidden) {
                filtering.showObjects([objectId]);
                newHidden.delete(modelId);
            } else {
                filtering.hideObjects([objectId], 'hide', true);
                newHidden.add(modelId);
            }
            setHiddenModels(newHidden);
            setReloads(r => r + 1);

            viewer.requestRender();
            (viewer as any).needsRender = true;
            setTimeout(() => {
                if (viewerRef.current) {
                    viewerRef.current.requestRender();
                    (viewerRef.current as any).needsRender = true;
                }
            }, 50);
        }
    };

    useEffect(() => {
        // Prevent double-initialization in React Strict Mode
        if (viewerRef.current || initializing.current) return;
        initializing.current = true;

        const init = async () => {
            if (!containerRef.current) return;

            try {
                setStatus('Starting Viewer...');

                // 1. Create Viewer with performance optimizations
                const viewer = new Viewer(containerRef.current, {
                    ...DefaultViewerParams,
                    verbose: false,
                    showStats: false,
                });
                await viewer.init();
                viewerRef.current = viewer;

                // 2. Add Standard Extensions
                viewer.createExtension(CameraController);
                viewer.createExtension(SelectionExtension);
                viewer.createExtension(FilteringExtension);

                // 3. Load Models in parallel for better performance
                if (token && projectId && modelIds.length > 0) {
                    setStatus(`Loading ${modelIds.length} models...`);

                    // Load all models in parallel
                    const modelMappings = await Promise.all(
                        modelIds.map(async (modelId) => {
                            const url = `https://app.speckle.systems/projects/${projectId}/models/${modelId}`;
                            const urls = await UrlHelper.getResourceUrls(url, token);

                            let objectId: string | null = null;

                            for (const resolveUrl of urls) {
                                const loader = new SpeckleLoader(viewer.getWorldTree(), resolveUrl, token);
                                await viewer.loadObject(loader, true);

                                // Capture Object ID for filtering
                                const match = resolveUrl.match(/\/objects\/([a-zA-Z0-9]+)/);
                                if (match && match[1]) {
                                    objectId = match[1];
                                }
                            }

                            return { modelId, objectId };
                        })
                    );

                    // Build model map from parallel results
                    const newModelMap: Record<string, string> = {};
                    for (const { modelId, objectId } of modelMappings) {
                        if (objectId) {
                            newModelMap[modelId] = objectId;
                        }
                    }

                    setModelMap(newModelMap);
                    setStatus('Loaded');
                } else {
                    setStatus('Waiting for Props...');
                }

            } catch (e) {
                setStatus(`Error: ${e}`);
            } finally {
                initializing.current = false;
            }
        };

        init();

        return () => {
            if (viewerRef.current) {
                viewerRef.current.dispose();
                viewerRef.current = null;
                initializing.current = false;
            }
        };
    }, [projectId, modelIds, token]);

    return (
        <div ref={containerRef} className={`${className} bg-slate-900 relative`}>
            {/* Hidden state node to force re-render sync */}
            <div className="hidden">{reloads}</div>

            {status !== 'Loaded' && (
                <div className="absolute inset-0 flex items-center justify-center text-white/50 text-xs font-mono bg-black/50 z-10 transition-opacity duration-500 pointer-events-none">
                    {status}
                </div>
            )}


            {/* Control Panel */}
            {status === 'Loaded' && (
                <div className="absolute bottom-4 left-4 p-3 z-20 bg-slate-900/90 backdrop-blur-md border border-white/10 text-white rounded-xl shadow-2xl min-w-[180px]">
                    <div className="mb-2">
                        <div className="font-bold text-[10px] text-white/40 uppercase tracking-widest">
                            Models
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        {modelIds.map(id => (
                            <button
                                key={id}
                                onClick={() => toggleModelVisibility(id)}
                                className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all text-xs font-medium border uppercase tracking-wider ${hiddenModels.has(id)
                                    ? 'bg-slate-900/50 border-slate-800 text-white/30 hover:bg-slate-800'
                                    : 'bg-slate-700 border-slate-600 text-white hover:bg-slate-600 shadow-md'
                                    }`}
                            >
                                <span>{MODEL_NAMES[id] || id.substring(0, 6)}</span>
                                <span className="ml-2">
                                    {hiddenModels.has(id) ?
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-500" /> :
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                                    }
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
