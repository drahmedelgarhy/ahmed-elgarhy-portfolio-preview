import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { DisciplineId } from "./hero3d-data";

export interface HeroMaterials {
  matteNavy: THREE.MeshStandardMaterial;
  matteGraphite: THREE.MeshStandardMaterial;
  brushedSilver: THREE.MeshPhysicalMaterial;
  royalBlueAccent: THREE.MeshPhysicalMaterial;
  brightRoyalBlue: THREE.MeshPhysicalMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  pearlRibbonSilver: THREE.MeshPhysicalMaterial;
  pearlRibbonBlue: THREE.MeshPhysicalMaterial;
  hitProxy: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function createHeroMaterials(): HeroMaterials {
  const matteNavy = new THREE.MeshStandardMaterial({
    color: 0x071f49,
    metalness: 0.64,
    roughness: 0.38,
  });

  const matteGraphite = new THREE.MeshStandardMaterial({
    color: 0x162442,
    metalness: 0.72,
    roughness: 0.34,
  });

  const brushedSilver = new THREE.MeshPhysicalMaterial({
    color: 0xdce5f2,
    metalness: 0.92,
    roughness: 0.2,
    clearcoat: 0.52,
    clearcoatRoughness: 0.18,
  });

  const royalBlueAccent = new THREE.MeshPhysicalMaterial({
    color: 0x1250c2,
    metalness: 0.76,
    roughness: 0.24,
    clearcoat: 0.7,
    clearcoatRoughness: 0.14,
  });

  const brightRoyalBlue = new THREE.MeshPhysicalMaterial({
    color: 0x266be8,
    metalness: 0.56,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: 0xcbe0ff,
    metalness: 0.12,
    roughness: 0.1,
    transparent: true,
    opacity: 0.62,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const pearlRibbonSilver = new THREE.MeshPhysicalMaterial({
    color: 0xe3ebf6,
    metalness: 0.78,
    roughness: 0.3,
    clearcoat: 0.38,
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
  });

  const pearlRibbonBlue = new THREE.MeshPhysicalMaterial({
    color: 0x1250c2,
    metalness: 0.68,
    roughness: 0.34,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
  });

  const hitProxy = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  return {
    matteNavy,
    matteGraphite,
    brushedSilver,
    royalBlueAccent,
    brightRoyalBlue,
    opticalGlass,
    pearlRibbonSilver,
    pearlRibbonBlue,
    hitProxy,
    dispose: () => {
      matteNavy.dispose();
      matteGraphite.dispose();
      brushedSilver.dispose();
      royalBlueAccent.dispose();
      brightRoyalBlue.dispose();
      opticalGlass.dispose();
      pearlRibbonSilver.dispose();
      pearlRibbonBlue.dispose();
      hitProxy.dispose();
    },
  };
}

export function createStudioEnvironment(renderer: THREE.WebGLRenderer): {
  envMap: THREE.Texture;
  dispose: () => void;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const room = new RoomEnvironment();
  const renderTarget = pmrem.fromScene(room, 0.04);
  room.dispose();
  pmrem.dispose();

  return {
    envMap: renderTarget.texture,
    dispose: () => {
      renderTarget.dispose();
    },
  };
}

function createScreenCanvasMaterial(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.MeshBasicMaterial {
  if (typeof document === "undefined") {
    return new THREE.MeshBasicMaterial({ color: 0x0a1c42 });
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx, width, height);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return new THREE.MeshBasicMaterial({
    map: texture,
  });
}

interface RibbonEntry {
  mesh: THREE.Mesh;
  baseY: number;
  baseRotX: number;
  baseRotZ: number;
  speed: number;
  phase: number;
}

export function createFlowingRibbons(
  materials: HeroMaterials,
  isCompactViewport = false
): {
  group: THREE.Group;
  update: (elapsed: number, pointerX: number, pointerY: number) => void;
} {
  const group = new THREE.Group();
  const ribbons: RibbonEntry[] = [];

  const ribbonConfigs = [
    {
      points: [
        new THREE.Vector3(-8.6, 2.2, -3.8),
        new THREE.Vector3(-3.6, 2.8, -3.1),
        new THREE.Vector3(1.2, 1.0, -3.3),
        new THREE.Vector3(6.2, -1.3, -3.9),
        new THREE.Vector3(8.8, -2.1, -4.4),
      ],
      width: 0.36,
      thickness: 0.024,
      material: materials.pearlRibbonSilver,
      rotX: 0.1,
      rotZ: -0.03,
      speed: 0.28,
      phase: 0.0,
    },
    {
      points: [
        new THREE.Vector3(-8.4, -1.9, -4.2),
        new THREE.Vector3(-3.4, -2.2, -3.4),
        new THREE.Vector3(1.0, -0.7, -3.2),
        new THREE.Vector3(5.6, 1.7, -3.6),
        new THREE.Vector3(8.8, 2.4, -4.3),
      ],
      width: 0.28,
      thickness: 0.02,
      material: materials.pearlRibbonBlue,
      rotX: -0.08,
      rotZ: 0.02,
      speed: 0.24,
      phase: 1.5,
    },
    {
      points: [
        new THREE.Vector3(-7.8, 0.4, -4.6),
        new THREE.Vector3(-2.4, -0.8, -3.8),
        new THREE.Vector3(2.8, 0.9, -3.6),
        new THREE.Vector3(7.6, -0.2, -4.1),
      ],
      width: 0.2,
      thickness: 0.018,
      material: materials.pearlRibbonSilver,
      rotX: 0.05,
      rotZ: 0.02,
      speed: 0.32,
      phase: 2.9,
    },
  ];

  for (const cfg of ribbonConfigs) {
    const curve = new THREE.CatmullRomCurve3(cfg.points, false, "catmullrom", 0.5);
    const shape = new THREE.Shape();
    const hw = cfg.thickness / 2;
    const hh = cfg.width / 2;
    shape.moveTo(-hw, -hh);
    shape.lineTo(hw, -hh);
    shape.lineTo(hw, hh);
    shape.lineTo(-hw, hh);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      steps: 72,
      bevelEnabled: false,
      extrudePath: curve,
    });

    const mesh = new THREE.Mesh(geometry, cfg.material);
    mesh.rotation.set(cfg.rotX, 0, cfg.rotZ);
    group.add(mesh);

    ribbons.push({
      mesh,
      baseY: 0,
      baseRotX: cfg.rotX,
      baseRotZ: cfg.rotZ,
      speed: cfg.speed,
      phase: cfg.phase,
    });
  }

  // Elegant animated royal-blue & brushed-silver 3D depth particles
  const particleGeo = new THREE.OctahedronGeometry(0.042, 0);
  const allParticlePositions: Array<[number, number, number]> = [
    [-5.4, 2.4, -2.7],
    [-4.2, -1.8, -3.0],
    [-2.7, 2.7, -2.5],
    [-1.5, -2.5, -3.2],
    [-0.3, 2.0, -2.9],
    [0.9, -2.1, -2.6],
    [-5.8, 0.2, -3.4],
    [-3.1, 0.9, -2.8],
    [-1.9, -0.6, -3.1],
    [1.3, 2.5, -3.0],
    [3.8, 2.2, -3.2],
    [5.2, -2.2, -3.3],
    [-4.6, -2.6, -2.8],
    [0.2, -0.4, -3.4],
    [-0.8, 1.4, -2.4],
    [2.4, 1.2, -2.9],
    [-3.6, -0.8, -2.5],
    [4.4, 0.8, -3.1],
    [-2.1, -1.6, -2.7],
    [0.5, 2.9, -3.2],
    [2.8, -1.9, -2.9],
    [-1.2, 0.5, -3.3],
  ];

  const particlePositions = isCompactViewport
    ? allParticlePositions.slice(0, 12)
    : allParticlePositions;

  const particles: Array<{
    mesh: THREE.Mesh;
    baseX: number;
    baseY: number;
    baseZ: number;
    phase: number;
  }> = [];

  particlePositions.forEach(([px, py, pz], idx) => {
    const mat =
      idx % 3 === 0
        ? materials.brightRoyalBlue
        : idx % 3 === 1
          ? materials.brushedSilver
          : materials.matteNavy;
    const mesh = new THREE.Mesh(particleGeo, mat);
    mesh.position.set(px, py, pz);
    mesh.scale.setScalar(idx % 2 === 0 ? 1.15 : 0.85);
    group.add(mesh);
    particles.push({ mesh, baseX: px, baseY: py, baseZ: pz, phase: idx * 0.65 });
  });

  return {
    group,
    update: (elapsed: number, pointerX: number, pointerY: number) => {
      for (const r of ribbons) {
        r.mesh.position.y = r.baseY + Math.sin(elapsed * r.speed + r.phase) * 0.12;
        r.mesh.rotation.x =
          r.baseRotX + Math.sin(elapsed * r.speed * 0.7 + r.phase) * 0.028 + pointerY * 0.03;
        r.mesh.rotation.z =
          r.baseRotZ + Math.cos(elapsed * r.speed * 0.6 + r.phase) * 0.022 + pointerX * 0.025;
      }

      for (const p of particles) {
        p.mesh.position.y =
          p.baseY + Math.sin(elapsed * 0.48 + p.phase) * 0.16 + pointerY * 0.08;
        p.mesh.position.x =
          p.baseX + Math.cos(elapsed * 0.35 + p.phase) * 0.11 + pointerX * 0.09;
        p.mesh.position.z = p.baseZ + Math.sin(elapsed * 0.4 + p.phase) * 0.12;
        p.mesh.rotation.y = elapsed * 0.45 + p.phase;
        p.mesh.rotation.x = elapsed * 0.28 + p.phase;
      }
    },
  };
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

function createExtrudedRoundedSlab(
  width: number,
  height: number,
  radius: number,
  depth: number,
  bevelSize = 0.012
): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(createRoundedRectShape(width, height, radius), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function createStrut(
  from: THREE.Vector3,
  to: THREE.Vector3,
  radius: number,
  material: THREE.Material
): THREE.Mesh {
  const diff = new THREE.Vector3().subVectors(to, from);
  const len = diff.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, len, 12),
    material
  );
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.normalize());
  return mesh;
}

function drawRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tagDisciplineUserData(object: THREE.Object3D, disciplineId: DisciplineId) {
  object.userData.disciplineId = disciplineId;
  object.traverse((child) => {
    child.userData.disciplineId = disciplineId;
  });
}

export function createDisciplineIconMesh(
  id: DisciplineId,
  materials: HeroMaterials
): THREE.Group {
  const root = new THREE.Group();

  // Invisible hit-proxy collider so hover & mobile tap catch the entire icon effortlessly
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 12, 12),
    materials.hitProxy
  );
  root.add(hitMesh);

  switch (id) {
    case "software-engineering": {
      // Floating Executive Laptop displaying realistic UI App + Syntax Code Editor + Mobile Companion
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(-0.07, 0.02, 0);

      const baseDeck = new THREE.Mesh(
        createExtrudedRoundedSlab(0.68, 0.38, 0.04, 0.026, 0.008),
        materials.brushedSilver
      );
      baseDeck.rotation.x = -Math.PI / 2 + 0.24;
      baseDeck.position.set(0, -0.185, 0.145);

      const keyboardInlay = new THREE.Mesh(
        createExtrudedRoundedSlab(0.55, 0.22, 0.02, 0.01, 0.003),
        materials.matteGraphite
      );
      keyboardInlay.rotation.x = -Math.PI / 2 + 0.24;
      keyboardInlay.position.set(0, -0.165, 0.13);

      const screenLid = new THREE.Mesh(
        createExtrudedRoundedSlab(0.68, 0.45, 0.044, 0.028, 0.009),
        materials.matteNavy
      );
      screenLid.position.set(0, 0.045, -0.02);

      const screenMat = createScreenCanvasMaterial(512, 340, (ctx, w, h) => {
        ctx.fillStyle = "#081736";
        ctx.fillRect(0, 0, w, h);
        // Top IDE / Browser header
        ctx.fillStyle = "#0F2B61";
        ctx.fillRect(0, 0, w, 34);
        drawRoundedBox(ctx, 16, 11, 12, 12, 6, "#6495ED");
        drawRoundedBox(ctx, 34, 11, 12, 12, 6, "#B9CEE9");
        drawRoundedBox(ctx, 52, 11, 12, 12, 6, "#FFFFFF");
        ctx.fillStyle = "#CFE0FB";
        ctx.font = "bold 15px monospace";
        ctx.fillText("</> nextjs-app.tsx", 140, 22);

        // Left: Live App Preview Card
        drawRoundedBox(ctx, 16, 48, 228, 274, 14, "#F7FAFF");
        drawRoundedBox(ctx, 28, 62, 204, 58, 10, "#1250C2");
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText("AE Platform UI", 42, 95);
        drawRoundedBox(ctx, 28, 134, 96, 78, 10, "#E3ECFA");
        drawRoundedBox(ctx, 136, 134, 96, 78, 10, "#071F49");
        drawRoundedBox(ctx, 28, 224, 204, 84, 10, "#E9F1FD");

        // Right: Dark Syntax Code Editor
        drawRoundedBox(ctx, 258, 48, 238, 274, 14, "#040D20");
        const codeLines = [
          [276, 80, 140, "#6BA3FF"],
          [294, 108, 175, "#E2ECFA"],
          [294, 136, 120, "#3C82F6"],
          [312, 164, 152, "#A8C5F0"],
          [312, 192, 130, "#FFFFFF"],
          [294, 220, 165, "#5A97FB"],
          [276, 248, 95, "#C7D8F2"],
          [276, 276, 180, "#246AE0"],
        ] as const;
        for (const [cx, cy, cw, col] of codeLines) {
          drawRoundedBox(ctx, cx, cy, cw, 11, 5, col);
        }
      });

      const screenPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.60, 0.385),
        screenMat
      );
      screenPlane.position.set(0, 0.045, 0.008);

      const silverTrim = new THREE.Mesh(
        createExtrudedRoundedSlab(0.635, 0.41, 0.032, 0.008, 0.002),
        materials.brushedSilver
      );
      silverTrim.position.set(0, 0.045, -0.002);

      laptopGroup.add(baseDeck, keyboardInlay, screenLid, silverTrim, screenPlane);

      // Companion Mobile App Frame Beside Laptop
      const phoneBody = new THREE.Mesh(
        createExtrudedRoundedSlab(0.22, 0.39, 0.038, 0.03, 0.008),
        materials.matteGraphite
      );
      phoneBody.position.set(0.28, -0.05, 0.175);
      phoneBody.rotation.y = -0.22;

      const phoneScreenMat = createScreenCanvasMaterial(220, 380, (ctx, w, h) => {
        ctx.fillStyle = "#F7FAFF";
        ctx.fillRect(0, 0, w, h);
        drawRoundedBox(ctx, 18, 22, w - 36, 95, 16, "#071F49");
        drawRoundedBox(ctx, 18, 134, w - 36, 86, 14, "#1250C2");
        drawRoundedBox(ctx, 18, 236, w - 36, 118, 14, "#DCE7F7");
      });
      const phoneScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, 0.34),
        phoneScreenMat
      );
      phoneScreen.position.set(0.276, -0.05, 0.197);
      phoneScreen.rotation.y = -0.22;

      root.add(laptopGroup, phoneBody, phoneScreen);
      break;
    }

    case "digital-marketing": {
      // Beveled Campaign Dashboard Slate with Advertising Analytics, ROAS KPI & 3D Chart Bars
      const chassis = new THREE.Mesh(
        createExtrudedRoundedSlab(0.76, 0.52, 0.048, 0.052, 0.012),
        materials.matteNavy
      );

      const silverBezel = new THREE.Mesh(
        createExtrudedRoundedSlab(0.71, 0.47, 0.036, 0.01, 0.003),
        materials.brushedSilver
      );
      silverBezel.position.set(0, 0, 0.028);

      const mktScreenMat = createScreenCanvasMaterial(512, 340, (ctx, w, h) => {
        ctx.fillStyle = "#081C44";
        ctx.fillRect(0, 0, w, h);
        // Header strip
        drawRoundedBox(ctx, 18, 16, w - 36, 52, 12, "#1250C2");
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText("AD CAMPAIGN STUDIO • LIVE", 34, 49);

        // 3 KPI Pill cards
        const kpis = [
          ["IMPRESSIONS", "420K"],
          ["CTR", "4.9%"],
          ["ROAS", "5.8x"],
        ];
        kpis.forEach(([label, val], idx) => {
          const kx = 18 + idx * 162;
          drawRoundedBox(ctx, kx, 82, 150, 72, 10, "#102E68");
          ctx.fillStyle = "#9CC0FA";
          ctx.font = "bold 12px sans-serif";
          ctx.fillText(label, kx + 14, 106);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "bold 24px sans-serif";
          ctx.fillText(val, kx + 14, 138);
        });

        // Analytics background panel
        drawRoundedBox(ctx, 18, 168, w - 36, 152, 12, "#05122D");
        ctx.strokeStyle = "rgba(155, 192, 248, 0.25)";
        ctx.lineWidth = 2;
        for (let row = 0; row < 3; row++) {
          ctx.beginPath();
          ctx.moveTo(32, 200 + row * 40);
          ctx.lineTo(w - 32, 200 + row * 40);
          ctx.stroke();
        }
      });

      const mktScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.66, 0.42),
        mktScreenMat
      );
      mktScreen.position.set(0, 0, 0.039);

      // Raised 3D Performance Bars & Signal Beacon Extending Out in 3D Depth
      const barValues = [0.09, 0.14, 0.12, 0.18, 0.23];
      barValues.forEach((bh, idx) => {
        const bar = new THREE.Mesh(
          createExtrudedRoundedSlab(0.068, bh, 0.012, 0.042, 0.004),
          idx === barValues.length - 1
            ? materials.brushedSilver
            : materials.brightRoyalBlue
        );
        bar.position.set(-0.18 + idx * 0.095, -0.175 + bh / 2, 0.065);
        root.add(bar);
      });

      const topBadgePill = new THREE.Mesh(
        createExtrudedRoundedSlab(0.24, 0.072, 0.032, 0.036, 0.008),
        materials.brushedSilver
      );
      topBadgePill.position.set(0.22, 0.22, 0.088);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.046, 20, 20),
        materials.brightRoyalBlue
      );
      beacon.position.set(-0.28, 0.22, 0.085);

      root.add(chassis, silverBezel, mktScreen, topBadgePill, beacon);
      break;
    }

    case "product-design": {
      // Realistic UI/UX Artboard Canvas with Layered 3D Interface Mockups & Design Tokens
      const boardBack = new THREE.Mesh(
        createExtrudedRoundedSlab(0.74, 0.56, 0.052, 0.048, 0.012),
        materials.matteNavy
      );

      const silverFrame = new THREE.Mesh(
        createExtrudedRoundedSlab(0.69, 0.51, 0.04, 0.01, 0.003),
        materials.brushedSilver
      );
      silverFrame.position.set(0, 0, 0.026);

      const uiScreenMat = createScreenCanvasMaterial(512, 380, (ctx, w, h) => {
        ctx.fillStyle = "#F4F7FE";
        ctx.fillRect(0, 0, w, h);
        // Workspace sidebar
        ctx.fillStyle = "#071F49";
        ctx.fillRect(0, 0, 108, h);
        drawRoundedBox(ctx, 16, 24, 76, 22, 6, "#1250C2");
        drawRoundedBox(ctx, 16, 66, 76, 14, 5, "rgba(255,255,255,0.28)");
        drawRoundedBox(ctx, 16, 94, 64, 14, 5, "rgba(255,255,255,0.2)");
        drawRoundedBox(ctx, 16, 122, 72, 14, 5, "rgba(255,255,255,0.2)");

        // Grid Artboard
        drawRoundedBox(ctx, 126, 24, 240, 210, 14, "#FFFFFF");
        drawRoundedBox(ctx, 142, 42, 208, 62, 10, "#1250C2");
        drawRoundedBox(ctx, 142, 118, 98, 46, 8, "#E3ECFA");
        drawRoundedBox(ctx, 252, 118, 98, 46, 8, "#071F49");
        drawRoundedBox(ctx, 142, 178, 208, 38, 8, "#D7E4F8");

        // Design token swatches & mobile companion frame
        drawRoundedBox(ctx, 382, 24, 112, 330, 18, "#071F49");
        drawRoundedBox(ctx, 396, 44, 84, 52, 10, "#2466DF");
        drawRoundedBox(ctx, 396, 112, 84, 76, 10, "#FFFFFF");
        drawRoundedBox(ctx, 396, 204, 84, 34, 8, "#8FB4F5");
        drawRoundedBox(ctx, 396, 256, 84, 76, 10, "#184699");
      });

      const uiScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 0.46),
        uiScreenMat
      );
      uiScreen.position.set(0, 0, 0.038);

      // Floating 3D Component Card & Design Token Spheres Hovering Out from Canvas
      const floatingLayer = new THREE.Mesh(
        createExtrudedRoundedSlab(0.28, 0.16, 0.024, 0.026, 0.006),
        materials.brushedSilver
      );
      floatingLayer.position.set(-0.14, 0.14, 0.095);
      floatingLayer.rotation.z = -0.05;

      const floatingCtaPill = new THREE.Mesh(
        createExtrudedRoundedSlab(0.22, 0.072, 0.032, 0.028, 0.006),
        materials.brightRoyalBlue
      );
      floatingCtaPill.position.set(0.14, -0.14, 0.1);

      const swatchA = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 18, 18),
        materials.brightRoyalBlue
      );
      swatchA.position.set(0.24, 0.18, 0.095);
      const swatchB = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 18, 18),
        materials.brushedSilver
      );
      swatchB.position.set(0.15, 0.21, 0.088);

      root.add(boardBack, silverFrame, uiScreen, floatingLayer, floatingCtaPill, swatchA, swatchB);
      break;
    }

    case "business-growth": {
      // 3D Analytics Dashboard with Ascending Columns, Sweeping Arrow Trajectory & Revenue Screen
      const boardBack = new THREE.Mesh(
        createExtrudedRoundedSlab(0.72, 0.52, 0.048, 0.042, 0.01),
        materials.matteNavy
      );
      boardBack.position.set(0, 0.02, -0.06);

      const growthMat = createScreenCanvasMaterial(512, 340, (ctx, w, h) => {
        ctx.fillStyle = "#071C44";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(182, 206, 248, 0.2)";
        ctx.lineWidth = 2;
        for (let i = 1; i <= 4; i++) {
          ctx.beginPath();
          ctx.moveTo(24, i * 66);
          ctx.lineTo(w - 24, i * 66);
          ctx.stroke();
        }
        drawRoundedBox(ctx, 26, 24, 196, 48, 12, "#1250C2");
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("GROWTH +184%", 40, 56);
      });

      const growthScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.65, 0.45),
        growthMat
      );
      growthScreen.position.set(0, 0.02, -0.032);

      const pedestal = new THREE.Mesh(
        createExtrudedRoundedSlab(0.66, 0.048, 0.018, 0.15, 0.006),
        materials.brushedSilver
      );
      pedestal.position.set(0, -0.22, 0.025);

      const barHeights = [0.13, 0.21, 0.30, 0.41];
      const barXs = [-0.20, -0.068, 0.068, 0.20];
      barHeights.forEach((h, i) => {
        const bar = new THREE.Mesh(
          createExtrudedRoundedSlab(0.092, h, 0.014, 0.078, 0.006),
          i === 3
            ? materials.brightRoyalBlue
            : i % 2 === 0
              ? materials.matteGraphite
              : materials.brushedSilver
        );
        bar.position.set(barXs[i], -0.19 + h / 2, 0.025);
        root.add(bar);
      });

      const trendCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.26, -0.05, 0.11),
        new THREE.Vector3(-0.07, 0.06, 0.12),
        new THREE.Vector3(0.09, 0.17, 0.12),
        new THREE.Vector3(0.24, 0.32, 0.11),
      ]);
      const arrowStem = new THREE.Mesh(
        new THREE.TubeGeometry(trendCurve, 28, 0.026, 12, false),
        materials.royalBlueAccent
      );

      const arrowHead = new THREE.Mesh(
        new THREE.ConeGeometry(0.072, 0.145, 20),
        materials.brushedSilver
      );
      arrowHead.position.set(0.268, 0.355, 0.105);
      arrowHead.rotation.z = -0.62;

      root.add(boardBack, growthScreen, pedestal, arrowStem, arrowHead);
      break;
    }

    case "ai-automation": {
      // Interconnected Intelligent Workflow Hub & Satellite Nodes over Live AI Pipeline Backdrop
      const backHubPlate = new THREE.Mesh(
        createExtrudedRoundedSlab(0.72, 0.50, 0.055, 0.036, 0.01),
        materials.matteNavy
      );
      backHubPlate.position.set(0, 0, -0.06);

      const aiMat = createScreenCanvasMaterial(512, 340, (ctx, w, h) => {
        ctx.fillStyle = "#061534";
        ctx.fillRect(0, 0, w, h);
        // Circuit guide lines
        ctx.strokeStyle = "rgba(86, 146, 250, 0.35)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(40, 80);
        ctx.lineTo(w / 2, h / 2);
        ctx.lineTo(w - 40, 80);
        ctx.moveTo(40, h - 80);
        ctx.lineTo(w / 2, h / 2);
        ctx.lineTo(w - 40, h - 80);
        ctx.stroke();

        ctx.fillStyle = "#CFE1FF";
        ctx.font = "bold 18px monospace";
        ctx.fillText("AI WORKFLOW • AUTO SYNC", 125, 36);
      });
      const aiScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.43), aiMat);
      aiScreen.position.set(0, 0, -0.036);

      const chipBody = new THREE.Mesh(
        createExtrudedRoundedSlab(0.32, 0.32, 0.048, 0.068, 0.012),
        materials.matteGraphite
      );
      chipBody.position.z = 0.04;

      const orbitalHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.016, 14, 42),
        materials.brushedSilver
      );
      orbitalHalo.position.z = 0.06;

      const coreCrystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.115, 0),
        materials.brightRoyalBlue
      );
      coreCrystal.position.set(0, 0, 0.125);

      const coreOrigin = new THREE.Vector3(0, 0, 0.10);
      const satelliteOffsets: Array<[number, number, number]> = [
        [-0.31, 0.23, 0.12],
        [0.31, 0.23, 0.12],
        [-0.31, -0.23, 0.12],
        [0.31, -0.23, 0.12],
      ];

      satelliteOffsets.forEach(([nx, ny, nz], idx) => {
        const nodePos = new THREE.Vector3(nx, ny, nz);
        const satNode = new THREE.Mesh(
          createExtrudedRoundedSlab(0.145, 0.105, 0.025, 0.034, 0.007),
          idx % 2 === 0 ? materials.brushedSilver : materials.royalBlueAccent
        );
        satNode.position.copy(nodePos);

        const strut = createStrut(coreOrigin, nodePos, 0.012, materials.brushedSilver);
        root.add(satNode, strut);
      });

      root.add(backHubPlate, aiScreen, chipBody, orbitalHalo, coreCrystal);
      break;
    }

    case "strategic-planning": {
      // Interactive 3D Strategy Blueprint Board with Connected Hex/Cylindrical Business Nodes
      const slab = new THREE.Mesh(
        createExtrudedRoundedSlab(0.76, 0.52, 0.05, 0.046, 0.011),
        materials.matteNavy
      );

      const rim = new THREE.Mesh(
        createExtrudedRoundedSlab(0.71, 0.47, 0.038, 0.01, 0.003),
        materials.brushedSilver
      );
      rim.position.z = 0.025;

      const stratMat = createScreenCanvasMaterial(512, 340, (ctx, w, h) => {
        ctx.fillStyle = "#F6F9FF";
        ctx.fillRect(0, 0, w, h);
        // Strategy quadrant grid
        ctx.strokeStyle = "rgba(18, 80, 194, 0.22)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w / 2, 18);
        ctx.lineTo(w / 2, h - 18);
        ctx.moveTo(18, h / 2);
        ctx.lineTo(w - 18, h / 2);
        ctx.stroke();

        // Concentric target rings
        ctx.strokeStyle = "rgba(7, 31, 73, 0.16)";
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 120, 0, Math.PI * 2);
        ctx.stroke();

        drawRoundedBox(ctx, 20, 18, 175, 36, 8, "#071F49");
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 15px sans-serif";
        ctx.fillText("STRATEGY MATRIX", 34, 42);
      });
      const stratScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.66, 0.42),
        stratMat
      );
      stratScreen.position.z = 0.035;

      // Central Executive Anchor Node & 4 Connected Strategic Nodes Floating in Front
      const centerNode = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.092, 0.055, 28),
        materials.brightRoyalBlue
      );
      centerNode.rotation.x = Math.PI / 2;
      centerNode.position.set(0, 0, 0.09);

      const outerNodes: Array<[number, number, number]> = [
        [-0.22, 0.12, 0.085],
        [0.21, 0.14, 0.09],
        [-0.19, -0.14, 0.085],
        [0.23, -0.12, 0.09],
      ];
      const centerVec = new THREE.Vector3(0, 0, 0.082);

      outerNodes.forEach(([ox, oy, oz], idx) => {
        const vec = new THREE.Vector3(ox, oy, oz);
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.058, 0.062, 0.044, 24),
          idx % 2 === 0 ? materials.matteGraphite : materials.brushedSilver
        );
        disc.rotation.x = Math.PI / 2;
        disc.position.copy(vec);

        const bridge = createStrut(centerVec, vec, 0.011, materials.royalBlueAccent);
        root.add(disc, bridge);
      });

      const compassRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.012, 12, 36),
        materials.brushedSilver
      );
      compassRing.position.set(0, 0, 0.075);

      root.add(slab, rim, stratScreen, compassRing, centerNode);
      break;
    }
  }

  tagDisciplineUserData(root, id);
  return root;
}

export function disposeObject3DTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (m) {
          if ("map" in m && m.map instanceof THREE.Texture) {
            m.map.dispose();
          }
          if (typeof m.dispose === "function") {
            m.dispose();
          }
        }
      }
    }
  });
}
