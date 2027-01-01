import { KpiBentoCard } from '../../components/KpiBentoCard';

export function HomePage() {
  return (
    <section>
      <p className="eyebrow">Overview</p>
      <h2>Workspace overview</h2>
      <div className="bento-grid">
        <div className="bento-span-4"><KpiBentoCard label="Sales this month" value="£18,420" note="Demo data" /></div>
        <div className="bento-span-4"><KpiBentoCard label="Open orders" value="24" note="Demo data" /></div>
        <div className="bento-span-4"><KpiBentoCard label="Stock alerts" value="6" note="Demo data" /></div>
      </div>
    </section>
  );
}
