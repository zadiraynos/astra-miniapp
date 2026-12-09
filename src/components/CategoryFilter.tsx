
import type { CruiseCategory } from '../types/cruise';

export type Category = CruiseCategory | 'all';

const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'rivers', label: 'Реки и каналы' },
  { id: 'day', label: 'Дневные' },
  { id: 'bridges', label: 'Ночные мосты' },
  { id: 'dinner', label: 'С ужином' },
  { id: 'meteor', label: 'Метеоры' },
  { id: 'winter', label: 'Зимние' },
];

interface Props {
  active: Category;
  onChange: (category: Category) => void;
}

export default function CategoryFilter({
  active,
  onChange,
}: Props) {
  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category.id}
          className={`category-button ${
            active === category.id ? 'active' : ''
          }`}
          onClick={() => onChange(category.id)}
          aria-pressed={active === category.id}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
