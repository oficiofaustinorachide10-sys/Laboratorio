import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BRAIN_REGIONS } from '../data/brainData';

interface Brain3DViewportProps {
  selectedRegionId: string;
  activePathwayRegionId?: string | null;
  onSelectRegion: (id: string) => void;
}

// Pre-allocated scratch helpers outside render loop
const _pointer = new THREE.Vector2();
const _targetColor = new THREE.Color();

export const Brain3DViewport: React.FC<Brain3DViewportProps> = ({
  selectedRegionId,
  activePathwayRegionId,
  onSelectRegion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedRegionId);
  const activeStepRef = useRef(activePathwayRegionId);
  const onSelectRef = useRef(onSelectRegion);

  selectedRef.current = selectedRegionId;
  activeStepRef.current = activePathwayRegionId;
  onSelectRef.current = onSelectRegion;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x071224);
    scene.fog = new THREE.FogExp2(0x071224, 0.065);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(-2.9, 0.9, 2.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xbbe6ff, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.8);
    keyLight.position.set(-4, 5, 4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.1);
    rimLight.position.set(3, -1, -3);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.2;
    controls.maxDistance = 6.5;
    controls.target.set(0, 0.1, 0);

    // Composite Procedural 3D Brain Group (6+ distinct anatomical parts)
    const brainGroup = new THREE.Group();
    scene.add(brainGroup);

    const disposables: { dispose: () => void }[] = [];

    // Procedural cortical sulcus bump/albedo canvas texture
    const cortexCanvas = document.createElement('canvas');
    cortexCanvas.width = 256;
    cortexCanvas.height = 256;
    const cctx = cortexCanvas.getContext('2d');
    if (cctx) {
      cctx.fillStyle = '#cbd5e1';
      cctx.fillRect(0, 0, 256, 256);
      cctx.strokeStyle = '#64748b';
      cctx.lineWidth = 4;
      for (let i = 0; i < 26; i++) {
        cctx.beginPath();
        const y = (i / 26) * 256;
        cctx.moveTo(0, y);
        cctx.bezierCurveTo(85, y + Math.sin(i) * 20, 170, y - Math.cos(i) * 20, 256, y);
        cctx.stroke();
      }
    }
    const cortexTex = new THREE.CanvasTexture(cortexCanvas);
    cortexTex.colorSpace = THREE.SRGBColorSpace;
    cortexTex.wrapS = THREE.RepeatWrapping;
    cortexTex.wrapT = THREE.RepeatWrapping;
    cortexTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    disposables.push(cortexTex);

    const hemisphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      map: cortexTex,
      roughness: 0.45,
      metalness: 0.05,
      clearcoat: 0.3,
      transparent: true,
      opacity: 0.86,
    });
    const rightHemMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.65,
      metalness: 0.05,
      transparent: true,
      opacity: 0.32,
    });
    const cerebellumMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.55,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    });
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.4,
      metalness: 0.1,
    });
    disposables.push(hemisphereMat, rightHemMat, cerebellumMat, stemMat);

    // 1. Left Hemisphere Cortical Core (sculpted ellipsoid)
    const leftHemGeo = new THREE.SphereGeometry(1, 36, 28);
    leftHemGeo.scale(0.62, 0.78, 1.18);
    const leftHemMesh = new THREE.Mesh(leftHemGeo, hemisphereMat);
    leftHemMesh.position.set(-0.36, 0.18, 0.02);
    brainGroup.add(leftHemMesh);
    disposables.push(leftHemGeo);

    // 2. Left Temporal Lobe protrusion
    const tempGeo = new THREE.CapsuleGeometry(0.28, 0.72, 12, 20);
    tempGeo.rotateX(Math.PI / 2.25);
    const tempMesh = new THREE.Mesh(tempGeo, hemisphereMat);
    tempMesh.position.set(-0.62, -0.18, -0.05);
    brainGroup.add(tempMesh);
    disposables.push(tempGeo);

    // 3. Right Hemisphere (translucent context shell)
    const rightHemGeo = new THREE.SphereGeometry(1, 28, 22);
    rightHemGeo.scale(0.6, 0.76, 1.16);
    const rightHemMesh = new THREE.Mesh(rightHemGeo, rightHemMat);
    rightHemMesh.position.set(0.36, 0.18, 0.02);
    brainGroup.add(rightHemMesh);
    disposables.push(rightHemGeo);

    // 4. Cerebellum
    const cerebGeo = new THREE.SphereGeometry(0.42, 24, 18);
    cerebGeo.scale(1.25, 0.68, 0.85);
    const cerebMesh = new THREE.Mesh(cerebGeo, cerebellumMat);
    cerebMesh.position.set(0, -0.58, -0.68);
    brainGroup.add(cerebMesh);
    disposables.push(cerebGeo);

    // 5. Brainstem
    const stemGeo = new THREE.CylinderGeometry(0.16, 0.12, 0.82, 18);
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.set(0, -0.78, -0.22);
    stemMesh.rotation.x = 0.28;
    brainGroup.add(stemMesh);
    disposables.push(stemGeo);

    // 6. Arcuate Fasciculus & Dual-Stream White Matter Tracts (TubeGeometry)
    const arcuateCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.76, 0.04, -0.45),
      new THREE.Vector3(-0.72, 0.36, -0.22),
      new THREE.Vector3(-0.74, 0.42, 0.15),
      new THREE.Vector3(-0.78, 0.24, 0.56),
    ]);
    const arcuateGeo = new THREE.TubeGeometry(arcuateCurve, 36, 0.045, 12, false);
    const tractMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.4,
    });
    const arcuateMesh = new THREE.Mesh(arcuateGeo, tractMat);
    brainGroup.add(arcuateMesh);
    disposables.push(arcuateGeo, tractMat);

    // Ventral tract connecting Wernicke -> anterior temporal -> Broca/prefrontal
    const ventralCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, -0.02, -0.42),
      new THREE.Vector3(-0.76, -0.18, 0.05),
      new THREE.Vector3(-0.74, 0.08, 0.52),
    ]);
    const ventralGeo = new THREE.TubeGeometry(ventralCurve, 28, 0.028, 10, false);
    const ventralMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.3,
    });
    const ventralMesh = new THREE.Mesh(ventralGeo, ventralMat);
    brainGroup.add(ventralMesh);
    disposables.push(ventralGeo, ventralMat);

    // 7. Interactive Cortical Region Nodes (Layer 1 for Raycasting)
    const nodeMeshes: { id: string; mesh: THREE.Mesh; ring: THREE.Mesh; baseColor: number }[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const ringGeo = new THREE.RingGeometry(0.135, 0.165, 24);
    disposables.push(nodeGeo, ringGeo);

    BRAIN_REGIONS.forEach((region) => {
      const baseColor = parseInt(region.colorHex.replace('#', ''), 16);
      const mat = new THREE.MeshStandardMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.3,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(...region.coordinates3D);
      mesh.layers.enable(1);
      mesh.userData.regionId = region.id;
      brainGroup.add(mesh);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(mesh.position);
      ring.lookAt(camera.position);
      brainGroup.add(ring);

      disposables.push(mat, ringMat);
      nodeMeshes.push({ id: region.id, mesh, ring, baseColor });
      clickableMeshes.push(mesh);
    });

    // Subtle grounding radial shadow disc
    const shadowGeo = new THREE.CircleGeometry(1.4, 32);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = -1.22;
    scene.add(shadowPlane);
    disposables.push(shadowGeo, shadowMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    const onPointerDown = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const regionId = hits[0].object.userData.regionId;
        if (typeof regionId === 'string') {
          onSelectRef.current(regionId);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Animation loop paced for both GPU and Software WebGL
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      controls.update();

      const sel = selectedRef.current;
      const act = activeStepRef.current;

      nodeMeshes.forEach(({ id, mesh, ring, baseColor }) => {
        const isSelected = id === sel;
        const isActiveStep = id === act;
        const targetScale = isActiveStep
          ? 1.45 + Math.sin(elapsed * 6) * 0.12
          : isSelected
          ? 1.32
          : 1.0;

        const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, delta);
        mesh.scale.setScalar(nextScale);

        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isActiveStep ? 1.4 : isSelected ? 0.95 : 0.35;
        _targetColor.setHex(isActiveStep ? 0x22d3ee : baseColor);
        mat.color.lerp(_targetColor, 0.25);

        const ringMat = ring.material as THREE.MeshBasicMaterial;
        ringMat.opacity = isSelected || isActiveStep ? 0.85 : 0.0;
        ring.lookAt(camera.position);
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] rounded-xl overflow-hidden border border-slate-800 bg-[#071224]">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-300 bg-slate-950/85 border border-slate-800 rounded-lg px-3 py-2">
        <span>Arraste para rodar · Scroll para aproximar · Clique nos nós corticais</span>
        <span className="text-cyan-300">Hemisfério Esquerdo + Fascículo Arqueado</span>
      </div>
    </div>
  );
};
