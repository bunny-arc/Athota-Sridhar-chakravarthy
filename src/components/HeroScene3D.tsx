import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Box, Eye, Layers, RotateCcw } from 'lucide-react';
import { HERO_TECH_PILLS } from '../data/portfolioData';

export type SceneViewMode = 'orbital' | 'exploded' | 'blueprint';

interface HeroScene3DProps {
  activeHighlightTech?: string;
  onSelectOrbitBadge?: (tech: string) => void;
}

const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

// Perimeter orbital anchor positions around the 3D icosahedron (never occluding center core)
const ORBIT_BADGE_POSITIONS: { top: string; left: string; accent: 'cyan' | 'indigo' }[] = [
  { top: '16%', left: '12%', accent: 'cyan' },
  { top: '15%', left: '84%', accent: 'indigo' },
  { top: '48%', left: '9%', accent: 'indigo' },
  { top: '47%', left: '89%', accent: 'cyan' },
  { top: '76%', left: '15%', accent: 'cyan' },
  { top: '75%', left: '84%', accent: 'indigo' },
];

function createDialFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    ctx.clearRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, size * 0.48);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    grad.addColorStop(0.45, 'rgba(129, 140, 248, 0.09)');
    grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const radii = [92, 146, 198, 236];
    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx % 2 === 0
          ? 'rgba(56, 189, 248, 0.26)'
          : 'rgba(129, 140, 248, 0.16)';
      ctx.lineWidth = idx === 2 ? 1.5 : 1;
      ctx.stroke();
    });

    for (let i = 0; i < 48; i++) {
      const angle = (i / 48) * Math.PI * 2;
      const inner = i % 4 === 0 ? 186 : 193;
      const outer = 204;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.strokeStyle =
        i % 4 === 0 ? 'rgba(56, 189, 248, 0.42)' : 'rgba(129, 140, 248, 0.18)';
      ctx.lineWidth = i % 4 === 0 ? 1.5 : 1;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(3, 6, 14, 0.78)');
    grad.addColorStop(0.55, 'rgba(6, 10, 20, 0.35)');
    grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createBeveledCollarGeometry(): THREE.ExtrudeGeometry {
  const outerShape = new THREE.Shape();
  outerShape.absarc(0, 0, 1.38, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, 1.16, 0, Math.PI * 2, true);
  outerShape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 48,
  });
  geo.center();
  return geo;
}

