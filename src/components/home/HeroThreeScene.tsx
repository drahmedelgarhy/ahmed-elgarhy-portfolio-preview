"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  HERO_DISCIPLINES,
  type DisciplineId,
  type HeroDiscipline,
  type OrbitalAnchor,
} from "./hero3d-data";
import {
  createDisciplineIconMesh,
  createFlowingRibbons,
  createHeroMaterials,
  createStudioEnvironment,
  disposeObject3DTree,
} from "./hero3d-icons";

export interface ProjectedIconCallout {
  discipline: HeroDiscipline;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface HeroThreeSceneProps {
  activeId: DisciplineId | null;
  scrollProgress?: number;
  onHoverEnter: (id: DisciplineId) => void;
  onHoverLeave: () => void;
  onTapToggle: (id: DisciplineId | null) => void;
  onCalloutChange: (callout: ProjectedIconCallout | null) => void;
  onSelectDiscipline: (discipline: HeroDiscipline) => void;
  reducedMotion: boolean;
}

interface IconRuntime {
  discipline: HeroDiscipline;
  group: THREE.Group;
  entrance: { value: number };
  focusMix: number;
  yieldMix: number;
}

function getBreakpointAnchor(
  discipline: HeroDiscipline,
  viewportWidth: number
): { anchor: OrbitalAnchor; scaleAdjust: number } {
  if (viewportWidth >= 1366) {
    return {
      anchor: discipline.anchors.desktop,
      scaleAdjust: viewportWidth >= 1800 ? 1.08 : 1.0,
    };
  }
  if (viewportWidth >= 1024) {
    return {
      anchor: discipline.anchors.laptop,
      scaleAdjust: viewportWidth < 1180 ? 0.92 : 1.0,
    };
  }
  if (viewportWidth >= 768) {
    return {
      anchor: discipline.anchors.tablet,
      scaleAdjust: 1.0,
    };
  }
  return {
    anchor: discipline.anchors.mobile,
    scaleAdjust: viewportWidth < 385 ? 0.9 : 1.0,
  };
}

export function HeroThreeScene({
  activeId,
  scrollProgress = 0,
  onHoverEnter,
  onHoverLeave,
  onTapToggle,
  onCalloutChange,
  onSelectDiscipline,
  reducedMotion,
}: HeroThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdRef = useRef<DisciplineId | null>(activeId);
  const scrollRef = useRef<number>(scrollProgress);
  const hoverEnterRef = useRef(onHoverEnter);
  const hoverLeaveRef = useRef(onHoverLeave);
  const tapToggleRef = useRef(onTapToggle);
  const calloutCbRef = useRef(onCalloutChange);
  const selectCbRef = useRef(onSelectDiscipline);
  const lastPointerTypeRef = useRef<string>("mouse");
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    activeIdRef.current = activeId;
    scrollRef.current = scrollProgress;
    hoverEnterRef.current = onHoverEnter;
    hoverLeaveRef.current = onHoverLeave;
    tapToggleRef.current = onTapToggle;
    calloutCbRef.current = onCalloutChange;
    selectCbRef.current = onSelectDiscipline;
  }, [
    activeId,
    scrollProgress,
    onHoverEnter,
    onHoverLeave,
    onTapToggle,
    onCalloutChange,
    onSelectDiscipline,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFallback(true));
      return;
    }

    const scene = new THREE.Scene();
    const initialW = container.clientWidth || window.innerWidth || 1280;
    const initialH = container.clientHeight || 680;
    const camera = new THREE.PerspectiveCamera(38, initialW / Math.max(initialH, 1), 0.1, 45);
    camera.position.set(0, 0, 10.5);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initialW < 768 ? 1.5 : 2));
    renderer.setSize(initialW, initialH, false);

    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv.envMap;

    const ambientLight = new THREE.AmbientLight(0xf6f9ff, 1.06);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
    keyLight.position.set(-5.0, 6.8, 7.5);

    const fillLight = new THREE.DirectionalLight(0xcfe0ff, 1.75);
    fillLight.position.set(5.5, -2.0, 5.5);

    const dynamicSweepLight = new THREE.PointLight(0xedf4ff, 2.35, 22, 1.35);
    dynamicSweepLight.position.set(-2.0, 1.5, 5.0);

    const activeAccentLight = new THREE.PointLight(0x3a7bf7, 0, 6, 1.6);
    activeAccentLight.position.set(0, 0, 2.5);

    scene.add(ambientLight, keyLight, fillLight, dynamicSweepLight, activeAccentLight);

    const materials = createHeroMaterials();
    const ribbons = createFlowingRibbons(materials, initialW < 768);
    scene.add(ribbons.group);

    const iconRuntimes: IconRuntime[] = HERO_DISCIPLINES.map((discipline) => {
      const group = createDisciplineIconMesh(discipline.id, materials);
      const [rx, ry, rz] = discipline.restingRotation;
      group.rotation.set(rx, ry, rz);
      const initialEntrance = reducedMotion ? 1 : 0.001;
      group.scale.setScalar(initialEntrance);
      scene.add(group);
      return {
        discipline,
        group,
        entrance: { value: initialEntrance },
        focusMix: 0,
        yieldMix: 0,
      };
    });

    const entranceTweens = reducedMotion
      ? null
      : gsap.to(
          iconRuntimes.map((r) => r.entrance),
          {
            value: 1,
            duration: 0.92,
            stagger: 0.085,
            delay: 0.16,
            ease: "back.out(1.4)",
          }
        );

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };
    const projVec = new THREE.Vector3();
    let currentHovered: DisciplineId | null = null;
    let isPointerInside = false;
    let lastCalloutKey = "";

    const sizeState = {
      width: initialW,
      height: initialH,
      aspect: initialW / Math.max(initialH, 1),
    };

    const updateSize = () => {
      const w = container.clientWidth || window.innerWidth || 1280;
      const h = container.clientHeight || 680;
      sizeState.width = w;
      sizeState.height = h;
      sizeState.aspect = w / Math.max(h, 1);
      camera.aspect = sizeState.aspect;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (reducedMotion) {
        renderFrame(0);
      }
    });
    resizeObserver.observe(container);

    const interactionSurface = container.parentElement ?? container;

    const updatePointerFromEvent = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(nx, ny);
      targetParallax.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetParallax.y = THREE.MathUtils.clamp(ny, -1, 1);
      isPointerInside = true;
    };

    const pickDisciplineAtNdc = (): DisciplineId | null => {
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        iconRuntimes.map((r) => r.group),
        true
      );
      if (hits.length === 0) return null;
      const hitId = hits[0].object.userData?.disciplineId as DisciplineId | undefined;
      return hitId ?? null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      lastPointerTypeRef.current = e.pointerType || "mouse";
      if (e.pointerType === "touch") return;
      updatePointerFromEvent(e.clientX, e.clientY);
    };

    const handlePointerDown = (e: PointerEvent) => {
      lastPointerTypeRef.current = e.pointerType || "mouse";
      if (e.target instanceof Element && e.target.closest("a, button, [data-hero-ui]")) {
        return;
      }
      updatePointerFromEvent(e.clientX, e.clientY);
      if (e.pointerType === "touch") {
        const hitId = pickDisciplineAtNdc();
        if (hitId) {
          tapToggleRef.current(hitId);
        } else if (activeIdRef.current !== null) {
          tapToggleRef.current(null);
        }
      }
    };

    const handlePointerLeave = () => {
      if (lastPointerTypeRef.current === "touch") return;
      isPointerInside = false;
      pointerNdc.set(99, 99);
      targetParallax.x = 0;
      targetParallax.y = 0;
      if (currentHovered !== null) {
        currentHovered = null;
        container.style.cursor = "";
        hoverLeaveRef.current();
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (lastPointerTypeRef.current === "touch") return;
      if (e.target instanceof Element && e.target.closest("a, button, [data-hero-ui]")) {
        return;
      }
      updatePointerFromEvent(e.clientX, e.clientY);
      const hitId = pickDisciplineAtNdc();
      if (hitId) {
        const found = HERO_DISCIPLINES.find((d) => d.id === hitId);
        if (found) {
          selectCbRef.current(found);
        }
      }
    };

    interactionSurface.addEventListener("pointermove", handlePointerMove, { passive: true });
    interactionSurface.addEventListener("pointerdown", handlePointerDown, { passive: true });
    interactionSurface.addEventListener("pointerleave", handlePointerLeave);
    interactionSurface.addEventListener("click", handleClick);

    const vFovRad = THREE.MathUtils.degToRad(camera.fov);
    const halfTan = Math.tan(vFovRad / 2);

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const renderFrame = (elapsed: number) => {
      currentParallax.x += (targetParallax.x - currentParallax.x) * 0.055;
      currentParallax.y += (targetParallax.y - currentParallax.y) * 0.055;

      const scrollShiftY = -scrollRef.current * 0.65;
      camera.position.x = currentParallax.x * 0.28;
      camera.position.y = currentParallax.y * 0.18 + scrollShiftY;
      camera.lookAt(0, scrollShiftY * 0.35, 0);

      dynamicSweepLight.position.x =
        Math.sin(elapsed * 0.38) * 3.8 + currentParallax.x * 2.0;
      dynamicSweepLight.position.y =
        Math.cos(elapsed * 0.31) * 1.9 + currentParallax.y * 1.2;

      ribbons.update(elapsed, currentParallax.x, currentParallax.y);

      const focusedId = activeIdRef.current;
      const viewportW = typeof window !== "undefined" ? window.innerWidth : sizeState.width;
      let projectedCallout: ProjectedIconCallout | null = null;
      let focusedIntensity = 0;

      for (const runtime of iconRuntimes) {
        const { anchor, scaleAdjust } = getBreakpointAnchor(
          runtime.discipline,
          viewportW
        );

        const isFocused = focusedId === runtime.discipline.id;
        const shouldYield = focusedId !== null && !isFocused;

        runtime.focusMix += ((isFocused ? 1 : 0) - runtime.focusMix) * 0.12;
        runtime.yieldMix += ((shouldYield ? 1 : 0) - runtime.yieldMix) * 0.1;

        const orbitDamp = 1 - runtime.focusMix * 0.78;
        const orbitU = reducedMotion
          ? 0
          : Math.sin(elapsed * anchor.freqU + anchor.phase) * anchor.orbitU * orbitDamp;
        const orbitV = reducedMotion
          ? 0
          : Math.cos(elapsed * anchor.freqV + anchor.phase * 1.31) * anchor.orbitV * orbitDamp;
        const orbitZ = reducedMotion
          ? 0
          : Math.sin(elapsed * anchor.freqZ + anchor.phase * 0.77) * anchor.orbitZ * orbitDamp;

        const isDesktop = viewportW >= 1024;
        const yieldPushU = isDesktop
          ? Math.sign(anchor.u === 0 ? -0.1 : anchor.u) * 0.03 * runtime.yieldMix
          : 0;
        const yieldPushV = isDesktop
          ? Math.sign(anchor.v === 0 ? 0.1 : anchor.v) * 0.022 * runtime.yieldMix
          : 0;

        // Hovered/active object moves decisively forward in 3D depth (+1.15)
        const worldZ =
          anchor.z + orbitZ + runtime.focusMix * 1.15 - runtime.yieldMix * 0.45;
        const depth = camera.position.z - worldZ;
        const frustumH = 2 * halfTan * depth;
        const frustumW = frustumH * sizeState.aspect;

        const worldX =
          (anchor.u + orbitU + yieldPushU) * frustumW +
          currentParallax.x * anchor.parallaxFactor * 0.2;
        const worldY =
          (anchor.v + orbitV + yieldPushV) * frustumH +
          currentParallax.y * anchor.parallaxFactor * 0.15;

        runtime.group.position.set(worldX, worldY, worldZ);

        const targetScale =
          anchor.scale *
          scaleAdjust *
          runtime.entrance.value *
          (1 + runtime.focusMix * 0.24 - runtime.yieldMix * 0.12);
        runtime.group.scale.setScalar(targetScale);

        const [rx, ry, rz] = runtime.discipline.restingRotation;
        if (!reducedMotion) {
          const gentleRotY =
            ry + runtime.discipline.rotDir * Math.sin(elapsed * 0.52 + anchor.phase) * 0.16;
          const gentleRotX =
            rx + runtime.discipline.rotDir * Math.cos(elapsed * 0.44 + anchor.phase) * 0.1;
          runtime.group.rotation.y =
            THREE.MathUtils.lerp(gentleRotY, ry * 0.2, runtime.focusMix) +
            currentParallax.x * 0.14;
          runtime.group.rotation.x =
            THREE.MathUtils.lerp(gentleRotX, rx * 0.2, runtime.focusMix) -
            currentParallax.y * 0.11;
          runtime.group.rotation.z = rz;
        }

        if (isFocused) {
          focusedIntensity = Math.max(focusedIntensity, runtime.focusMix);
          activeAccentLight.position.set(worldX, worldY + 0.35, worldZ + 1.6);

          projVec.copy(runtime.group.position).project(camera);
          const screenX = (projVec.x * 0.5 + 0.5) * sizeState.width;
          const screenY = (-projVec.y * 0.5 + 0.5) * sizeState.height;
          projectedCallout = {
            discipline: runtime.discipline,
            x: screenX,
            y: screenY,
            width: sizeState.width,
            height: sizeState.height,
          };
        }
      }

      activeAccentLight.intensity = focusedIntensity * 2.1;

      if (isPointerInside && !reducedMotion && lastPointerTypeRef.current !== "touch") {
        const hitId = pickDisciplineAtNdc();
        if (hitId !== currentHovered) {
          currentHovered = hitId;
          container.style.cursor = hitId ? "pointer" : "";
          if (hitId) {
            hoverEnterRef.current(hitId);
          } else {
            hoverLeaveRef.current();
          }
        }
      }

      if (projectedCallout) {
        const key = `${projectedCallout.discipline.id}:${Math.round(projectedCallout.x / 4)}:${Math.round(projectedCallout.y / 4)}`;
        if (key !== lastCalloutKey) {
          lastCalloutKey = key;
          calloutCbRef.current(projectedCallout);
        }
      } else if (lastCalloutKey !== "") {
        lastCalloutKey = "";
        calloutCbRef.current(null);
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      const tick = (now: number) => {
        rafId = window.requestAnimationFrame(tick);
        if (!isVisible) return;
        const elapsed = (now - startTime) * 0.001;
        renderFrame(elapsed);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      entranceTweens?.kill();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      interactionSurface.removeEventListener("pointermove", handlePointerMove);
      interactionSurface.removeEventListener("pointerdown", handlePointerDown);
      interactionSurface.removeEventListener("pointerleave", handlePointerLeave);
      interactionSurface.removeEventListener("click", handleClick);
      container.style.cursor = "";

      disposeObject3DTree(ribbons.group);
      for (const r of iconRuntimes) {
        disposeObject3DTree(r.group);
      }
      materials.dispose();
      studioEnv.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (webglFallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-fallback-ribbon-a" />
        <div className="hero-fallback-ribbon-b" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className="pointer-events-auto absolute inset-0 z-10 overflow-hidden"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  );
}
