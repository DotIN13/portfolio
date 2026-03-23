"use client";

import React, { useEffect, useRef, useId } from "react";
import mermaid from "mermaid";

export default function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Generate a stable unique ID for the SVG to prevent DOM conflicts during concurrent rendering
  const reactId = useId().replace(/:/g, "");
  const id = `mermaid-svg-${reactId}`;

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "default",
      fontFamily: "inherit",
    });

    if (ref.current && chart) {
      const pre = ref.current.closest('pre');
      if (pre) {
        pre.style.backgroundColor = '#f5f5f5';
        pre.style.padding = '0';
        pre.style.margin = '0';
      }

      mermaid.render(id, chart).then(({ svg }) => {
        if (ref.current) {
          ref.current.innerHTML = svg;
        }
      }).catch((e) => {
        console.error("Mermaid parsing error:", e);
      });
    }
  }, [chart, id]);

  // Using a class other than '.mermaid' prevents global mermaid auto-init from mutating the DOM before hydration
  return <div ref={ref} className="mermaid-container flex justify-center my-8 w-full" />;
}
