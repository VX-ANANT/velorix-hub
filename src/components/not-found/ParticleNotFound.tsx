"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { createField } from "./field";

export interface ParticleNotFoundProps {
  code?: string;
  title?: string;
  message?: string;
  homeHref?: string;
  homeLabel?: string;
  secondary?: ReactNode;
  extra?: ReactNode;
  accent?: string;
  theme?: "dark" | "light";
  density?: number;
  particleSize?: number;
  depth?: number;
  tilt?: number;
  drift?: number;
  dissolve?: number;
  cursorForce?: number;
  cursorRadius?: number;
  intro?: boolean;
  fontFamily?: string;
  fontWeight?: number;
  thickness?: number;
  className?: string;
}

const ParticleNotFound = ({
  code = "404",
  title = "Page not found",
  message = "This page doesn't exist or has moved.",
  homeHref = "/",
  homeLabel = "Back to home",
  secondary,
  extra,
  accent = "#ee2b4b",
  theme = "dark",
  density = 1,
  particleSize = 1,
  depth = 1,
  tilt = 1,
  drift = 1,
  dissolve = 0.8,
  cursorForce = 1,
  cursorRadius = 1,
  intro = true,
  fontFamily = "'GFF Devanagari', 'Inter', 'Helvetica Neue', Arial, sans-serif",
  fontWeight = 500,
  thickness = 1,
  className = "",
}: ParticleNotFoundProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    let active = true;
    const field = createField(canvas, root, {
      code,
      accent,
      theme,
      density,
      particleSize,
      depth,
      tilt,
      drift,
      dissolve,
      cursorForce,
      cursorRadius,
      intro,
      fontFamily,
      fontWeight,
      thickness,
    });
    queueMicrotask(() => {
      if (active) setPlain(!field);
    });
    return () => {
      active = false;
      field?.dispose();
    };
  }, [
    code,
    accent,
    theme,
    density,
    particleSize,
    depth,
    tilt,
    drift,
    dissolve,
    cursorForce,
    cursorRadius,
    intro,
    fontFamily,
    fontWeight,
    thickness,
  ]);

  return (
    <div
      ref={rootRef}
      className={`not-found not-found--${theme}${intro ? " not-found--intro" : ""}${plain ? " is-plain" : ""} ${className}`.trim()}
      style={{ "--nf-accent": accent } as CSSProperties}
    >
      <canvas ref={canvasRef} className="not-found__field" aria-hidden="true" />
      <span className="not-found__code">{code}</span>
      <div className="not-found__copy">
        <h1 className="not-found__title">{title}</h1>
        <p className="not-found__message">{message}</p>
        <div className="not-found__actions">
          <a className="not-found__home" href={homeHref}>
            {homeLabel}
          </a>
          {secondary}
        </div>
        {extra}
      </div>
    </div>
  );
};

export default ParticleNotFound;
