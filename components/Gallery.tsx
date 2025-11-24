"use client";

import Link from 'next/link';
import React, { useRef } from 'react';
import { DesignSVG, allDesigns } from './DesignRenderer';

export function Gallery() {
  return (
    <div className="grid container" style={{ paddingTop: 16 }}>
      {allDesigns.map((d) => (
        <article key={d.id} className="card">
          <div className="card-inner">
            <div className="preview" style={{ padding: 12 }}>
              <div style={{ width: '100%', aspectRatio: '16/10', display: 'grid', placeItems: 'center' }}>
                <DesignSVG id={d.id as any} width={640} height={400} className="preview-svg" />
              </div>
            </div>
            <div className="meta">
              <h3>{d.title}</h3>
              <p>{d.description}</p>
              <div className="actions">
                <Link className="button" href={`/design/${d.id}`}>Open design</Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
