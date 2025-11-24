"use client";

import { useMemo, useRef } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { DesignSVG, allDesigns } from '@/components/DesignRenderer';
import { Exporter } from '@/components/Exporter';

export default function DesignDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id as any;
  const meta = useMemo(() => allDesigns.find((d) => d.id === id), [id]);

  const svgRef = useRef<SVGSVGElement | null>(null);

  if (!meta) return notFound();

  return (
    <>
      <header className="header">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, paddingBottom: 14 }}>
          <div className="brand">
            <span style={{ width: 10, height: 10, borderRadius: 999, background: 'linear-gradient(90deg, #FF9933, #138808)' }} />
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Indian Army Shadow Art</Link>
          </div>
          <Link className="button secondary" href="/">Back</Link>
        </div>
      </header>

      <main className="container" style={{ display: 'grid', gap: 18, paddingTop: 20 }}>
        <div style={{ display: 'grid', gap: 6 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(22px, 3.5vw, 36px)' }}>{meta.title}</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>{meta.description}</p>
        </div>

        <section className="card">
          <div className="card-inner">
            <div className="preview" style={{ padding: 14 }}>
              <div style={{ width: '100%', display: 'grid', placeItems: 'center' }}>
                <DesignSVG ref={svgRef} id={meta.id as any} width={960} height={600} />
              </div>
            </div>
            <div className="meta">
              <Exporter svgRef={svgRef} fileBase={meta.id} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
          ? Indian Army Shadow Art
        </div>
      </footer>
    </>
  );
}
