"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const MAX_PULL = 40; // how far the cord can be dragged down (px)
const THRESHOLD = 28; // how far you must pull to toggle (px)
const HIDDEN_TOP = 190; // part of the rope kept above the screen edge (px)

export default function PullCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [kicked, setKicked] = useState(false);

  const startY = useRef(0);
  const maxMoved = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  const toggle = () => setTheme(isDark ? "light" : "dark");

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startY.current = e.clientY;
    maxMoved.current = 0;
    setKicked(false);
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const delta = e.clientY - startY.current;
    maxMoved.current = Math.max(maxMoved.current, Math.abs(delta));
    setPull(Math.min(Math.max(delta, 0), MAX_PULL));
  };

  const onPointerUp = () => {
    if (!dragging) return;
    const wasTap = maxMoved.current < 4;
    if (pull >= THRESHOLD || wasTap) toggle();
    setDragging(false);
    setPull(0);
    setKicked(true);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
      setKicked(false);
      requestAnimationFrame(() => setKicked(true));
    }
  };

  return (
    <div
      className="absolute right-8 z-40 hidden lg:block"
      style={{ top: -HIDDEN_TOP }}
    >
      {/* Outer layer: moves down while you pull, springs back on release */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Pull to switch theme"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className={`select-none outline-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          touchAction: "none",
          transform: `translateY(${pull}px)`,
          transition: dragging
            ? "none"
            : "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {/* Inner layer: the pendulum swing */}
        <div
          className={dragging ? "" : kicked ? "cord-kick" : "cord-idle"}
          onAnimationEnd={() => setKicked(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={isDark ? "/cord-dark.png" : "/cord-dark.png"}
            alt=""
            draggable={false}
            className="pointer-events-none h-82.5 w-auto"
          />
        </div>
      </div>
    </div>
  );
}