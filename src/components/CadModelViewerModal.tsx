import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  X, RotateCw, Eye, Layers, Maximize2, Minimize2, 
  Box, Compass, ShieldAlert, Cpu, Sparkles, MoveUpRight, Info
} from 'lucide-react';

export interface CadModelData {
  id: string;
  name: string;
  discipline: string;
  code: string;
  description: string;
  dimensions: string;
  material: string;
  pipesCount: string;
  softwareUsed: string;
}

export const CAD_PROJECT_MODELS: CadModelData[] = [
  {
    id: 'skid-package-3d',
    name: 'UNIDATA Process Skid & Manifold Package 3D',
    discipline: 'Piping & Structural Skid Design',
    code: 'ASME B31.3 / AISC 360',
    description: 'Complete 3D CAD model of a high-pressure chemical dosing skid including suction headers, centrifugal pump tie-ins, isolation valves, and structural baseframe.',
    dimensions: '4.8m x 2.4m x 3.1m',
    material: 'ASTM A312 TP316L / CS A106 Gr.B',
    pipesCount: '38 Line Segments / 14 Valves',
    softwareUsed: 'E3D / PDMS / Navisworks'
  },
  {
    id: 'pipe-stress-loop-3d',
    name: 'Pipe Stress Expansion Loop & Hanger Assembly',
    discipline: 'Pipe Stress Analysis (CAESAR II)',
    code: 'ASME B31.3 / API 610',
    description: '3D FEA stress model of high-temperature steam header with spring hangers, guide supports, expansion loops, and vessel nozzle interface loading.',
    dimensions: '8.2m x 3.5m x 4.0m',
    material: 'ASTM A106 Gr.B / Alloy Steel',
    pipesCount: 'NPS 12" SCH 80 Main Header',
    softwareUsed: 'CAESAR II / ANSYS FEA'
  },
  {
    id: 'hydraulic-pump-skid-3d',
    name: 'Multi-Stage Hydraulic Pump Station Skid',
    discipline: 'Hydraulic Calculations & Skid Design',
    code: 'API 610 11th Ed / Hydraulic Institute',
    description: 'Hydraulically optimized dual centrifugal pump skid featuring suction diffusers, check valves, flow meters, and vibration-damped structural baseplate.',
    dimensions: '3.6m x 2.0m x 2.2m',
    material: 'Duplex Stainless Steel UNS S31803',
    pipesCount: 'NPS 8" Suction / NPS 6" Discharge',
    softwareUsed: 'AFT Fathom / SolidWorks 3D'
  },
  {
    id: 'structural-dfma-module-3d',
    name: 'DfMA Offshore Structural Base Frame Module',
    discipline: 'Structural Engineering & DfMA',
    code: 'AISC 360-16 / DNV 2.7-3',
    description: 'Heavy structural steel skid frame designed for offshore lifting and transportation. Features certified pad eyes, internal cross-bracing, and load spreader beams.',
    dimensions: '6.0m x 3.0m x 2.8m',
    material: 'Structural Steel S355JR / AISC W-Beams',
    pipesCount: 'W12x65 Main Members / UC Bracing',
    softwareUsed: 'Tekla Structures / STAAD.Pro'
  },
  {
    id: 'fea-cfd-nozzle-3d',
    name: 'CFD Flow Distributer & FEA Vessel Nozzle',
    discipline: 'FEA & CFD Simulation',
    code: 'ASME Sec VIII Div 2 / ANSYS',
    description: 'Complex vessel nozzle connection with internal flow distribution vanes analyzed for high-velocity liquid erosion, thermal fatigue, and stress concentration.',
    dimensions: '1.8m x 1.2m x 1.2m',
    material: 'Super Duplex UNS S32750 / Alloy 625',
    pipesCount: 'NPS 14" Flanged Nozzle Connection',
    softwareUsed: 'ANSYS Fluent & ANSYS Mechanical'
  }
];

export type CameraPresetView = 'isometric' | 'top' | 'front' | 'bottom' | 'left' | 'right' | 'back';
export type RenderStyleMode = 'shaded' | 'wireframe' | 'xray';
export type ViewportDisplayMode = 'single' | 'multiview';

interface CadModelViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialModelId?: string;
}

