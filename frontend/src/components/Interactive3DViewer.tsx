import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Sparkles, Eye, Compass, Shield } from 'lucide-react';
import { ArtifactType, buildArtifactModel } from '../lib/artifactModels';

interface Interactive3DViewerProps {
  artifactType: ArtifactType;
  artifactName: string;
  onOpenARScan: () => void;
}

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  artifactType,
  artifactName,
  onOpenARScan
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isWireframe, setIsWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const materialsRef = useRef<THREE.Material[]>([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 340;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xd4af37, 2.0); // Warm gold sunlight
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.8); // Subtle blue fill
    dirLight2.position.set(-5, -2, -5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffedd5, 1.6, 20);
    pointLight.position.set(0, 3, 2);
    scene.add(pointLight);

    // Model Group (procedural geometry shared with the AR/WebXR experience)
    const { group: modelGroup, materials } = buildArtifactModel(artifactType, {
      wireframe: isWireframe
    });
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;
    materialsRef.current = materials;


    // -------------------------------------------------------------------------
    // MATHEMATICALLY 100% PERFECT 3D CENTERING & AUTO-FIT FRAMING
    // -------------------------------------------------------------------------
    const box = new THREE.Box3().setFromObject(modelGroup);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const size = new THREE.Vector3();
    box.getSize(size);

    // Shift model so its exact midpoint is pinned at (0, 0, 0)
    modelGroup.position.set(-center.x, -center.y, -center.z);

    // Wrap in a dedicated pivotGroup for perfectly balanced on-axis rotation
    const pivotGroup = new THREE.Group();
    scene.remove(modelGroup);
    pivotGroup.add(modelGroup);
    scene.add(pivotGroup);
    modelGroupRef.current = pivotGroup;

    // Calculate optical camera distance to fit any model (keris, kendil, phinisi, etc.)
    const maxDim = Math.max(size.x, size.y, size.z, 2.0);
    const fovRad = camera.fov * (Math.PI / 180);
    let cameraZ = Math.abs(maxDim / 2 / Math.tan(fovRad / 2)) * 1.35;
    cameraZ = Math.max(cameraZ, 4.2);
    camera.position.set(0, 0, cameraZ);
    camera.lookAt(0, 0, 0);

    // Floating Golden Particle Halo (Centered at origin)
    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let p = 0; p < particleCount * 3; p += 3) {
      particlePositions[p] = (Math.random() - 0.5) * 6;
      particlePositions[p + 1] = (Math.random() - 0.5) * 6;
      particlePositions[p + 2] = (Math.random() - 0.5) * 6;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.06,
      transparent: true,
      opacity: 0.75
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // Mouse Interaction
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const activePivot = modelGroupRef.current;
      if (!isDragging || !activePivot) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;
      activePivot.rotation.y += deltaX * 0.01;
      activePivot.rotation.x += deltaY * 0.01;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(2.5, Math.min(12, camera.position.z + e.deltaY * 0.005));
      camera.lookAt(0, 0, 0);
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    // Touch Interaction
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      const activePivot = modelGroupRef.current;
      if (!isDragging || !activePivot || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMousePos.x;
      const deltaY = e.touches[0].clientY - prevMousePos.y;
      activePivot.rotation.y += deltaX * 0.01;
      activePivot.rotation.x += deltaY * 0.01;
      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTouchEnd = () => {
      isDragging = false;
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    // Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      const activePivot = modelGroupRef.current;
      if (autoRotate && activePivot) {
        activePivot.rotation.y += 0.007;
      }

      if (particles) {
        particles.rotation.y = elapsedTime * 0.04;
        particles.position.y = Math.sin(elapsedTime * 0.5) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.lookAt(0, 0, 0);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);
    const initialResizeTimer = setTimeout(handleResize, 60);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(initialResizeTimer);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [artifactType]);

  useEffect(() => {
    materialsRef.current.forEach((m) => {
      // @ts-ignore
      m.wireframe = isWireframe;
    });
  }, [isWireframe]);

  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-0 flex-1 overflow-hidden flex flex-col justify-between select-none bg-gradient-to-b from-[#0F1E33] via-[#0A1322] to-[#050A12]">
      {/* Top Header Badge */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 pointer-events-auto shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="text-xs font-bold text-white tracking-wide">Studio 3D Interaktif</span>
          <span className="text-[10px] text-amber-300 font-mono font-semibold uppercase">{artifactType.replace('_', ' ')}</span>
        </div>

        <button
          onClick={onOpenARScan}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs transition-all shadow-md pointer-events-auto active:scale-95 cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-stone-950" />
          <span>Lihat AR (HP)</span>
        </button>
      </div>

      {/* 3D Canvas Mount Point - Full Edge to Edge */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none"
        title="Sentuh atau geser mouse untuk memutar 360 derajat"
      />

      {/* Bottom Controls - Equal Heights & Cohesive Proportions */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between flex-wrap gap-2 pointer-events-none">
        <div className="flex items-center space-x-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-2xl border border-white/15 pointer-events-auto shadow-xl">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`h-8 px-3 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer select-none active:scale-95 ${
              autoRotate ? 'bg-amber-400 text-stone-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5 shrink-0" />
            <span>Putar Otomatis</span>
          </button>

          <button
            onClick={() => setIsWireframe(!isWireframe)}
            className={`h-8 px-3 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer select-none active:scale-95 ${
              isWireframe ? 'bg-amber-500 text-stone-950 font-bold shadow-xs' : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>Mode Kawat</span>
          </button>
        </div>

        <div className="h-10 px-3.5 rounded-2xl border border-white/15 text-slate-300 bg-slate-900/90 backdrop-blur-md hidden sm:flex items-center gap-1.5 text-xs shadow-xl font-sans pointer-events-auto">
          <span>Geser untuk putar 360° • Scroll untuk zoom</span>
        </div>
      </div>
    </div>
  );
};
