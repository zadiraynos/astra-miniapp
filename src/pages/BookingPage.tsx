
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarDays, MapPin, Info } from 'lucide-react';

import { departures } from '../data/departures';
import { cruises } from '../data/cruises';
import { getTariffs } from '../data/tariffs';

import TicketCounter from '../components/TicketCounter';

export default function BookingPage() {
  const { departureId } = useParams();

  return (
    <BookingContent
      key={departureId}
      departureId={departureId}
    />
  );
}

function BookingContent({
  departureId,
}: {
  departureId?: string;
}) {
  const navigate = useNavigate();

  const [counts, setCounts] = useState<Record<string, number>>({
    adult: 1,
    child: 0,
    benefit: 0,
  });

  const [showConditions, setShowConditions] = useState(false);

  const departure = departures.find(
    (item) => item.id === departureId
  );

  const cruise = cruises.find(
    (item) => String(item.id) === String(departure?.cruiseId)
  );

  if (!departure || !cruise || departure.availableSeats === 0) {
    return (
      <main className="inner-page">
        <h1>Рейс недоступен</h1>

        <button
          className="primary-button"
          onClick={() => navigate('/schedule')}
        >
          К расписанию
        </button>
      </main>
    );
  }

  const tariffs = getTariffs(departure.price);
  const maxTickets = departure.availableSeats;

  const totalTickets = tariffs.reduce(
    (sum, tariff) => sum + (counts[tariff.id] ?? 0),
    0
  );

  const totalPrice = tariffs.reduce(
    (sum, tariff) =>
      sum + tariff.price * (counts[tariff.id] ?? 0),
    0
  );

  function changeCount(id: string, delta: number) {
    setCounts((previous) => {
      const currentTotal = Object.values(previous)
        .reduce((sum, count) => sum + count, 0);

      if (delta > 0 && currentTotal >= maxTickets) {
        return previous;
      }

      return {
        ...previous,
        [id]: Math.max(0, (previous[id] ?? 0) + delta),
      };
    });
  }

  return (
    <main className="inner-page booking-page">
      <button
        className="back-button"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={20} />
        Назад
      </button>

      <h1>Выбор билетов</h1>

      <div className="compact-order-card">
        <img
          className="compact-order-image"
          src={`${import.meta.env.BASE_URL}${cruise.image}`}
          alt={cruise.title}
        />

        <div className="compact-order-info">
          <h2>{cruise.title}</h2>

          <div className="departure-meta">
            <CalendarDays size={15} />

            <span>
              {new Date(`${departure.date}T12:00:00`)
                .toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                })}
              {' · '}
              {departure.time}
            </span>
          </div>

          <div className="departure-meta">
            <MapPin size={15} />
            <span>{departure.pier}</span>
          </div>
        </div>
      </div>

      <section className="booking-section">
        <h2>Количество билетов</h2>

        <div className="ticket-tariffs-card">
          {tariffs.map((tariff) => (
            <TicketCounter
              key={tariff.id}
              tariff={tariff}
              count={counts[tariff.id] ?? 0}
              canAdd={totalTickets < maxTickets}
              onIncrease={() => changeCount(tariff.id, 1)}
              onDecrease={() => changeCount(tariff.id, -1)}
            />
          ))}
        </div>

        {departure.availableSeats <= 10 && (
          <p className="booking-few-seats">
            Доступно мест: {departure.availableSeats}
          </p>
        )}

        {totalTickets >= maxTickets && (
          <p className="booking-few-seats">
            Вы выбрали все доступные места.
          </p>
        )}

        <button
          className="tariff-conditions-button"
          onClick={() => setShowConditions(!showConditions)}
          aria-expanded={showConditions}
        >
          <Info size={17} />
          Условия применения тарифов
        </button>

        {showConditions && (
          <div className="tariff-conditions">
            <p>
              Условия детского и льготного тарифов
              будут указаны для конкретного рейса.
            </p>
          </div>
        )}
      </section>

      <div className="checkout-summary">
        <div className="checkout-summary-row">
          <span>Количество билетов</span>
          <strong>{totalTickets}</strong>
        </div>

        <div className="checkout-summary-row checkout-total">
          <strong>Итого</strong>

          <strong>
            {totalPrice.toLocaleString('ru-RU')} ₽
          </strong>
        </div>


        <button
          className="primary-button checkout-button"
          disabled={totalTickets === 0}
          onClick={() => {
            navigate(`/checkout/${departure.id}`, {
              state: {
                counts,
              },
            });
          }}
        >
          Продолжить
        </button>

      </div>
    </main>
  );
}
