"use client";

import type { HTMLAttributes, ReactNode } from "react";

interface GlowCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function GlowCard({
  children,
  className = "",
  onPointerMove,
  ...rest
}: GlowCardProps) {
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <div
      onPointerMove={handleMove}
      className={`glow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