export const CadModelViewerModal: React.FC<CadModelViewerModalProps> = ({
  isOpen,
  onClose,
  initialModelId
}) => {
  const [selectedModel, setSelectedModel] = useState<CadModelData>(CAD_PROJECT_MODELS[0]);
  const [cameraView, setCameraView] = useState<CameraPresetView>('isometric');
  const [renderStyle, setRenderStyle] = useState<RenderStyleMode>('shaded');
  const [viewportMode, setViewportMode] = useState<ViewportDisplayMode>('single');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [explodeFactor, setExplodeFactor] = useState<number>(0);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update selected model when initialModelId changes
  useEffect(() => {
    if (initialModelId) {
      const found = CAD_PROJECT_MODELS.find(m => m.id === initialModelId || m.name.toLowerCase().includes(initialModelId.toLowerCase()));
      if (found) setSelectedModel(found);
    }
  }, [initialModelId, isOpen]);

  // Three.js Canvas Setup
  useEffect(() => {
    if (!isOpen || !mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(renderStyle === 'wireframe' ? 0x07111E : 0x0A192F);
    sceneRef.current = scene;

    // Grid Floor / Blueprint Grid
    const gridHelper = new THREE.GridHelper(20, 20, 0xF97316, 0x334155);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // Axes Helper
    const axesHelper = new THREE.AxesHelper(3);
    axesHelper.position.set(-8, -1.9, -8);
    scene.add(axesHelper);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(10, 8, 12);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(15, 20, 15);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.6);
    dirLight2.position.set(-15, -10, -15);
    scene.add(dirLight2);

    const orangeLight = new THREE.PointLight(0xF97316, 1.5, 20);
    orangeLight.position.set(0, 5, 0);
    scene.add(orangeLight);

    // Group for 3D model
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // Build Procedural 3D CAD Geometry based on selected model
    build3DCadModel(modelGroup, selectedModel.id, renderStyle, explodeFactor);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // Clear previous canvas
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && modelGroupRef.current && !isDraggingRef.current) {
        modelGroupRef.current.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Mouse Controls for 3D Rotation & Zoom
    const domElement = renderer.domElement;

    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !modelGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      modelGroupRef.current.rotation.y += deltaX * 0.008;
      modelGroupRef.current.rotation.x += deltaY * 0.008;

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      const zoomSpeed = 0.02;
      cameraRef.current.position.z += e.deltaY * zoomSpeed;
      cameraRef.current.position.z = THREE.MathUtils.clamp(cameraRef.current.position.z, 3, 30);
    };

    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElement.addEventListener('wheel', onWheel, { passive: false });

    // Window Resize Handler
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('wheel', onWheel);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
      }
    };
  }, [isOpen, selectedModel, renderStyle]);

  // Re-build geometry when explode factor changes
  useEffect(() => {
    if (modelGroupRef.current) {
      build3DCadModel(modelGroupRef.current, selectedModel.id, renderStyle, explodeFactor);
    }
  }, [explodeFactor]);

  // Handle Preset Camera Views
  const applyCameraPreset = (view: CameraPresetView) => {
    setCameraView(view);
    if (!cameraRef.current) return;

    const cam = cameraRef.current;
    const dist = 14;

    switch (view) {
      case 'isometric':
        cam.position.set(dist * 0.7, dist * 0.6, dist * 0.7);
        break;
      case 'top':
        cam.position.set(0, dist * 1.2, 0.001); // Plan View
        break;
      case 'front':
        cam.position.set(0, 0, dist); // Elevation View
        break;
      case 'bottom':
        cam.position.set(0, -dist * 1.2, 0.001); // Bottom View
        break;
      case 'left':
        cam.position.set(-dist, 0, 0); // Left Side View
        break;
      case 'right':
        cam.position.set(dist, 0, 0); // Right Side View
        break;
      case 'back':
        cam.position.set(0, 0, -dist); // Rear Elevation
        break;
    }

    cam.lookAt(0, 0, 0);
    if (modelGroupRef.current) {
      modelGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#0A192F] border border-slate-700 rounded-2xl w-full max-w-7xl shadow-2xl flex flex-col h-[92vh] max-h-[950px] overflow-hidden text-white relative">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#0F2342] border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#F97316] text-white rounded-lg shadow-md">
              <Box className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#F97316] uppercase tracking-wider">
                  UNIDATA 3D CAD MODEL VIEWER
                </span>
                <span className="bg-slate-800 text-slate-300 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">
                  WebGL 3.0 Interactive
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                {selectedModel.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2.5 bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
              title="Close 3D Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body Content: Split Viewport and Controls */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#07111E]">
          
          {/* Left Column: 3D Interactive Canvas Viewport (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col relative border-b lg:border-b-0 lg:border-r border-slate-800 h-full">
            
            {/* Top Toolbar inside Canvas */}
            <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              
              {/* Preset View Buttons */}
              <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-1.5 rounded-xl shadow-xl flex items-center gap-1 pointer-events-auto">
                <span className="text-[10px] font-mono text-slate-400 uppercase px-2 font-bold hidden sm:inline">Views:</span>
                
                <button
                  onClick={() => applyCameraPreset('isometric')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'isometric' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="3D Isometric Angle View"
                >
                  3D Iso
                </button>
                <button
                  onClick={() => applyCameraPreset('top')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'top' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Top View (Plan)"
                >
                  Top View
                </button>
                <button
                  onClick={() => applyCameraPreset('front')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'front' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Front View (Elevation)"
                >
                  Front
                </button>
                <button
                  onClick={() => applyCameraPreset('bottom')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'bottom' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Bottom View"
                >
                  Bottom
                </button>
                <button
                  onClick={() => applyCameraPreset('left')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'left' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Left Side View"
                >
                  Left
                </button>
                <button
                  onClick={() => applyCameraPreset('right')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    cameraView === 'right' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Right Side View"
                >
                  Right
                </button>
              </div>

              {/* Shading & Display Style Buttons */}
              <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-1.5 rounded-xl shadow-xl flex items-center gap-1 pointer-events-auto">
                <button
                  onClick={() => setRenderStyle('shaded')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    renderStyle === 'shaded' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Shaded
                </button>
                <button
                  onClick={() => setRenderStyle('wireframe')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    renderStyle === 'wireframe' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Wireframe
                </button>
                <button
                  onClick={() => setRenderStyle('xray')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    renderStyle === 'xray' ? 'bg-[#F97316] text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Stress Heatmap
                </button>
              </div>

            </div>

            {/* Viewport Display Area */}
            {viewportMode === 'single' ? (
              <div ref={mountRef} className="w-full flex-1 min-h-[350px] cursor-grab active:cursor-grabbing relative">
                {/* Overlay Hint */}
                <div className="absolute bottom-4 left-4 z-10 bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Click & Drag to rotate • Scroll to zoom</span>
                </div>
              </div>
            ) : (
              /* 6-Orthographic Multi-View Grid Mode */
              <div className="w-full flex-1 min-h-[350px] grid grid-cols-2 sm:grid-cols-3 gap-2 p-4 bg-[#050D17] overflow-y-auto">
                <OrthographicViewCard title="3D Isometric View" subtitle="Perspective 45°" model={selectedModel} viewAngle="iso" />
                <OrthographicViewCard title="Top View (Plan)" subtitle="Look Down (+Y)" model={selectedModel} viewAngle="top" />
                <OrthographicViewCard title="Front View (Elevation)" subtitle="Front Facade (+Z)" model={selectedModel} viewAngle="front" />
                <OrthographicViewCard title="Left Side View" subtitle="Left Elevation (-X)" model={selectedModel} viewAngle="left" />
                <OrthographicViewCard title="Right Side View" subtitle="Right Elevation (+X)" model={selectedModel} viewAngle="right" />
                <OrthographicViewCard title="Bottom View" subtitle="Underside Base (-Y)" model={selectedModel} viewAngle="bottom" />
              </div>
            )}

            {/* Bottom Controls Bar inside Canvas */}
            <div className="p-3 bg-[#091526] border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 z-10">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    autoRotate 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
                  <span>{autoRotate ? 'Auto-Rotation ON' : 'Auto-Rotation OFF'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Display Layout:</span>
                  <button
                    onClick={() => setViewportMode('single')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all cursor-pointer ${
                      viewportMode === 'single' ? 'bg-[#F97316] text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    3D Canvas
                  </button>
                  <button
                    onClick={() => setViewportMode('multiview')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all cursor-pointer ${
                      viewportMode === 'multiview' ? 'bg-[#F97316] text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    6-View Grid
                  </button>
                </div>
              </div>

              {/* Explode View Slider */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs font-mono text-slate-400 shrink-0">Explode View:</span>
                <input
                  type="range"
                  min="0"
                  max="1.5"
                  step="0.05"
                  value={explodeFactor}
                  onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
                  className="w-32 accent-[#F97316] cursor-pointer"
                />
                <span className="text-xs font-mono text-[#F97316] w-8 font-bold">
                  {(explodeFactor * 100).toFixed(0)}%
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Model Selection & Engineering Metadata (4 Cols) */}
          <div className="lg:col-span-4 p-6 bg-[#0A192F] space-y-6 overflow-y-auto h-full border-t lg:border-t-0 border-slate-800">
            
            {/* Model Switcher Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#F97316] font-bold uppercase tracking-wider block">
                Select CAD Project Model:
              </label>
              <select
                value={selectedModel.id}
                onChange={(e) => {
                  const m = CAD_PROJECT_MODELS.find(x => x.id === e.target.value);
                  if (m) setSelectedModel(m);
                }}
                className="w-full bg-[#0F2342] border border-slate-700 text-white rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-[#F97316]"
              >
                {CAD_PROJECT_MODELS.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Active Model Description */}
            <div className="bg-[#0F2342] p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono bg-[#F97316]/20 text-[#F97316] px-2.5 py-0.5 rounded font-bold border border-[#F97316]/30">
                  {selectedModel.discipline}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {selectedModel.code}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedModel.description}
              </p>
            </div>

            {/* Technical Specifications Grid */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-slate-400 uppercase font-bold tracking-wider">
                Model Parameters & Dimensions:
              </h4>

              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <div className="bg-[#0F2342] p-3 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400 font-mono">Envelope Size:</span>
                  <span className="font-bold text-white font-mono">{selectedModel.dimensions}</span>
                </div>
                <div className="bg-[#0F2342] p-3 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400 font-mono">Specification:</span>
                  <span className="font-bold text-slate-200">{selectedModel.material}</span>
                </div>
                <div className="bg-[#0F2342] p-3 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400 font-mono">Component Count:</span>
                  <span className="font-bold text-[#F97316] font-mono">{selectedModel.pipesCount}</span>
                </div>
                <div className="bg-[#0F2342] p-3 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400 font-mono">Design Engine:</span>
                  <span className="font-bold text-slate-200 font-mono">{selectedModel.softwareUsed}</span>
                </div>
              </div>
            </div>

            {/* Quick View Angle Presets Panel */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase font-bold tracking-wider">
                Direct Orthographic Viewports:
              </h4>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => applyCameraPreset('top')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Top View (Plan)</span>
                  <span className="text-[10px] text-[#F97316] font-bold">+Y</span>
                </button>
                <button
                  onClick={() => applyCameraPreset('front')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Front View</span>
                  <span className="text-[10px] text-[#F97316] font-bold">+Z</span>
                </button>
                <button
                  onClick={() => applyCameraPreset('left')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Left Side</span>
                  <span className="text-[10px] text-[#F97316] font-bold">-X</span>
                </button>
                <button
                  onClick={() => applyCameraPreset('right')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Right Side</span>
                  <span className="text-[10px] text-[#F97316] font-bold">+X</span>
                </button>
                <button
                  onClick={() => applyCameraPreset('bottom')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Bottom View</span>
                  <span className="text-[10px] text-[#F97316] font-bold">-Y</span>
                </button>
                <button
                  onClick={() => applyCameraPreset('isometric')}
                  className="p-2.5 bg-[#0F2342] hover:bg-[#1E3A8A] text-slate-200 text-xs font-mono rounded-lg border border-slate-700 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>3D Isometric</span>
                  <span className="text-[10px] text-[#F97316] font-bold">ISO</span>
                </button>
              </div>
            </div>

            {/* Bottom CTA Button inside 3D modal */}
            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={onClose}
                className="w-full py-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>CLOSE 3D VIEWER</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

// Component for rendering individual 2D/3D Orthographic CAD Cards in Multi-View mode
const OrthographicViewCard: React.FC<{
  title: string;
  subtitle: string;
  model: CadModelData;
  viewAngle: 'iso' | 'top' | 'front' | 'bottom' | 'left' | 'right';
}> = ({ title, subtitle, model, viewAngle }) => {
  return (
    <div className="bg-[#0A192F] border border-slate-800 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden group hover:border-[#F97316] transition-all">
      {/* Title Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-white font-mono">{title}</span>
        <span className="text-[10px] font-mono text-[#F97316] bg-[#F97316]/10 px-2 py-0.5 rounded border border-[#F97316]/20">
          {subtitle}
        </span>
      </div>

      {/* Viewport Render Placeholder SVG Graphics */}
      <div className="w-full h-36 bg-[#07111E] rounded-lg border border-slate-800 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-40 pointer-events-none" />
        
        {/* Render Vector CAD Line Art depending on View Angle */}
        <svg className="w-28 h-28 text-[#F97316] opacity-85 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 100 100">
          {viewAngle === 'top' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <rect x="15" y="15" width="70" height="70" rx="4" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="25" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="50" cy="50" r="10" stroke="#F97316" />
              <line x1="15" y1="50" x2="85" y2="50" stroke="#475569" strokeDasharray="2 2" />
              <line x1="50" y1="15" x2="50" y2="85" stroke="#475569" strokeDasharray="2 2" />
            </g>
          )}
          {viewAngle === 'front' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <rect x="10" y="60" width="80" height="25" rx="2" stroke="#38bdf8" />
              <rect x="25" y="25" width="20" height="35" rx="3" />
              <rect x="55" y="25" width="20" height="35" rx="3" />
              <path d="M 35 25 L 35 15 L 65 15 L 65 25" stroke="#F97316" strokeWidth="2" />
            </g>
          )}
          {viewAngle === 'bottom' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <rect x="10" y="10" width="80" height="80" rx="4" stroke="#475569" />
              <circle cx="25" cy="25" r="5" fill="#F97316" />
              <circle cx="75" cy="25" r="5" fill="#F97316" />
              <circle cx="25" cy="75" r="5" fill="#F97316" />
              <circle cx="75" cy="75" r="5" fill="#F97316" />
              <line x1="25" y1="25" x2="75" y2="75" stroke="#38bdf8" strokeDasharray="2 2" />
            </g>
          )}
          {viewAngle === 'left' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <rect x="20" y="65" width="60" height="20" stroke="#38bdf8" />
              <circle cx="50" cy="40" r="20" stroke="#F97316" strokeWidth="2" />
              <line x1="30" y1="65" x2="30" y2="40" stroke="currentColor" />
              <line x1="70" y1="65" x2="70" y2="40" stroke="currentColor" />
            </g>
          )}
          {viewAngle === 'right' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <rect x="20" y="65" width="60" height="20" stroke="#38bdf8" />
              <rect x="35" y="30" width="30" height="35" stroke="#F97316" strokeWidth="2" />
              <line x1="50" y1="15" x2="50" y2="30" stroke="currentColor" />
            </g>
          )}
          {viewAngle === 'iso' && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <path d="M 50 15 L 85 35 L 50 55 L 15 35 Z" stroke="#38bdf8" strokeWidth="2" />
              <path d="M 15 35 L 15 70 L 50 90 L 50 55" stroke="currentColor" />
              <path d="M 85 35 L 85 70 L 50 90" stroke="currentColor" />
              <path d="M 35 45 L 65 60" stroke="#F97316" strokeWidth="2" />
            </g>
          )}
        </svg>

        <span className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-500">
          Scale 1:25
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>ASME Compliant</span>
        <span className="text-[#F97316]">CAD Check OK</span>
      </div>
    </div>
  );
};

// Helper function to build 3D mesh objects programmatically with Three.js
function build3DCadModel(group: THREE.Group, modelId: string, styleMode: RenderStyleMode, explode: number) {
  // Clear existing objects
  while (group.children.length > 0) {
    const obj = group.children[0];
    group.remove(obj);
  }

  const isWireframe = styleMode === 'wireframe';
  const isXRay = styleMode === 'xray';

  // Base Materials
  const pipeMaterial = new THREE.MeshStandardMaterial({
    color: isXRay ? 0x00f0ff : 0x38bdf8,
    metalness: isXRay ? 0.2 : 0.8,
    roughness: isXRay ? 0.1 : 0.2,
    wireframe: isWireframe,
    opacity: isXRay ? 0.7 : 1.0,
    transparent: isXRay
  });

  const orangeValvesMaterial = new THREE.MeshStandardMaterial({
    color: 0xF97316,
    metalness: 0.6,
    roughness: 0.3,
    wireframe: isWireframe
  });

  const vesselMaterial = new THREE.MeshStandardMaterial({
    color: isXRay ? 0xff0055 : 0x0A192F,
    metalness: 0.9,
    roughness: 0.2,
    wireframe: isWireframe,
    opacity: isXRay ? 0.6 : 1.0,
    transparent: isXRay
  });

  const structuralSteelMaterial = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.7,
    roughness: 0.4,
    wireframe: isWireframe
  });

  // Construct 3D Assembly depending on Model ID
  if (modelId === 'skid-package-3d' || modelId === 'pipe-stress-loop-3d') {
    // Structural Base Skid Frame
    const baseGeo = new THREE.BoxGeometry(8, 0.4, 4);
    const baseMesh = new THREE.Mesh(baseGeo, structuralSteelMaterial);
    baseMesh.position.y = -1.5;
    group.add(baseMesh);

    // Vertical Storage Vessel
    const vesselGeo = new THREE.CylinderGeometry(1.2, 1.2, 4.5, 24);
    const vesselMesh = new THREE.Mesh(vesselGeo, vesselMaterial);
    vesselMesh.position.set(-2 - explode * 1.2, 1 + explode * 0.5, 0);
    group.add(vesselMesh);

    // Vessel Cap Top & Bottom
    const capGeo = new THREE.SphereGeometry(1.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const capTop = new THREE.Mesh(capGeo, vesselMaterial);
    capTop.position.set(-2 - explode * 1.2, 3.25 + explode * 0.5, 0);
    group.add(capTop);

    // Main Headers (Horizontal Cylinders)
    const headerGeo = new THREE.CylinderGeometry(0.3, 0.3, 6, 16);
    const header1 = new THREE.Mesh(headerGeo, pipeMaterial);
    header1.rotation.z = Math.PI / 2;
    header1.position.set(1, 0.5 + explode * 0.8, 1 + explode * 0.5);
    group.add(header1);

    const header2 = new THREE.Mesh(headerGeo, pipeMaterial);
    header2.rotation.z = Math.PI / 2;
    header2.position.set(1, 2.0 + explode * 1.2, -1 - explode * 0.5);
    group.add(header2);

    // Vertical Branch Pipes & Valves
    for (let x = -1; x <= 3; x += 1.5) {
      const branchGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.5, 12);
      const branch = new THREE.Mesh(branchGeo, pipeMaterial);
      branch.position.set(x, 1.25 + explode, 0);
      group.add(branch);

      // Valve bodies (Spheres + Cylinders)
      const valveGeo = new THREE.SphereGeometry(0.35, 12, 12);
      const valve = new THREE.Mesh(valveGeo, orangeValvesMaterial);
      valve.position.set(x, 1.25 + explode, 0);
      group.add(valve);

      // Flanges
      const flangeGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.08, 16);
      const flange = new THREE.Mesh(flangeGeo, structuralSteelMaterial);
      flange.position.set(x, 0.6 + explode, 0);
      group.add(flange);
    }
  } else if (modelId === 'hydraulic-pump-skid-3d') {
    // Dual Centrifugal Pump Bodies
    for (let z of [-1.2, 1.2]) {
      const pumpGeo = new THREE.CylinderGeometry(0.8, 0.9, 1.2, 16);
      const pump = new THREE.Mesh(pumpGeo, orangeValvesMaterial);
      pump.rotation.x = Math.PI / 2;
      pump.position.set(-1, 0, z);
      group.add(pump);

      // Motor Unit
      const motorGeo = new THREE.CylinderGeometry(0.6, 0.6, 1.8, 16);
      const motor = new THREE.Mesh(motorGeo, vesselMaterial);
      motor.rotation.z = Math.PI / 2;
      motor.position.set(1.2 + explode * 0.5, 0, z);
      group.add(motor);

      // Suction Line
      const suctionGeo = new THREE.CylinderGeometry(0.25, 0.25, 3.5, 16);
      const suction = new THREE.Mesh(suctionGeo, pipeMaterial);
      suction.position.set(-1, 1.5 + explode, z);
      group.add(suction);
    }

    // Base Frame
    const baseGeo = new THREE.BoxGeometry(6, 0.3, 4.5);
    const base = new THREE.Mesh(baseGeo, structuralSteelMaterial);
    base.position.y = -1;
    group.add(base);
  } else {
    // Structural DfMA Frame & FEA Nozzle
    const frameGeo = new THREE.BoxGeometry(6, 4, 3);
    const frameWire = new THREE.Mesh(frameGeo, new THREE.MeshBasicMaterial({ color: 0xF97316, wireframe: true }));
    group.add(frameWire);

    const centerNozzleGeo = new THREE.CylinderGeometry(0.5, 1.2, 3, 24);
    const centerNozzle = new THREE.Mesh(centerNozzleGeo, pipeMaterial);
    group.add(centerNozzle);
  }
}
