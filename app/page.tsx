import { Gallery } from '@/components/Gallery';

export default function Page() {
  return (
    <>
      <header className="header">
        <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
          <div className="brand">
            <span style={{ width: 10, height: 10, borderRadius: 999, background: 'linear-gradient(90deg, #FF9933, #138808)' }} />
            <span>Indian Army Shadow Art</span>
            <span className="badge">Shadow-themed ? Vector ? Exportable</span>
          </div>
        </div>
      </header>
      <main>
        <section className="container hero">
          <h1>Shadow-themed Indian Army designs</h1>
          <p>High-contrast vector scenes and abstracts inspired by the Indian Army. Open any design to export as PNG or SVG.</p>
        </section>
        <Gallery />
      </main>
      <footer className="footer">
        <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
          Built with Next.js ? All shapes are programmatic SVG ? Respect and salute to the Indian Army.
        </div>
      </footer>
    </>
  );
}
