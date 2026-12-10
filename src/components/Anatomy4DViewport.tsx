import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  MoveUpRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';

export interface Anatomy4DPartInfo {
  id: string;
  label: string;
}

interface Anatomy4DViewportProps {
  domain: 'brain' | 'vocal-tract';
  selectedId: string;
  parts: Anatomy4DPartInfo[];
  onSelectPart: (id: string) => void;
  activePathwayId?: string | null;
}

type CameraPreset = 'lateral' | 'anterior' | 'posterior' | 'superior' | 'inferior';

const _pointer = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _pt = new THREE.Vector3();

function createProceduralTissueTexture(
  baseHex: string,
  veinHex: string,
  mode: 'cortex' | 'bone' | 'muscle' | 'lung'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    if (mode === 'cortex') {
      ctx.strokeStyle = 'rgba(72, 24, 28, 0.35)';
      ctx.lineWidth = 4;
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        const y = (i / 20) * 256;
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(75, y + Math.sin(i * 1.4) * 22, 180, y - Math.cos(i * 1.2) * 22, 256, y);
        ctx.stroke();
      }
      ctx.strokeStyle = veinHex;
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 37) % 256, 0);
        ctx.quadraticCurveTo(((i * 53) % 256), 128, ((i * 71) % 256), 256);
        ctx.stroke();
      }
    } else if (mode === 'bone') {
      for (let i = 0; i < 420; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 112, 85, 0.14)' : 'rgba(255, 250, 240, 0.2)';
        ctx.fillRect((i * 61) % 256, (i * 97) % 256, 3, 2);
      }
    } else if (mode === 'muscle') {
      ctx.strokeStyle = 'rgba(255, 210, 210, 0.22)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 256; y += 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y + Math.sin(y * 0.1) * 3);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = 'rgba(90, 20, 30, 0.28)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 36; i++) {
        ctx.beginPath();
        ctx.arc((i * 43) % 256, (i * 79) % 256, 12 + (i % 10), 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export const Anatomy4DViewport: React.FC<Anatomy4DViewportProps> = ({
  domain,
  selectedId,
  parts,
  onSelectPart,
  activePathwayId,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [extracted, setExtracted] = useState(false);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [showBones, setShowBones] = useState(true);
  const [showArteries, setShowArteries] = useState(true);
  const [showVeins, setShowVeins] = useState(true);
  const [isPlaying4D, setIsPlaying4D] = useState(true);
  const [manualTime4D, setManualTime4D] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Refs synced into animation loop without rebuilding WebGL context
  const stateRef = useRef({
    selectedId,
    activePathwayId,
    extracted,
    explodeAmount,
    showBones,
    showArteries,
    showVeins,
    isPlaying4D,
    manualTime4D,
    cameraPreset,
  });
  stateRef.current = {
    selectedId,
    activePathwayId,
    extracted,
    explodeAmount,
    showBones,
    showArteries,
    showVeins,
    isPlaying4D,
    manualTime4D,
    cameraPreset,
  };

  const onSelectRef = useRef(onSelectPart);
  onSelectRef.current = onSelectPart;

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

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060d19);
    scene.fog = new THREE.FogExp2(0x060d19, 0.05);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(-3.2, 0.7, 2.3);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xfff1e6, 0x0b162a, 0.9);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff5ea, 2.0);
    key.position.set(-4, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x22d3ee, 1.1);
    rim.position.set(4, -2, -3);
    scene.add(rim);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.4;
    controls.maxDistance = 7.5;
    controls.addEventListener('start', () => {
      setCameraPreset(null);
    });

    const disposables: { dispose: () => void }[] = [];
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Realistic procedural textures & materials
    const cortexTex = createProceduralTissueTexture('#d9a79c', 'rgba(185, 28, 28, 0.55)', 'cortex');
    const boneTex = createProceduralTissueTexture('#e8dec6', '', 'bone');
    const muscleTex = createProceduralTissueTexture('#9f2f34', '', 'muscle');
    const lungTex = createProceduralTissueTexture('#b85d63', '', 'lung');
    [cortexTex, boneTex, muscleTex, lungTex].forEach((t) => {
      t.anisotropy = maxAniso;
      disposables.push(t);
    });

    const boneMat = new THREE.MeshPhysicalMaterial({
      color: 0xebe0c8,
      map: boneTex,
      roughness: 0.55,
      metalness: 0.04,
      clearcoat: 0.15,
      transparent: true,
      opacity: 0.92,
    });
    const cartilageMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      roughness: 0.3,
      metalness: 0.05,
      clearcoat: 0.7,
      transparent: true,
      opacity: 0.94,
    });
    const cortexMat = new THREE.MeshPhysicalMaterial({
      color: 0xdca599,
      map: cortexTex,
      roughness: 0.34,
      metalness: 0.02,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
      transparent: true,
      opacity: 0.95,
    });
    const muscleMat = new THREE.MeshPhysicalMaterial({
      color: 0xa6343a,
      map: muscleTex,
      roughness: 0.38,
      metalness: 0.03,
      clearcoat: 0.58,
      transparent: true,
      opacity: 0.96,
    });
    const lungMat = new THREE.MeshPhysicalMaterial({
      color: 0xb95f65,
      map: lungTex,
      roughness: 0.45,
      metalness: 0.02,
      clearcoat: 0.45,
      transparent: true,
      opacity: 0.94,
    });
    const arteryMat = new THREE.MeshPhysicalMaterial({
      color: 0xb91c1c,
      emissive: 0x450a0a,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.98,
    });
    const veinMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x172554,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      metalness: 0.08,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.96,
    });
    const tractMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      emissive: 0x0891b2,
      emissiveIntensity: 0.4,
      roughness: 0.25,
      clearcoat: 0.7,
      transparent: true,
      opacity: 0.95,
    });
    const vocalFoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.98,
    });
    disposables.push(
      boneMat,
      cartilageMat,
      cortexMat,
      muscleMat,
      lungMat,
      arteryMat,
      veinMat,
      tractMat,
      vocalFoldMat
    );

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const boneGroup = new THREE.Group();
    const arteryGroup = new THREE.Group();
    const veinGroup = new THREE.Group();
    rootGroup.add(boneGroup, arteryGroup, veinGroup);

    interface TrackedPart {
      id: string;
      group: THREE.Group;
      homePos: THREE.Vector3;
      explodeDir: THREE.Vector3;
      materials: THREE.MeshPhysicalMaterial[];
      pulseScale?: boolean;
    }

    const trackedParts: TrackedPart[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const arterialCurves: THREE.CatmullRomCurve3[] = [];
    const venousCurves: THREE.CatmullRomCurve3[] = [];

    const registerPart = (
      id: string,
      group: THREE.Group,
      home: [number, number, number],
      explodeDir: [number, number, number],
      pulseScale = false
    ) => {
      group.position.set(...home);
      const mats: THREE.MeshPhysicalMaterial[] = [];
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          m.layers.enable(1);
          m.userData.partId = id;
          clickableMeshes.push(m);
          if (m.material instanceof THREE.MeshPhysicalMaterial) {
            const cloned = m.material.clone();
            m.material = cloned;
            mats.push(cloned);
            disposables.push(cloned);
          }
        }
      });
      rootGroup.add(group);
      trackedParts.push({
        id,
        group,
        homePos: new THREE.Vector3(...home),
        explodeDir: new THREE.Vector3(...explodeDir),
        materials: mats,
        pulseScale,
      });
    };

    if (domain === 'brain') {
      // Cranial Vault Cutaway Bones (Right side cranial bone + skull base + zygomatic arch)
      const skullGeo = new THREE.SphereGeometry(1.12, 32, 24, 0, Math.PI * 1.15);
      skullGeo.scale(0.95, 0.92, 1.28);
      const skullMesh = new THREE.Mesh(skullGeo, boneMat);
      skullMesh.rotation.y = Math.PI * 0.42;
      skullMesh.position.set(0.18, 0.12, 0);
      boneGroup.add(skullMesh);

      const jawGeo = new THREE.TorusGeometry(0.42, 0.08, 12, 24, Math.PI);
      const jawMesh = new THREE.Mesh(jawGeo, boneMat);
      jawMesh.position.set(0, -0.78, 0.45);
      jawMesh.rotation.x = Math.PI * 0.58;
      boneGroup.add(jawMesh);
      disposables.push(skullGeo, jawGeo);

      // Right Hemisphere Base Context + Cerebellum + Brainstem
      const rightHemGeo = new THREE.SphereGeometry(0.96, 28, 22);
      rightHemGeo.scale(0.54, 0.74, 1.14);
      const rightHem = new THREE.Mesh(rightHemGeo, cortexMat.clone());
      (rightHem.material as THREE.MeshPhysicalMaterial).opacity = 0.42;
      rightHem.position.set(0.38, 0.16, 0);
      rootGroup.add(rightHem);

      const cerebGeo = new THREE.SphereGeometry(0.42, 24, 18);
      cerebGeo.scale(1.2, 0.65, 0.8);
      const cereb = new THREE.Mesh(cerebGeo, cortexMat);
      cereb.position.set(0, -0.58, -0.65);
      rootGroup.add(cereb);

      const stemGeo = new THREE.CylinderGeometry(0.15, 0.11, 0.78, 16);
      const stem = new THREE.Mesh(stemGeo, tractMat);
      stem.position.set(0, -0.75, -0.22);
      stem.rotation.x = 0.25;
      rootGroup.add(stem);
      disposables.push(rightHemGeo, cerebGeo, stemGeo, rightHem.material as THREE.Material);

      // 7 Extractable Cortical & White-Matter Brain Elements
      const makeLobe = (
        id: string,
        radius: [number, number, number],
        home: [number, number, number],
        expDir: [number, number, number]
      ) => {
        const g = new THREE.Group();
        const geo = new THREE.SphereGeometry(1, 28, 22);
        geo.scale(...radius);
        const mesh = new THREE.Mesh(geo, cortexMat);
        g.add(mesh);
        // Fine pial blood vessels wrapped on surface
        const vCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-radius[0] * 0.6, -radius[1] * 0.3, radius[2] * 0.4),
          new THREE.Vector3(-radius[0] * 0.85, 0, 0),
          new THREE.Vector3(-radius[0] * 0.5, radius[1] * 0.4, -radius[2] * 0.4),
        ]);
        const vGeo = new THREE.TubeGeometry(vCurve, 16, 0.016, 8, false);
        g.add(new THREE.Mesh(vGeo, arteryMat));
        disposables.push(geo, vGeo);
        registerPart(id, g, home, expDir);
      };

      makeLobe('prefrontal-cortex', [0.34, 0.42, 0.36], [-0.36, 0.24, 0.72], [-0.45, 0.15, 0.7]);
      makeLobe('broca', [0.24, 0.22, 0.26], [-0.56, 0.04, 0.42], [-0.75, 0.05, 0.4]);
      makeLobe('motor-cortex', [0.22, 0.44, 0.18], [-0.48, 0.46, 0.08], [-0.6, 0.65, 0.08]);
      makeLobe('auditory-cortex', [0.22, 0.18, 0.25], [-0.64, -0.1, -0.08], [-0.8, -0.15, -0.05]);
      makeLobe('wernicke', [0.25, 0.22, 0.28], [-0.58, 0.04, -0.45], [-0.75, 0.08, -0.4]);
      makeLobe('angular-gyrus', [0.26, 0.26, 0.26], [-0.48, 0.34, -0.58], [-0.55, 0.42, -0.65]);

      // Arcuate Fasciculus White-Matter Bundle (3 interwoven fiber tubes)
      const arcGroup = new THREE.Group();
      [-0.04, 0, 0.04].forEach((offset) => {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.1, -0.06 + offset, -0.42),
          new THREE.Vector3(-0.14, 0.3 + offset, -0.15),
          new THREE.Vector3(-0.12, 0.32 + offset, 0.16),
          new THREE.Vector3(-0.1, 0.08 + offset, 0.44),
        ]);
        const tg = new THREE.TubeGeometry(c, 32, 0.028, 10, false);
        arcGroup.add(new THREE.Mesh(tg, tractMat));
        disposables.push(tg);
      });
      registerPart('arcuate-fasciculus', arcGroup, [-0.44, 0.12, 0], [-0.65, 0.25, 0]);

      // Cerebral Arterial Tree (Carotid -> Middle Cerebral Artery)
      const mca = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.25, -1.05, 0.15),
        new THREE.Vector3(-0.42, -0.35, 0.12),
        new THREE.Vector3(-0.72, -0.04, 0.15),
        new THREE.Vector3(-0.68, 0.32, 0.42),
        new THREE.Vector3(-0.56, 0.56, 0.12),
      ]);
      const mca2 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.72, -0.04, 0.15),
        new THREE.Vector3(-0.72, 0.14, -0.25),
        new THREE.Vector3(-0.62, 0.36, -0.58),
      ]);
      arterialCurves.push(mca, mca2);
      [mca, mca2].forEach((c) => {
        const g = new THREE.TubeGeometry(c, 36, 0.024, 10, false);
        arteryGroup.add(new THREE.Mesh(g, arteryMat));
        disposables.push(g);
      });

      // Venous Sinus & Jugular Return
      const vein1 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.1, 0.88, 0.45),
        new THREE.Vector3(-0.15, 0.92, -0.1),
        new THREE.Vector3(-0.35, 0.45, -0.78),
        new THREE.Vector3(-0.32, -0.35, -0.28),
        new THREE.Vector3(-0.28, -1.05, -0.08),
      ]);
      venousCurves.push(vein1);
      const vg = new THREE.TubeGeometry(vein1, 36, 0.028, 10, false);
      veinGroup.add(new THREE.Mesh(vg, veinMat));
      disposables.push(vg);
    } else {
      // VOCAL TRACT 4D REALISTIC ANATOMY (Bones, Vessels, Larynx, Tongue, Trachea, Lungs, Diaphragm)
      // Cervical Spine Vertebrae C1-C7 + Jawbone
      for (let i = 0; i < 7; i++) {
        const vGeo = new THREE.CylinderGeometry(0.14, 0.15, 0.11, 14);
        const vMesh = new THREE.Mesh(vGeo, boneMat);
        vMesh.position.set(0.32, 0.68 - i * 0.16, -0.28);
        boneGroup.add(vMesh);
        disposables.push(vGeo);
      }
      const mandibleGeo = new THREE.TorusGeometry(0.34, 0.065, 12, 24, Math.PI);
      const mandible = new THREE.Mesh(mandibleGeo, boneMat);
      mandible.position.set(0, 0.56, 0.25);
      mandible.rotation.x = Math.PI / 2;
      boneGroup.add(mandible);
      disposables.push(mandibleGeo);

      // Lungs & Bronchi
      const lungsGroup = new THREE.Group();
      [-0.36, 0.36].forEach((xSide) => {
        const lgGeo = new THREE.SphereGeometry(0.38, 24, 20);
        lgGeo.scale(0.85, 1.35, 0.82);
        const lgMesh = new THREE.Mesh(lgGeo, lungMat);
        lgMesh.position.set(xSide, 0, 0);
        lungsGroup.add(lgMesh);
        disposables.push(lgGeo);
      });
      registerPart('pulmoes', lungsGroup, [0, -0.72, 0], [0, -0.45, 0.75], true);

      // Diaphragm
      const diaGroup = new THREE.Group();
      const diaGeo = new THREE.SphereGeometry(0.68, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.42);
      diaGeo.scale(1.05, 0.45, 0.8);
      const diaMesh = new THREE.Mesh(diaGeo, muscleMat);
      diaGroup.add(diaMesh);
      disposables.push(diaGeo);
      registerPart('diafragma', diaGroup, [0, -1.24, 0], [0, -0.7, 0.6]);

      // Trachea with cartilaginous C-rings
      const tracGroup = new THREE.Group();
      const tTubeGeo = new THREE.CylinderGeometry(0.12, 0.13, 0.65, 18);
      tracGroup.add(new THREE.Mesh(tTubeGeo, muscleMat));
      for (let r = 0; r < 7; r++) {
        const rGeo = new THREE.TorusGeometry(0.135, 0.018, 8, 20);
        const rMesh = new THREE.Mesh(rGeo, cartilageMat);
        rMesh.rotation.x = Math.PI / 2;
        rMesh.position.y = -0.25 + r * 0.085;
        tracGroup.add(rMesh);
        disposables.push(rGeo);
      }
      disposables.push(tTubeGeo);
      registerPart('traqueia', tracGroup, [0, -0.08, 0.08], [0, 0, 0.8]);

      // Larynx + Thyroid Cartilage + Vocal Folds
      const larynxGroup = new THREE.Group();
      const thyrGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.24, 18, 1, true, -Math.PI * 0.7, Math.PI * 1.4);
      const thyrMesh = new THREE.Mesh(thyrGeo, cartilageMat);
      larynxGroup.add(thyrMesh);
      const vfGeo = new THREE.CapsuleGeometry(0.025, 0.15, 8, 12);
      vfGeo.rotateX(Math.PI / 2);
      const vfL = new THREE.Mesh(vfGeo, vocalFoldMat);
      vfL.position.set(-0.04, 0.02, 0);
      const vfR = new THREE.Mesh(vfGeo, vocalFoldMat);
      vfR.position.set(0.04, 0.02, 0);
      larynxGroup.add(vfL, vfR);
      disposables.push(thyrGeo, vfGeo);
      registerPart('laringe', larynxGroup, [0, 0.34, 0.12], [-0.15, 0.15, 0.9], true);

      // Tongue (Striated Muscle Mass)
      const tongueGroup = new THREE.Group();
      const tonGeo = new THREE.CapsuleGeometry(0.15, 0.28, 12, 18);
      tonGeo.rotateX(Math.PI / 2.2);
      tonGeo.scale(1.15, 0.72, 1.0);
      tongueGroup.add(new THREE.Mesh(tonGeo, muscleMat));
      disposables.push(tonGeo);
      registerPart('lingua', tongueGroup, [0, 0.72, 0.32], [0, 0.2, 0.95]);

      // Soft & Hard Palate + Nasal Cavity
      const palateGroup = new THREE.Group();
      const palGeo = new THREE.BoxGeometry(0.32, 0.05, 0.36);
      palateGroup.add(new THREE.Mesh(palGeo, boneMat));
      const uvGeo = new THREE.SphereGeometry(0.045, 12, 12);
      const uvMesh = new THREE.Mesh(uvGeo, muscleMat);
      uvMesh.position.set(0, -0.05, -0.18);
      palateGroup.add(uvMesh);
      disposables.push(palGeo, uvGeo);
      registerPart('palato-mole', palateGroup, [0, 0.92, 0.25], [0, 0.45, 0.85]);

      // Lips
      const lipsGroup = new THREE.Group();
      const lipGeo = new THREE.TorusGeometry(0.14, 0.045, 12, 24);
      const lipMesh = new THREE.Mesh(lipGeo, muscleMat);
      lipMesh.scale.set(1.2, 0.65, 1);
      lipsGroup.add(lipMesh);
      disposables.push(lipGeo);
      registerPart('labios', lipsGroup, [0, 0.74, 0.64], [0, 0.15, 1.0]);

      // Carotid Arteries & Jugular Veins flanking the neck/larynx
      [-0.24, 0.24].forEach((xSide) => {
        const artC = new THREE.CatmullRomCurve3([
          new THREE.Vector3(xSide * 0.9, -0.7, 0.05),
          new THREE.Vector3(xSide, 0.05, 0.02),
          new THREE.Vector3(xSide * 1.05, 0.75, 0.05),
        ]);
        const veinC = new THREE.CatmullRomCurve3([
          new THREE.Vector3(xSide * 1.15, 0.75, -0.06),
          new THREE.Vector3(xSide * 1.2, 0.05, -0.08),
          new THREE.Vector3(xSide * 1.05, -0.7, -0.06),
        ]);
        arterialCurves.push(artC);
        venousCurves.push(veinC);
        const ag = new THREE.TubeGeometry(artC, 24, 0.026, 8, false);
        const vg = new THREE.TubeGeometry(veinC, 24, 0.032, 8, false);
        arteryGroup.add(new THREE.Mesh(ag, arteryMat));
        veinGroup.add(new THREE.Mesh(vg, veinMat));
        disposables.push(ag, vg);
      });
    }

    // 4D Blood Corpuscles (Erythrocytes & Venous Flow InstancedMesh)
    const rbcGeo = new THREE.SphereGeometry(0.022, 10, 10);
    rbcGeo.scale(1, 0.5, 1);
    const rbcMat = new THREE.MeshStandardMaterial({
      color: 0xff2a2a,
      emissive: 0x991b1b,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    const rbcCount = Math.max(1, arterialCurves.length * 14);
    const rbcInstanced = new THREE.InstancedMesh(rbcGeo, rbcMat, rbcCount);
    rbcInstanced.frustumCulled = false;
    arteryGroup.add(rbcInstanced);

    const venousMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });
    const vbcCount = Math.max(1, venousCurves.length * 12);
    const vbcInstanced = new THREE.InstancedMesh(rbcGeo, venousMat, vbcCount);
    vbcInstanced.frustumCulled = false;
    veinGroup.add(vbcInstanced);
    disposables.push(rbcGeo, rbcMat, venousMat);

    // Subtle ground contact ring
    const floorGeo = new THREE.RingGeometry(0.95, 1.5, 48);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshBasicMaterial({
      color: 0x0e7490,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1.48;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    if (!isSoftwareGl) renderer.compile(scene, camera);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    const onPointerDown = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const pid = hits[0].object.userData.partId;
        if (typeof pid === 'string') {
          onSelectRef.current(pid);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Map secondary vocal organ IDs to closest physical 3D mesh group
    const resolvePhysicalId = (id: string): string => {
      if (trackedParts.some((p) => p.id === id)) return id;
      if (['bronquios'].includes(id)) return 'pulmoes';
      if (['pregas-vocais', 'glote'].includes(id)) return 'laringe';
      if (['faringe', 'palato-duro', 'cavidade-nasal', 'uvula'].includes(id)) return 'palato-mole';
      if (['cavidade-oral', 'dentes', 'alveolos'].includes(id)) return 'lingua';
      return trackedParts[0]?.id ?? id;
    };

    let frameId = 0;
    let disposed = false;
    let time4D = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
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
      const st = stateRef.current;

      if (st.isPlaying4D) {
        time4D = (time4D + delta) % 2.0;
      } else {
        time4D = st.manualTime4D * 2.0;
      }

      const cardiacPhase = time4D * Math.PI * 2; // ~60-72 BPM pulse
      const activeId = resolvePhysicalId(st.selectedId);

      // Layer visibility
      boneGroup.visible = st.showBones && !st.extracted;
      arteryGroup.visible = st.showArteries && !st.extracted;
      veinGroup.visible = st.showVeins && !st.extracted;

      // Update tracked parts (extraction + explosion + 4D physiological pulse + highlight)
      trackedParts.forEach((tp) => {
        const isTarget = tp.id === activeId;
        const isExtracting = st.extracted;

        if (isExtracting) {
          if (isTarget) {
            _targetLookAt.set(0, 0.1, 0);
            tp.group.position.x = THREE.MathUtils.damp(tp.group.position.x, 0, 7, delta);
            tp.group.position.y = THREE.MathUtils.damp(tp.group.position.y, 0.1, 7, delta);
            tp.group.position.z = THREE.MathUtils.damp(tp.group.position.z, 0.45, 7, delta);
            const targetScale = 1.65;
            const ns = THREE.MathUtils.damp(tp.group.scale.x, targetScale, 7, delta);
            tp.group.scale.setScalar(ns);
          } else {
            tp.group.position.x = THREE.MathUtils.damp(
              tp.group.position.x,
              tp.homePos.x + tp.explodeDir.x * 1.4,
              6,
              delta
            );
            tp.group.position.y = THREE.MathUtils.damp(
              tp.group.position.y,
              tp.homePos.y + tp.explodeDir.y * 1.4,
              6,
              delta
            );
            tp.group.position.z = THREE.MathUtils.damp(
              tp.group.position.z,
              tp.homePos.z - 1.2,
              6,
              delta
            );
            const ns = THREE.MathUtils.damp(tp.group.scale.x, 0.72, 6, delta);
            tp.group.scale.setScalar(ns);
          }
        } else {
          const exp = st.explodeAmount / 100;
          const breathPulse = tp.pulseScale ? 1 + Math.sin(cardiacPhase * 0.5) * 0.055 : 1;
          tp.group.position.x = THREE.MathUtils.damp(
            tp.group.position.x,
            tp.homePos.x + tp.explodeDir.x * exp * 0.9,
            7,
            delta
          );
          tp.group.position.y = THREE.MathUtils.damp(
            tp.group.position.y,
            tp.homePos.y + tp.explodeDir.y * exp * 0.9,
            7,
            delta
          );
          tp.group.position.z = THREE.MathUtils.damp(
            tp.group.position.z,
            tp.homePos.z + tp.explodeDir.z * exp * 0.9,
            7,
            delta
          );
          const targetS = (isTarget ? 1.12 : 1.0) * breathPulse;
          const ns = THREE.MathUtils.damp(tp.group.scale.x, targetS, 7, delta);
          tp.group.scale.setScalar(ns);
        }

        tp.materials.forEach((mat) => {
          const targetOp = isExtracting && !isTarget ? 0.14 : 0.96;
          mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOp, 7, delta);
          mat.emissive.setHex(isTarget ? 0x0891b2 : 0x000000);
          mat.emissiveIntensity = isTarget ? 0.35 + Math.sin(cardiacPhase) * 0.12 : 0;
        });
      });

      // Animate arterial & venous 4D blood corpuscles
      let rIdx = 0;
      arterialCurves.forEach((curve, cIdx) => {
        for (let i = 0; i < 14; i++) {
          const u = ((time4D * 0.55) + i / 14 + cIdx * 0.13) % 1;
          curve.getPointAt(u, _pt);
          _dummy.position.copy(_pt);
          const pulse = 1 + Math.max(0, Math.sin(cardiacPhase - u * 4)) * 0.35;
          _dummy.scale.setScalar(pulse);
          _dummy.updateMatrix();
          if (rIdx < rbcCount) rbcInstanced.setMatrixAt(rIdx++, _dummy.matrix);
        }
      });
      rbcInstanced.instanceMatrix.needsUpdate = true;

      let vIdx = 0;
      venousCurves.forEach((curve) => {
        for (let i = 0; i < 12; i++) {
          const u = ((time4D * 0.42) + i / 12) % 1;
          curve.getPointAt(u, _pt);
          _dummy.position.copy(_pt);
          _dummy.scale.setScalar(1);
          _dummy.updateMatrix();
          if (vIdx < vbcCount) vbcInstanced.setMatrixAt(vIdx++, _dummy.matrix);
        }
      });
      vbcInstanced.instanceMatrix.needsUpdate = true;

      // Smooth Camera Preset glide
      if (st.cameraPreset) {
        const dist = st.extracted ? 2.15 : 3.35;
        if (st.cameraPreset === 'anterior') _targetCamPos.set(0, 0.15, dist);
        else if (st.cameraPreset === 'posterior') _targetCamPos.set(0, 0.15, -dist);
        else if (st.cameraPreset === 'lateral') _targetCamPos.set(-dist, 0.35, 1.3);
        else if (st.cameraPreset === 'superior') _targetCamPos.set(0, dist + 0.3, 0.25);
        else if (st.cameraPreset === 'inferior') _targetCamPos.set(0, -dist, 0.45);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 6, delta);
      }

      controls.target.y = THREE.MathUtils.damp(controls.target.y, st.extracted ? 0.1 : 0, 6, delta);
      controls.update();

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 500;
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
  }, [domain]);

  const currentLabel = parts.find((p) => p.id === selectedId)?.label || 'Estrutura';

  if (webglUnavailable) {
    return (
      <div className="w-full h-[520px] rounded-xl border border-slate-800 bg-[#060d19] text-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-2">
        <p className="text-sm font-semibold text-white">
          Visualizador WebGL 4D indisponível neste navegador
        </p>
        <p className="text-xs text-slate-400 max-w-md">
          Alterne para o separador «Atlas Vascular &amp; Ósseo 2D» / «Atlas Sagital Realista» acima
          para continuar a explorar todas as estruturas anatómicas.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[520px] rounded-xl overflow-hidden border border-slate-800 bg-[#060d19]">
      {/* Isolated WebGL Mount Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Spec Label (no side clutter) */}
      <div className="pointer-events-none absolute top-3 left-3 bg-slate-950/90 border border-slate-800 rounded-lg px-3 py-2 text-xs">
        <div className="font-mono text-cyan-300">
          Inspecção Anatómica 4D · {extracted ? 'Elemento Extraído (360°)' : 'Dissecção In-Situ'}
        </div>
        <div className="text-white font-semibold mt-0.5">{currentLabel}</div>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-slate-900 border border-b-0 border-slate-700 text-[11px] font-mono text-slate-300 hover:text-white"
        >
          {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          {dockCollapsed ? 'Mostrar Controlos 4D' : 'Ocultar Controlos'}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-slate-950/95 border border-slate-800 rounded-xl p-3 space-y-2.5 text-slate-100">
            {/* Row 1: Extract Element + Camera Faces + Layer Toggles */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setExtracted((e) => !e);
                    setCameraPreset('anterior');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    extracted
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                  }`}
                >
                  <MoveUpRight className="w-3.5 h-3.5" />
                  {extracted ? 'Devolver ao Lugar' : 'Tirar Elemento do Lugar (4D)'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setExtracted(false);
                    setExplodeAmount(0);
                    setCameraPreset('lateral');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  Repor
                </button>
              </div>

              {/* 360 Face Presets */}
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    ['anterior', 'Frente'],
                    ['posterior', 'Trás'],
                    ['lateral', 'Lateral'],
                    ['superior', 'Topo'],
                    ['inferior', 'Base'],
                  ] as [CameraPreset, string][]
                ).map(([preset, lbl]) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCameraPreset(preset)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      cameraPreset === preset
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: 4D Time Slider + Explode + Anatomical Tissue Layers (Bones, Blood/Arteries, Veins) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-800/80 text-xs">
              {/* 4D Time Playback */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying4D((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-[11px] whitespace-nowrap shrink-0"
                >
                  {isPlaying4D ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  4D {isPlaying4D ? 'Activo' : 'Pausa'}
                </button>
                <label className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                  <span>Ciclo</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={manualTime4D}
                    onChange={(e) => {
                      setIsPlaying4D(false);
                      setManualTime4D(Number(e.target.value));
                    }}
                    className="w-20 accent-cyan-400"
                  />
                </label>
              </div>

              {/* Explode Layers */}
              <label className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                <span>Separar Camadas: {explodeAmount}%</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodeAmount}
                  onChange={(e) => {
                    setExtracted(false);
                    setExplodeAmount(Number(e.target.value));
                  }}
                  className="w-20 accent-cyan-400"
                />
              </label>

              {/* Layer Toggles: Bones, Blood/Arteries, Veins */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowBones((b) => !b)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] border whitespace-nowrap shrink-0 ${
                    showBones
                      ? 'bg-amber-950/60 border-amber-700/60 text-amber-200'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Ossos
                </button>
                <button
                  type="button"
                  onClick={() => setShowArteries((a) => !a)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] border whitespace-nowrap shrink-0 ${
                    showArteries
                      ? 'bg-rose-950/60 border-rose-700/60 text-rose-200'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Artérias &amp; Sangue
                </button>
                <button
                  type="button"
                  onClick={() => setShowVeins((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] border whitespace-nowrap shrink-0 ${
                    showVeins
                      ? 'bg-blue-950/60 border-blue-700/60 text-blue-200'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Veias
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
