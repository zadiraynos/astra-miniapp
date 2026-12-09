
import { Clock, MapPin, ChevronRight } from 'lucide-react';
import type { Departure } from '../types/departure';
import { cruises } from '../data/cruises';
import { useNavigate } from 'react-router-dom';

interface Props {
  departure: Departure;
}

export default function DepartureCard({ departure }: Props) {
    const navigate = useNavigate();
    const cruise = cruises.find(
    (item) => item.id === departure.cruiseId
  );

  if (!cruise) return null;

  const soldOut = departure.availableSeats === 0;
  const fewSeats =
    departure.availableSeats > 0 &&
    departure.availableSeats <= 10;

  return (
    <article className="departure-card">
      <div className="departure-top">
        <div className="departure-time">
          {departure.time}
        </div>

        <div className="departure-info">
          <h3>{cruise.title}</h3>

          <div className="departure-meta">
            <MapPin size={14} />
            <span>{departure.pier}</span>
          </div>

          <div className="departure-meta">
            <Clock size={14} />
            <span>{cruise.duration}</span>
          </div>
        </div>

        <img
          className="departure-thumbnail"
          src={`${import.meta.env.BASE_URL}${cruise.image}`}
          alt={cruise.title}
          loading="lazy"
        />
      </div>

      <div className="departure-footer">
        <div>
          <div className="departure-price">
            от {departure.price.toLocaleString('ru-RU')} ₽
          </div>

          <div
            className={`seat-status ${
              soldOut ? 'sold-out' : fewSeats ? 'few' : 'available'
            }`}
          >
            {soldOut
              ? 'Нет мест'
              : fewSeats
                ? `Осталось мест: ${departure.availableSeats}`
                : 'Есть свободные места'}
          </div>
        </div>

        <button
          className="primary-button"
          disabled={soldOut}
          onClick={() => navigate(`/booking/${departure.id}`)}
        >
          {soldOut ? 'Продано' : 'Выбрать билет'}
          {!soldOut && <ChevronRight size={16} />}
        </button>
      </div>
    </article>
  );
}
