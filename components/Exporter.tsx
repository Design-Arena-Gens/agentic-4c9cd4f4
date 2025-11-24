"use client";

import React, { useCallback, useRef } from 'react';

function inlineStylesAndDefs(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  // Ensure width/height attributes are present
  const w = svg.viewBox.baseVal?.width || svg.width.baseVal.value || 800;
  const h = svg.viewBox.baseVal?.height || svg.height.baseVal.value || 500;
  clone.setAttribute('width', String(w));
  clone.setAttribute('height', String(h));
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return new XMLSerializer().serializeToString(clone);
}

async function svgStringToPngDataUrl(svgString: string, width: number, height: number): Promise<string> {
  const img = new Image();
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported');
    ctx.fillStyle = '#0b0f14';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function Exporter({ svgRef, fileBase }: { svgRef: React.RefObject<SVGSVGElement>; fileBase: string }) {
  const busyRef = useRef(false);

  const handleDownloadSVG = useCallback(() => {
    if (!svgRef.current || busyRef.current) return;
    const svgString = inlineStylesAndDefs(svgRef.current);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${fileBase}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, [svgRef, fileBase]);

  const handleDownloadPNG = useCallback(async () => {
    if (!svgRef.current || busyRef.current) return;
    busyRef.current = true;
    try {
      const vb = svgRef.current.viewBox.baseVal;
      const width = vb?.width || svgRef.current.width.baseVal.value || 800;
      const height = vb?.height || svgRef.current.height.baseVal.value || 500;
      const svgString = inlineStylesAndDefs(svgRef.current);
      const dataUrl = await svgStringToPngDataUrl(svgString, width, height);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${fileBase}.png`;
      a.click();
    } finally {
      busyRef.current = false;
    }
  }, [svgRef, fileBase]);

  return (
    <div className="actions">
      <button className="button" onClick={handleDownloadPNG} aria-label="Download PNG">
        <span>Download PNG</span>
      </button>
      <button className="button secondary" onClick={handleDownloadSVG} aria-label="Download SVG">
        <span>Download SVG</span>
      </button>
    </div>
  );
}
