
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, CalendarDays } from 'lucide-react';

import { cruises } from '../data/cruises';
import { departures, getDateString } from '../data/departures';

export default function CruisePage() {
  const { cruiseId } = useParams();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState(getDateString());
  const [selectedDepartureId, setSelectedDepartureId] =
    useState<string | null>(null);

  const cruise = cruises.find(
    (item) => String(item.id) === cruiseId
  );

  if (!cruise) {
    return (
      <main className="inner-page">
        <h1>Круиз не найден</h1>
        <button
          className="primary-button"
          onClick={() => navigate('/')}
        >
          Вернуться в каталог
        </button>
      </main>
    );
  }

  const availableDepartures = departures
    .filter(
      (item) =>
        String(item.cruiseId) === String(cruise.id) &&
        item.date === selectedDate
    )
    .sort((a, b) => a.time.localeCompare(b.time));

  const selectedDeparture = availableDepartures.find(
    (item) => item.id === selectedDepartureId
  );

  function changeDate(date: string) {
    setSelectedDate(date);
    setSelectedDepartureId(null);
  }

  return (
    <main className="inner-page cruise-detail-page">
      <button
        className="back-button"
        onClick={() => navigate('/')}
      >
        <ArrowLeft size={20} />
        Все круизы
      </button>

      <img
        className="cruise-detail-image"
        src={`${import.meta.env.BASE_URL}${cruise.image}`}
        alt={cruise.title}
      />

      <div className="cruise-detail-content">
        <h1>{cruise.title}</h1>

        <div className="cruise-detail-duration">
          <Clock size={17} />
          {cruise.duration}
        </div>

        <p className="cruise-detail-description">
          {cruise.description}
        </p>

        <section className="booking-section">
          <h2>Выберите дату</h2>

          <div className="quick-dates">
            <button
              className={`date-button ${
                selectedDate === getDateString() ? 'active' : ''
              }`}
              onClick={() => changeDate(getDateString())}
            >
              Сегодня
            </button>

            <button
              className={`date-button ${
                selectedDate === getDateString(1) ? 'active' : ''
              }`}
              onClick={() => changeDate(getDateString(1))}
            >
              Завтра
            </button>

            <button
              className={`date-button ${
                selectedDate === getDateString(2) ? 'active' : ''
              }`}
              onClick={() => changeDate(getDateString(2))}
            >
              {new Date(`${getDateString(2)}T12:00:00`)
                .toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'short',
                })}
            </button>
          </div>

          <div className="schedule-input">
            <CalendarDays size={19} />

            <input
              type="date"
              aria-label="Дата круиза"
              value={selectedDate}
              min={getDateString()}
              max={getDateString(29)}
              onChange={(event) => {
                if (event.target.value) {
                  changeDate(event.target.value);
                }
              }}
            />
          </div>
        </section>

        <section className="booking-section">
          <h2>Время отправления</h2>

          {availableDepartures.length === 0 ? (
            <div className="booking-empty">
              На выбранную дату нет отправлений.
              Попробуйте выбрать другую дату.
            </div>
          ) : (
            <div className="departure-time-grid">
              {availableDepartures.map((departure) => (
                <button
                  key={departure.id}
                  disabled={departure.availableSeats === 0}
                  className={`departure-time-option ${
                    selectedDepartureId === departure.id
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() =>
                    setSelectedDepartureId(departure.id)
                  }
                >
                  <strong>{departure.time}</strong>

                  <span>
                    {departure.availableSeats === 0
                      ? 'Нет мест'
                      : `от ${departure.price.toLocaleString('ru-RU')} ₽`}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {selectedDeparture && (
          <section className="booking-section">
            <h2>Причал отправления</h2>

            <div className="booking-pier">
              <MapPin size={22} />

              <div>
                <strong>{selectedDeparture.pier}</strong>
                <p>{selectedDeparture.address}</p>
              </div>
            </div>

            {selectedDeparture.availableSeats <= 10 && (
              <p className="booking-few-seats">
                Осталось мест: {selectedDeparture.availableSeats}
              </p>
            )}
          </section>
        )}

        <div className="booking-summary">
          <div>
            <span>Стоимость билета</span>

            <strong>
              от {(selectedDeparture?.price ?? cruise.priceFrom)
                .toLocaleString('ru-RU')} ₽
            </strong>
          </div>

          <button
            className="primary-button"
            disabled={!selectedDeparture}
            onClick={() =>
              navigate(`/booking/${selectedDepartureId}`)
            }
          >
            Выбрать билеты
          </button>
        </div>
      </div>
    </main>
  );
}