export function HeroScene3D({
  activeHighlightTech,
  onSelectOrbitBadge,
}: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const viewModeRef = useRef<SceneViewMode>('orbital');
  const dragRotationRef = useRef({
    targetX: 0.16,
    targetY: 0,
    parallaxX: 0,
    parallaxY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  });
  const highlightPulseRef = useRef(0);

  const [viewMode, setViewMode] = useState<SceneViewMode>('orbital');
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    if (activeHighlightTech) {
      highlightPulseRef.current = 1.0;
    }
  }, [activeHighlightTech]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL via renderer string (never user agent)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    renderer.setSize(width, height, false);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Geometric Wireframe Icosahedron & Orbital Nodes'
    );

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090d16, 0.04);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(0, 1.25, 7.15);
    camera.lookAt(0, 0.15, 0);

    // Mandatory studio environment map via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x111827, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4.5, 6.5, 5.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 4.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 2.0);
    rimLight.position.set(-5.0, 2.5, -4.0);
    scene.add(rimLight);

    const cyanAccentPoint = new THREE.PointLight(0x38bdf8, 2.4, 13, 2);
    cyanAccentPoint.position.set(0.6, 0.5, 2.6);
    scene.add(cyanAccentPoint);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials with >= 0.25 roughness contrast across adjacent parts
    const brushedObsidianTitaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        metalness: 0.9,
        roughness: 0.2,
        clearcoat: 0.45,
        clearcoatRoughness: 0.22,
      })
    );

    const cyanAlloyMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        metalness: 0.82,
        roughness: 0.24,
        emissive: 0x0284c7,
        emissiveIntensity: 0.25,
      })
    );

    const indigoAlloyMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x818cf8,
        metalness: 0.78,
        roughness: 0.3,
        emissive: 0x4338ca,
        emissiveIntensity: 0.25,
      })
    );

    const matteSlateChassisMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.24,
        roughness: 0.74,
      })
    );

    const crystalCoreShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        metalness: 0.1,
        roughness: 0.12,
        transmission: isSoftwareGl ? 0 : 0.65,
        transparent: true,
        opacity: isSoftwareGl ? 0.32 : 0.88,
        ior: 1.52,
        thickness: 1.1,
        clearcoat: 1.0,
        depthWrite: false,
      })
    );

    const emissiveCoreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.45,
        metalness: 0.18,
        roughness: 0.22,
      })
    );

    const wireframeLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.88,
      })
    );

    const outerWireframeLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.48,
      })
    );

    const cyanNodeGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.5,
        roughness: 0.18,
        metalness: 0.15,
      })
    );

    const indigoNodeGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0e7ff,
        emissive: 0x818cf8,
        emissiveIntensity: 1.4,
        roughness: 0.18,
        metalness: 0.15,
      })
    );

    // Master developer core assembly (14+ composite procedural parts)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 0.28, 0);
    scene.add(sculptureGroup);

    // Part 1: Inner glowing cyan core icosahedron
    const innerCore = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.48, 0)),
      emissiveCoreMat
    );
    sculptureGroup.add(innerCore);

    // Part 2: Frosted optical glass icosahedron shell
    const glassShellGeo = trackGeo(new THREE.IcosahedronGeometry(0.86, 1));
    const glassShell = new THREE.Mesh(glassShellGeo, crystalCoreShellMat);
    glassShell.renderOrder = 2;
    sculptureGroup.add(glassShell);

    // Part 3: Geometric wireframe icosahedron geodesic cage (primary crisp wireframe silhouette)
    const primaryWireGeo = trackGeo(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.06, 1))
    );
    const primaryWireframe = new THREE.LineSegments(primaryWireGeo, wireframeLineMat);
    sculptureGroup.add(primaryWireframe);

    // Part 4: Secondary outer indigo geodesic wireframe lattice
    const outerWireGeo = trackGeo(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.26, 0))
    );
    const outerWireframe = new THREE.LineSegments(outerWireGeo, outerWireframeLineMat);
    sculptureGroup.add(outerWireframe);

    // Part 5: Sculpted beveled dark titanium equatorial gimbal collar
    const collarGeo = trackGeo(createBeveledCollarGeometry());
    const equatorialCollar = new THREE.Mesh(collarGeo, brushedObsidianTitaniumMat);
    equatorialCollar.rotation.x = Math.PI / 2;
    equatorialCollar.castShadow = !isSoftwareGl;
    sculptureGroup.add(equatorialCollar);

    // Parts 6 & 7: Polar precision hexagonal crowns
    const crownGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.4, 0.18, 6));
    const topCrown = new THREE.Mesh(crownGeo, matteSlateChassisMat);
    topCrown.position.y = 1.18;
    const bottomCrown = new THREE.Mesh(crownGeo, matteSlateChassisMat);
    bottomCrown.position.y = -1.18;
    bottomCrown.rotation.z = Math.PI;
    sculptureGroup.add(topCrown, bottomCrown);

    // Parts 8, 9, 10: Three precision tilted orbital rings (cyan, indigo, titanium)
    const ring1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.66, 0.032, 20, 84)),
      cyanAlloyMat
    );
    ring1.rotation.set(Math.PI * 0.35, 0.25, 0);

    const ring2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.96, 0.025, 18, 92)),
      indigoAlloyMat
    );
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.38, 0.22);

    const ring3 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.26, 0.02, 16, 96)),
      brushedObsidianTitaniumMat
    );
    ring3.rotation.set(Math.PI * 0.5, -0.32, 0.42);

    sculptureGroup.add(ring1, ring2, ring3);

    // Parts 11-16: Six glowing orbital satellite nodes around the core
    const satellitesGroup = new THREE.Group();
    sculptureGroup.add(satellitesGroup);

    const nodeHousingGeo = trackGeo(new THREE.OctahedronGeometry(0.13, 0));
    const nodeHaloGeo = trackGeo(new THREE.TorusGeometry(0.21, 0.015, 12, 32));
    const nodeCoreGeo = trackGeo(new THREE.SphereGeometry(0.075, 16, 16));

    const satelliteNodes: {
      group: THREE.Group;
      baseAngle: number;
      baseY: number;
      radius: number;
    }[] = [];

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.88 : 2.18;
      const baseY = (i % 2 === 0 ? 0.44 : -0.44) * Math.sin(angle * 1.4 + 0.5);

      const pod = new THREE.Group();
      const housing = new THREE.Mesh(nodeHousingGeo, brushedObsidianTitaniumMat);
      const halo = new THREE.Mesh(
        nodeHaloGeo,
        i % 2 === 0 ? cyanAlloyMat : indigoAlloyMat
      );
      halo.rotation.x = Math.PI / 2;
      const glow = new THREE.Mesh(
        nodeCoreGeo,
        i % 2 === 0 ? cyanNodeGlowMat : indigoNodeGlowMat
      );

      pod.add(housing, halo, glow);
      pod.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      satellitesGroup.add(pod);
      satelliteNodes.push({ group: pod, baseAngle: angle, baseY, radius });
    }

    // Instanced floating spatial data constellation (42 shards)
    const instanceCount = 42;
    const shardGeo = trackGeo(new THREE.OctahedronGeometry(0.048, 0));
    const shardMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.45,
        roughness: 0.3,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.4,
      })
    );
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, instanceCount);
    shardMesh.frustumCulled = false;

    const shardData: {
      angle: number;
      radius: number;
      y: number;
      speed: number;
      scale: number;
    }[] = [];
    const paletteHex = [0x38bdf8, 0x818cf8, 0x7dd3fc, 0xa5b4fc];

    for (let i = 0; i < instanceCount; i++) {
      const angle = (i / instanceCount) * Math.PI * 2 + (i % 5) * 0.37;
      const radius = 2.42 + (i % 7) * 0.22;
      const y = ((i % 9) - 4) * 0.34;
      const speed = 0.08 + (i % 4) * 0.03;
      const scale = 0.72 + ((i * 17) % 10) * 0.065;

      shardData.push({ angle, radius, y, speed, scale });
      _dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      shardMesh.setMatrixAt(i, _dummy.matrix);

      _tempColor.setHex(paletteHex[i % paletteHex.length]);
      shardMesh.setColorAt(i, _tempColor);
    }
    shardMesh.instanceMatrix.needsUpdate = true;
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    scene.add(shardMesh);

    // Grounded precision orbital floor dial + contact shadow
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dialTex = createDialFloorTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    textures.push(dialTex, shadowTex);

    const floorDialMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: dialTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const floorDial = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(3.25, 64)),
      floorDialMat
    );
    floorDial.rotation.x = -Math.PI / 2;
    floorDial.position.y = -1.82;
    scene.add(floorDial);

    const contactShadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      })
    );
    const contactShadow = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(1.85, 48)),
      contactShadowMat
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.8;
    scene.add(contactShadow);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mousemove parallax + pointer/touch drag interaction
    const canvasEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      dragRotationRef.current.isDragging = true;
      dragRotationRef.current.lastX = e.clientX;
      dragRotationRef.current.lastY = e.clientY;
      canvasEl.style.cursor = 'grabbing';
      canvasEl.setPointerCapture?.(e.pointerId);
    };

    const onWindowMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      dragRotationRef.current.parallaxY = nx * 0.32;
      dragRotationRef.current.parallaxX = ny * 0.22;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragRotationRef.current.isDragging) return;
      const dx = e.clientX - dragRotationRef.current.lastX;
      const dy = e.clientY - dragRotationRef.current.lastY;
      dragRotationRef.current.lastX = e.clientX;
      dragRotationRef.current.lastY = e.clientY;
      dragRotationRef.current.targetY += dx * 0.009;
      dragRotationRef.current.targetX = THREE.MathUtils.clamp(
        dragRotationRef.current.targetX + dy * 0.007,
        -0.85,
        0.95
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      dragRotationRef.current.isDragging = false;
      canvasEl.style.cursor = 'grab';
      canvasEl.releasePointerCapture?.(e.pointerId);
    };

    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('mousemove', onWindowMouseMove, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    let resizeRafId = 0;
    let lastObservedW = width;
    let lastObservedH = height;

    const resizeObserver = new ResizeObserver(() => {
      if (resizeRafId) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        if (disposed || !container) return;
        const w = Math.max(container.clientWidth, 280);
        const h = Math.max(container.clientHeight, 340);
        if (w === lastObservedW && h === lastObservedH) return;
        lastObservedW = w;
        lastObservedH = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let explodeFactor = 0;
    let curRotX = 0.16;
    let curRotY = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext | null;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      const mode = viewModeRef.current;

      const targetExplode = mode === 'exploded' ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 5.5, dt);

      const targetCamY =
        mode === 'blueprint' ? 5.3 : mode === 'exploded' ? 1.8 : 1.25;
      const targetCamZ =
        mode === 'blueprint' ? 4.4 : mode === 'exploded' ? 8.1 : 7.0;
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 4.5, dt);
      camera.lookAt(0, 0.22, 0);

      if (!dragRotationRef.current.isDragging && !prefersReducedMotion) {
        dragRotationRef.current.targetY += dt * 0.2;
      }

      const desiredRotX =
        dragRotationRef.current.targetX + dragRotationRef.current.parallaxX;
      const desiredRotY =
        dragRotationRef.current.targetY + dragRotationRef.current.parallaxY;

      curRotX = THREE.MathUtils.damp(curRotX, desiredRotX, 5.5, dt);
      curRotY = THREE.MathUtils.damp(curRotY, desiredRotY, 5.5, dt);

      sculptureGroup.rotation.x = curRotX;
      sculptureGroup.rotation.y = curRotY;
      sculptureGroup.position.y = 0.28 + Math.sin(elapsed * 1.3) * 0.08;

      innerCore.rotation.y = elapsed * 0.7;
      innerCore.rotation.x = elapsed * 0.42;

      glassShell.rotation.y = -elapsed * 0.25;
      glassShell.scale.setScalar(1 + explodeFactor * 0.16);

      primaryWireframe.rotation.y = elapsed * 0.22;
      primaryWireframe.scale.setScalar(1 + explodeFactor * 0.24);

      outerWireframe.rotation.y = -elapsed * 0.16;
      outerWireframe.rotation.x = elapsed * 0.11;
      outerWireframe.scale.setScalar(1 + explodeFactor * 0.36);

      topCrown.position.y = 1.18 + explodeFactor * 0.65;
      bottomCrown.position.y = -1.18 - explodeFactor * 0.65;
      equatorialCollar.scale.setScalar(1 + explodeFactor * 0.16);

      ring1.rotation.z = elapsed * 0.35;
      ring1.scale.setScalar(1 + explodeFactor * 0.15);

      ring2.rotation.z = -elapsed * 0.26;
      ring2.scale.setScalar(1 + explodeFactor * 0.22);

      ring3.rotation.y = -0.32 + elapsed * 0.18;
      ring3.scale.setScalar(1 + explodeFactor * 0.28);

      highlightPulseRef.current = THREE.MathUtils.damp(
        highlightPulseRef.current,
        0,
        3.0,
        dt
      );
      emissiveCoreMat.emissiveIntensity = 1.45 + highlightPulseRef.current * 1.4;

      for (let i = 0; i < satelliteNodes.length; i++) {
        const node = satelliteNodes[i];
        const a = node.baseAngle + elapsed * 0.24;
        const r = node.radius + explodeFactor * 0.5;
        node.group.position.set(
          Math.cos(a) * r,
          node.baseY * (1 + explodeFactor * 0.75) +
            Math.sin(elapsed * 1.5 + i) * 0.08,
          Math.sin(a) * r
        );
        node.group.rotation.y = elapsed * 0.9 + i;
      }

      for (let i = 0; i < instanceCount; i++) {
        const d = shardData[i];
        const a = d.angle + elapsed * d.speed;
        const r = d.radius + explodeFactor * 0.35;
        _dummy.position.set(
          Math.cos(a) * r,
          d.y + Math.sin(elapsed * 0.9 + i) * 0.08,
          Math.sin(a) * r
        );
        _dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.7 + i, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        shardMesh.setMatrixAt(i, _dummy.matrix);
      }
      shardMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRafId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('mousemove', onWindowMouseMove);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  const handleResetView = () => {
    setViewMode('orbital');
    dragRotationRef.current.targetX = 0.16;
    dragRotationRef.current.targetY = 0;
  };

  return (
    <div
      data-testid="hero-3d-stage"
      data-view-mode={viewMode}
      className="relative flex h-full min-h-[420px] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] shadow-[0_24px_80px_rgba(2,6,23,0.75)] sm:min-h-[460px]"
    >
      {/* Minimal corner cue */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1526]/92 px-3 py-1.5 font-mono text-[11px] font-medium text-[#CBD5E1]">
        <span className="text-[#38BDF8]">3D Developer Core</span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span className="text-slate-400">Move or drag</span>
      </div>

      {/* Dedicated empty mount container strictly separated from React overlays */}
      {webglFailed ? (
        <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#090D16] to-[#111827] p-8 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 font-mono text-2xl font-bold text-[#38BDF8]">
            ASC
          </div>
          <p className="mt-4 text-base font-semibold text-[#F1F5F9]">
            3D Developer Core
          </p>
          <p className="mt-1 max-w-xs text-xs text-slate-400">
            Full-Stack Software Engineering · AI/ML · Blockchain Security
          </p>
        </div>
      ) : (
        <div
          ref={mountRef}
          data-testid="hero-3d-canvas"
          className="h-full w-full flex-1"
        />
      )}

      {/* Floating 3D perimeter orbit badges (solid rgba backing — zero backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
        {HERO_TECH_PILLS.map((tech, idx) => {
          const pos = ORBIT_BADGE_POSITIONS[idx % ORBIT_BADGE_POSITIONS.length];
          const isCyan = pos.accent === 'cyan';
          return (
            <button
              key={tech}
              type="button"
              onClick={() => {
                highlightPulseRef.current = 1.0;
                onSelectOrbitBadge?.(tech);
              }}
              style={{ top: pos.top, left: pos.left }}
              className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium shadow-[0_10px_28px_rgba(2,6,23,0.7)] transition-all duration-200 hover:-translate-y-[58%] hover:text-white whitespace-nowrap shrink-0 cursor-pointer ${
                isCyan
                  ? 'border-[#38BDF8]/35 bg-[#0D1628]/92 text-[#BAE6FD] hover:border-[#38BDF8] hover:bg-[#0F1F38]'
                  : 'border-[#818CF8]/35 bg-[#12162D]/92 text-[#C7D2FE] hover:border-[#818CF8] hover:bg-[#191F3D]'
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      {/* Compact bottom control dock (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-white/12 bg-[#0D1526]/95 p-1 shadow-[0_12px_32px_rgba(2,6,23,0.75)]">
        <button
          type="button"
          onClick={() => setViewMode('orbital')}
          aria-pressed={viewMode === 'orbital'}
          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'orbital'
              ? 'bg-[#38BDF8] text-[#090D16]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Orbital</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('exploded')}
          aria-pressed={viewMode === 'exploded'}
          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'exploded'
              ? 'bg-[#38BDF8] text-[#090D16]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Exploded</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('blueprint')}
          aria-pressed={viewMode === 'blueprint'}
          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'blueprint'
              ? 'bg-[#38BDF8] text-[#090D16]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Top View</span>
        </button>

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera angle"
          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
