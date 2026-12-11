'use client';

import { useEffect, useRef, useState } from 'react';
import { Viewer, DefaultViewerParams, SpeckleLoader, UrlHelper, CameraController, FilteringExtension, SelectionExtension, SectionTool } from '@speckle/viewer';
import { Box3, Vector3 } from 'three';
import { GeminiService } from '../../services/gemini';

interface SpeckleViewerBIMProps {
    projectId: string;
    modelIds: string[];
    token?: string;
    className?: string;
}

export default function SpeckleViewerBIM({
    projectId,
    modelIds,
    token,
    className = "w-full h-full"
}: SpeckleViewerBIMProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const viewerRef = useRef<Viewer | null>(null);
    const initializing = useRef(false);

    // State
    const [status, setStatus] = useState('Initializing...');
    const [modelMap, setModelMap] = useState<Record<string, string>>({});
    const [hiddenModels, setHiddenModels] = useState<Set<string>>(new Set());
    const [reloads, setReloads] = useState(0);

    // Room List State
    interface RoomData {
        id: string;
        name: string;
        number?: string;
        area?: number;
        perimeter?: number;
        height?: number;
    }
    const [rooms, setRooms] = useState<RoomData[]>([])

    // AI Render State
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [geminiKey, setGeminiKey] = useState(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
    const [renderPrompt, setRenderPrompt] = useState("Generate a high-quality IMPACTFUL IMAGE properly rendered. Enhance this architectural view into a stunning, photorealistic visualization. Keep the specific camera angle and building geometry exactly as shown, but dramatically upgrade the materials, lighting, and atmosphere. Use high-end architectural photography, cinematic lighting, 2k resolution, highly detailed textures, and realistic reflections. Make it look like a portfolio-ready professional render. Output purely the visual result.");
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [statusText, setStatusText] = useState('Dreaming...');
    const [error, setError] = useState<string | null>(null);


    const MODEL_NAMES: Record<string, string> = {
        'f07720ff93': 'Proposed Design',
    };

    const scanForRooms = () => {
        if (!viewerRef.current) return

        const tree = viewerRef.current.getWorldTree()

        const foundRooms: RoomData[] = []
        const uniqueIds = new Set<string>()
        const objectTypes = new Set<string>()

        // Recursive function to traverse the tree/object reference
        const traverse = (node: any, levelName: string | null = null, depth: number = 0) => {
            if (!node) return;
            if (depth > 100) return; // Safety break

            // Handle standard Speckle Node vs raw object
            const data = node.model?.data || node.model || node;
            const source = data.raw || data;

            if (!source) return;

            // 1. Check current node
            const type = (source.speckle_type || "").toLowerCase();
            const category = (source.category || "").toLowerCase();
            const ifcType = (source.ifcType || source.ifc_type || "").toLowerCase();

            // Try to detect Level/Storey
            // IFC structure: Project -> Site -> Building -> BuildingStorey -> Space
            let currentLevel = levelName;
            if (type.endsWith("buildingstorey") || ifcType === "ifcbuildingstorey" || category.includes("level")) {
                currentLevel = source.name || source.Name || "Unknown Level";
            }
            // Sometimes level is a property on the object
            if (!currentLevel && source.level) {
                currentLevel = source.level.name || source.level.Name || source.level;
            }

            if (source.speckle_type) objectTypes.add(source.speckle_type);

            // FILTER: Target actual DataObjects that are IfcSpaces, not just Collections
            const isCollection = type.includes("collection");
            const isRoom = type.includes("room") || type.includes("space") || category.includes("room") || category.includes("space") || type.endsWith("ifcspace") || ifcType === "ifcspace";

            // STRICT CHECK: Must be a room, NOT a collection, and MUST have geometry
            if (isRoom && !isCollection) {

                // GEOMETRY CHECK: Only include if it has displayValue (3D geometry)
                if ((!source.displayValue || source.displayValue.length === 0) && (!source['@displayValue'])) {
                    return; // Skip non-geometric rooms
                }

                // Try to find a more descriptive name
                let name = source.name || "Unnamed";
                const props = source.properties || {};
                const identity = props["Identity Data"] || {};
                const attributes = props["Attributes"] || {};
                const dimensions = props["Dimensions"] || {};
                const constraints = props["Constraints"] || {}; // NEW: Extract constraints

                // Construct name: "Room Name" + " " + "Number"
                // e.g. "Office 101" or just "Room 101"
                const longName = attributes.LongName || source.LongName;
                const roomName = identity.Name || longName || source.roomName;
                const number = source.number || source.roomNumber || identity.Number || attributes.Tag || source.elementId;

                let finalName = "Unnamed Room";
                if (longName) {
                    finalName = longName;
                } else if (roomName) {
                    finalName = roomName;
                }

                // If name is still just the number, prefix it
                if (finalName === number) {
                    finalName = `Room ${finalName}`
                }

                // Level Extraction (Traversal or Property)
                let levelToUse = currentLevel;
                if (!levelToUse || levelToUse === "Unknown Level") {
                    // Check properties for Level
                    // User screenshot showed: properties -> Constraints -> Level
                    // Also check top-level "Level" just in case.
                    const constraintLevel = constraints.Level || constraints["Constraint"]?.Level;
                    if (constraintLevel) levelToUse = constraintLevel;
                    else if (props.Level) levelToUse = props.Level;
                }

                // Prepend Level if available
                if (levelToUse) {
                    finalName = `${levelToUse} - ${finalName}`;
                }

                // Extract Dimensions with robust checks
                // Helper to parse if string
                const parseVal = (val: any) => typeof val === 'string' ? parseFloat(val) : (typeof val === 'number' ? val : undefined);

                const area = parseVal(dimensions.Area || source.Area || props.Area);
                const perimeter = parseVal(dimensions.Perimeter || source.Perimeter || props.Perimeter);
                const height = parseVal(dimensions.UnboundedHeight || source.UnboundedHeight || props.UnboundedHeight || dimensions["Unbounded Height"]);

                // Use the ID that allows selection - prefer node.model.id if available
                const finalId = node.model?.id || source.id;

                // DUPLICATE CHECK
                if (finalId && !uniqueIds.has(finalId)) {
                    uniqueIds.add(finalId);
                    foundRooms.push({
                        id: finalId,
                        name: finalName,
                        number,
                        area,
                        perimeter,
                        height
                    })
                }
            }

            // 2. Recurse into known container properties
            // Standard Speckle Node children
            if (node.children && Array.isArray(node.children)) {
                node.children.forEach((child: any) => traverse(child, currentLevel, depth + 1));
            }
            // "elements" or "products" lists often found in IFC imports
            if (source.elements && Array.isArray(source.elements)) {
                source.elements.forEach((child: any) => traverse(child, currentLevel, depth + 1));
            }
            if (source.products && Array.isArray(source.products)) {
                source.products.forEach((child: any) => traverse(child, currentLevel, depth + 1));
            }
            // "displayValue" sometimes holds geometry but usually not logical children
        };

        try {
            // Start traversal from the root
            // We use the internal tree structure if possible, or just the root content
            // tree.walk is good for the visual tree, but sometimes data is hidden.
            // Let's stick to tree.walk but with our smarter check on each node.

            // Actually, tree.walk is just a helper for node.children. 
            // Let's use it but apply our robust 'source' extraction.
            tree.walk((node: any) => {
                traverse(node);
                return true;
            });

        } catch (e) {
            console.error("Scan failed:", e)
        }

        setRooms(foundRooms)
    }

    const handleRoomClick = async (id: string) => {
        if (!viewerRef.current) return
        try {
            // 1. Select the room using SelectionExtension
            const selection = viewerRef.current.getExtension(SelectionExtension)
            if (selection) {
                selection.selectObjects([id])
            }

            // 2. Smart Navigation
            // The Room object itself might not have geometry (it's a logical container).
            // We need to find its 'displayValue' which contains the geometry references.
            const tree = viewerRef.current.getWorldTree()
            const rawNode = tree.findId(id)
            const roomNode = Array.isArray(rawNode) ? rawNode[0] : rawNode

            if (roomNode) {
                const model = (roomNode as any).model || roomNode.model
                // Collect IDs of actual geometry
                const geometryIds: string[] = []

                // Check displayValue (common for IFC objects)
                if (model.displayValue) {
                    if (Array.isArray(model.displayValue)) {
                        model.displayValue.forEach((ref: any) => {
                            if (ref.referencedId) geometryIds.push(ref.referencedId)
                            else if (typeof ref === 'string') geometryIds.push(ref)
                        })
                    }
                }

                const camControl = viewerRef.current.getExtension(CameraController)
                if (camControl && geometryIds.length > 0) {
                    // Get the bounding box of the geometry
                    // @ts-ignore
                    const renderer = viewerRef.current.getRenderer()
                    // @ts-ignore
                    const box = renderer.boxFromObjects(geometryIds) as Box3

                    if (box && !box.isEmpty()) {
                        const center = box.getCenter(new Vector3())
                        // Move camera TO the centroid (inside the room)
                        // Look slightly forward to avoid disorientation
                        const target = center.clone().add(new Vector3(1, 0, 0))

                        // @ts-ignore
                        camControl.setLookAt(center, target, true)
                    } else {
                        // Fallback if box calculation fails
                        // @ts-ignore
                        camControl.setCameraView(geometryIds, true)
                    }
                } else {
                    // Fallback to zooming to the room ID itself
                    // @ts-ignore
                    if (camControl) camControl.setCameraView([id], true)
                    // @ts-ignore
                    else if (viewerRef.current.zoom) viewerRef.current.zoom([id], 0.8, true)
                }
            } else {
                console.warn("Room Node not found in WorldTree")
                // @ts-ignore
                if (viewerRef.current.zoom) viewerRef.current.zoom([id], 0.8, true)
            }

        } catch (e) {
            console.error("Room Selection Error", e)
        }
    }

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

    const handleRenderClick = async () => {
        if (!geminiKey) {
            setShowSettings(true)
            return
        }

        if (!viewerRef.current) return

        setIsAnalyzing(true)
        setStatusText('Capturing...')
        setCapturedImage(null)
        setError(null)

        try {
            // Capture screenshot
            const screenshot = await viewerRef.current.screenshot()
            setCapturedImage(screenshot)

            setStatusText('Sending to AI...')

            // Force a re-render to ensure the scene comes back
            // @ts-ignore
            if (viewerRef.current.requestRender) viewerRef.current.requestRender()
            // @ts-ignore
            if (viewerRef.current.needsRender) viewerRef.current.needsRender = true

            const service = new GeminiService(geminiKey)
            const result = await service.analyzeImage(screenshot, renderPrompt)

            setStatusText('Processing...')

            // If we got an image back, show it!
            if (result.image) {
                setResultImage(result.image) // New state for final render
            } else {
                // Fallback to text if it refused to generate an image
                setError(result.text || "No response generated.")
            }

        } catch (e: any) {
            console.error(e)
            setError("Analysis failed: " + e.message)
        } finally {
            setIsAnalyzing(false)
            setStatusText('Dreaming...')
        }
    }

    const handleDownload = () => {
        if (!resultImage) return

        const link = document.createElement('a')
        link.href = resultImage
        link.download = `speckle-render-${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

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
                viewer.createExtension(SectionTool); // Added SectionTool as per source code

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

                    // Auto-scan for rooms after short delay to ensure everything is processed
                    setTimeout(() => {
                        scanForRooms();
                    }, 2000);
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
        <div className={`${className} bg-slate-900 relative`}>
            <div ref={containerRef} className="w-full h-full relative" />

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

            {/* AI CHAT INTERFACE (Bottom Center) - Only visible when loaded */}
            {status === 'Loaded' && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[600px] max-w-[90vw] z-[1000] flex gap-3 items-end pointer-events-auto">
                    {/* Chat Input Area */}
                    <div className="flex-1 bg-slate-900/95 rounded-3xl p-2 border border-slate-600 shadow-xl backdrop-blur-xl flex items-center gap-2">
                        <textarea
                            value={renderPrompt}
                            onChange={(e) => setRenderPrompt(e.target.value)}
                            placeholder="Describe how you want to render this view..."
                            className="flex-1 bg-transparent border-none text-white p-3 text-base resize-none outline-none min-h-[24px] max-h-[100px] font-sans"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault()
                                    handleRenderClick()
                                }
                            }}
                        />

                        <button
                            onClick={handleRenderClick}
                            disabled={isAnalyzing}
                            className={`bg-gradient-to-r from-pink-500 to-purple-600 border-none rounded-full px-6 py-2.5 font-bold text-base cursor-pointer text-white shadow-lg whitespace-nowrap h-11 flex items-center gap-2 transition-transform active:scale-95 ${isAnalyzing ? 'opacity-70' : 'opacity-100'}`}
                        >
                            {isAnalyzing ? `✨ ${statusText}` : '✨ Magic Render'}
                        </button>
                    </div>

                    {/* Settings Button */}
                    <button
                        onClick={() => setShowSettings(true)}
                        className="bg-slate-900/90 border border-slate-600 rounded-full w-[50px] h-[50px] flex items-center justify-center cursor-pointer text-slate-400 shadow-lg text-xl backdrop-blur-sm hover:text-white transition-colors"
                        title="API Settings"
                    >
                        ⚙️
                    </button>
                </div>
            )}

            {/* ROOMS LIST PANEL (Right Side) */}
            {status === 'Loaded' && (
                <div className="absolute top-24 right-5 w-[250px] max-h-[calc(100vh-250px)] bg-slate-900/85 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-white flex flex-col z-[1000] shadow-2xl transition-transform">
                    <h3 className="mt-0 mb-4 text-lg border-b border-gray-600 pb-2 flex justify-between items-center">
                        <span>🏢 Rooms ({rooms.length})</span>
                        <button onClick={scanForRooms} className="bg-transparent border-none cursor-pointer text-lg hover:text-blue-400 transition-colors" title="Rescan Model">🔄</button>
                    </h3>

                    <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
                        {rooms.length === 0 ? (
                            <div className="text-gray-400 italic text-sm text-center py-4">
                                {initializing.current ? 'Loading...' : 'Click 🔄 to scan for rooms'}
                            </div>
                        ) : (
                            rooms.map((room) => (
                                <button
                                    key={room.id}
                                    onClick={() => handleRoomClick(room.id)}
                                    className="bg-white/5 border border-transparent rounded-lg p-3 text-left text-gray-200 cursor-pointer transition-all hover:bg-blue-500/20 hover:border-blue-500 group flex flex-col gap-1"
                                >
                                    <div className="flex justify-between items-start w-full">
                                        <div className="font-bold text-sm group-hover:text-white transition-colors text-ellipsis overflow-hidden whitespace-nowrap max-w-[70%]">
                                            {room.name || 'Unnamed Room'}
                                        </div>
                                        {room.number && <div className="text-xs font-mono bg-white/10 px-1.5 py-0.5 rounded text-gray-400">{room.number}</div>}
                                    </div>

                                    {/* Dimensions info */}
                                    <div className="flex flex-wrap gap-2 mt-1 text-[10px] text-gray-500 group-hover:text-gray-400">
                                        {room.area && (
                                            <div title="Area">
                                                📐 {room.area.toFixed(1)}m²
                                            </div>
                                        )}
                                        {room.height && (
                                            <div title="Height">
                                                ↕️ {room.height.toFixed(1)}m
                                            </div>
                                        )}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* FULL SCREEN RENDER OVERLAY */}
            {resultImage && (
                <div className="absolute top-0 left-0 w-full h-full z-[3000] bg-black flex flex-col items-center justify-center">
                    <img src={resultImage} alt="AI Render" className="max-w-full max-h-full object-contain" />

                    <button
                        onClick={handleDownload}
                        className="absolute bottom-10 px-6 py-3 bg-blue-600 text-white border-none rounded-full font-bold text-base cursor-pointer shadow-xl flex items-center gap-2 hover:bg-blue-700 transition-colors"
                    >
                        📥 Download Image
                    </button>

                    <button
                        onClick={() => setResultImage(null)}
                        className="absolute top-8 right-8 px-6 py-3 bg-white text-black border-none rounded-full font-bold text-base cursor-pointer shadow-xl z-[3001] hover:bg-gray-100 transition-colors"
                    >
                        ✕ Back to Viewer
                    </button>
                </div>
            )}

            {/* Settings Modal */}
            {showSettings && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2000] bg-slate-900 p-8 rounded-2xl shadow-2xl text-white w-[400px] max-w-[90vw] border border-slate-700">
                    <h3 className="mt-0 mb-5 text-xl font-bold">⚙️ API Settings</h3>

                    <div className="mb-5">
                        <label className="block text-sm mb-2 text-slate-400">Gemini API Key</label>
                        <input
                            type="password"
                            placeholder="AIzaSy..."
                            value={geminiKey}
                            onChange={e => setGeminiKey(e.target.value)}
                            className="w-full p-3 rounded-lg border border-slate-700 bg-slate-800 text-white text-base focus:border-blue-500 focus:outline-none"
                        />
                        <p className="text-xs text-slate-500 mt-1.5">
                            Key is stored in component state only (resets on refresh).
                        </p>
                    </div>

                    <div className="flex gap-2.5 justify-end">
                        <button
                            onClick={() => setShowSettings(false)}
                            className="px-5 py-2 bg-slate-800 text-white border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-700"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {error && (
                <div className="absolute top-5 left-5 z-[100] bg-red-900/90 p-5 rounded-lg text-white max-w-[80%] border border-red-700">
                    <strong>Error:</strong> {error}
                    <button onClick={() => setError(null)} className="ml-4 underline text-sm">Dismiss</button>
                </div>
            )}
        </div>
    );
}
