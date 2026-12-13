import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { PointerEvent } from "react";
import { geoGraticule10, geoOrthographic, geoPath, geoDistance } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/land-110m.json";

import { computers } from "../../data/quantumComputers";

const topology = world as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land) as FeatureCollection<Geometry>;

export function QuantumGlobe() {
  const { t } = useTranslation("news");
  const [rotation, setRotation] = useState<[number, number]>([70, -20]);
  const [selected, setSelected] = useState<number | null>(null);
  const drag = useRef<{ x: number; y: number; time: number; vx: number; vy: number } | null>(null);
  const frame = useRef(0);
  const stop = () => cancelAnimationFrame(frame.current);

  useEffect(() => () => stop(), []);
  const startDrag = (event: PointerEvent<SVGCircleElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    stop();
    drag.current = { x: event.clientX, y: event.clientY, time: performance.now(), vx: 0, vy: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<SVGCircleElement>) => {
    const current = drag.current;
    if (!current) return;
    const now = performance.now();
    const elapsed = Math.max(1, now - current.time);
    const dx = (event.clientX - current.x) * 0.5;
    const dy = (current.y - event.clientY) * 0.5;
    current.vx = Math.max(-1, Math.min(1, dx / elapsed));
    current.vy = Math.max(-1, Math.min(1, dy / elapsed));
    current.x = event.clientX;
    current.y = event.clientY;
    current.time = now;
    setRotation(([lon, lat]) => [lon + dx, Math.max(-80, Math.min(80, lat + dy))]);
  };

  const finishDrag = (continueMoving: boolean) => {
    const current = drag.current;
    drag.current = null;
    if (!current || !continueMoving || performance.now() - current.time > 100 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let { vx, vy } = current;
    let previous = performance.now();
    const animate = (now: number) => {
      const elapsed = Math.min(now - previous, 32);
      previous = now;
      setRotation(([lon, lat]) => [lon + vx * elapsed, Math.max(-80, Math.min(80, lat + vy * elapsed))]);
      const friction = Math.exp(-elapsed / 350);
      vx *= friction;
      vy *= friction;
      if (Math.hypot(vx, vy) > 0.005) frame.current = requestAnimationFrame(animate);
    };
    frame.current = requestAnimationFrame(animate);
  };

  const projection = geoOrthographic().translate([180, 180]).scale(155).rotate(rotation).clipAngle(90);
  const path = geoPath(projection);
  const center: [number, number] = [-rotation[0], -rotation[1]];

  const show = (index: number) => {
    stop();
    setSelected(index);
    const coordinates = computers[index].coordinates;
    if (!coordinates) return;
    const [lon, lat] = coordinates;
    const [startLon, startLat] = rotation;
    const deltaLon = ((-lon - startLon + 180) % 360 + 360) % 360 - 180;
    const targetLat = Math.max(-80, Math.min(80, -lat));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRotation([startLon + deltaLon, targetLat]);
      return;
    }
    let start: number | undefined;
    const animate = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / 900, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setRotation([startLon + deltaLon * eased, startLat + (targetLat - startLat) * eased]);
      if (progress < 1) frame.current = requestAnimationFrame(animate);
    };
    frame.current = requestAnimationFrame(animate);
  };

  return (
    <div className="flex flex-col items-center gap-6 lg:flex-row">
      <svg viewBox="0 0 360 360" className="w-full max-w-[360px] shrink-0 touch-none cursor-grab active:cursor-grabbing" role="img" aria-label={t("globeLabel")}>
        <circle cx="180" cy="180" r="155" fill="#160d32" stroke="#a52c60" strokeWidth="2" />
        <path d={path(geoGraticule10()) ?? ""} fill="none" stroke="#ffffff" strokeOpacity=".14" strokeWidth=".7" />
        <path d={path(land) ?? ""} fill="#522365" stroke="#c75a7d" strokeWidth=".6" />
        <circle
          cx="180" cy="180" r="155" fill="transparent"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={() => finishDrag(true)}
          onPointerCancel={() => finishDrag(false)}
          onLostPointerCapture={() => finishDrag(false)}
        />
        {computers.map((computer, index) => {
          if (!computer.coordinates) return null;
          if (geoDistance(center, computer.coordinates) >= Math.PI / 2) return null;
          const point = projection(computer.coordinates);
          if (!point) return null;
          return (
            <g key={computer.id} onClick={() => show(index)} className="cursor-pointer">
              <circle cx={point[0]} cy={point[1]} r="13" fill="transparent" />
              <circle cx={point[0]} cy={point[1]} r="5" fill="#fcffa4" stroke="#ed6925" strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      <div className="max-w-xl space-y-4">
        <div className="flex flex-wrap gap-2">
          {computers.map((computer, index) => (
            <button
              key={computer.id}
              type="button"
              onClick={() => show(index)}
              aria-pressed={selected === index}
              className="rounded-md border border-white/30 px-3 py-2 hover:border-white focus-visible:outline-2 focus-visible:outline-white aria-pressed:border-[var(--amarelo-claro)]"
            >
              {computer.name}
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className="rounded-lg border border-white/20 bg-black/50 p-5">
            <h3 className="text-xl font-semibold">{computers[selected].name}</h3>
            <p className="mt-1 text-white/70">{t(`computers.${computers[selected].id}.location`)}</p>
            <p className="mt-3">{t(`computers.${computers[selected].id}.description`)}</p>
            <a className="mt-3 inline-block underline" href={computers[selected].source} target="_blank" rel="noopener noreferrer">
              {t("source")}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
