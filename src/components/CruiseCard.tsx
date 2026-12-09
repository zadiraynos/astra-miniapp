
import { Clock, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Cruise } from '../types/cruise';

interface Props {
  cruise: Cruise;
}

export default function CruiseCard({ cruise }: Props) {
    const navigate = useNavigate();
  return (
    <article className="cruise-card">
      <div className="cruise-image">
        <img
          src={`${import.meta.env.BASE_URL}${cruise.image}`}
          alt={cruise.title}
          loading="lazy"
        />

        {cruise.category === 'winter' && (
          <span className="season-label">Зимний сезон</span>
        )}
      </div>

      <div className="cruise-content">
        <h3>{cruise.title}</h3>
        <p>{cruise.description}</p>

        <div className="cruise-duration">
          <Clock size={15} />
          {cruise.duration}
        </div>

        <div className="cruise-footer">
          <div className="cruise-price">
            от {cruise.priceFrom.toLocaleString('ru-RU')} ₽
          </div>

          <button 
           className="primary-button"
           onClick={() => navigate(`/cruise/${cruise.id}`)}
           >
            Выбрать рейс
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
