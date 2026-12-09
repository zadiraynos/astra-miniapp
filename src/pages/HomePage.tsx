
import { useState } from 'react';
import { cruises } from '../data/cruises';
import CruiseCard from '../components/CruiseCard';
import CategoryFilter from '../components/CategoryFilter';
import type { Category } from '../components/CategoryFilter';

export default function HomePage() {
  const [category, setCategory] = useState<Category>('all');

  const filteredCruises =
    category === 'all'
      ? cruises
      : cruises.filter((cruise) => cruise.category === category);

  return (
    <main className="home-page">
      <section className="welcome">
        <span className="eyebrow">САНКТ-ПЕТЕРБУРГ</span>
        <h1>Петербург с воды</h1>
        <p>Выберите своё путешествие</p>
      </section>

      <CategoryFilter
        active={category}
        onChange={setCategory}
      />

      <section className="catalog">
        <div className="section-heading">
          <h2>Водные прогулки</h2>
          <span>{filteredCruises.length} вариантов</span>
        </div>

        <div className="cruise-grid">
          {filteredCruises.map((cruise) => (
            <CruiseCard key={cruise.id} cruise={cruise} />
          ))}
        </div>
      </section>
    </main>
  );
}
