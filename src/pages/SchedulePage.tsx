
import { useState } from 'react';
import { CalendarDays, MapPin, Ship } from 'lucide-react';

import { departures, getDateString } from '../data/departures';
import { cruises } from '../data/cruises';

import DepartureCard from '../components/DepartureCard';
import CategoryFilter from '../components/CategoryFilter';
import type { Category } from '../components/CategoryFilter';

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState(getDateString());
  const [category, setCategory] = useState<Category>('all');
  const [pier, setPier] = useState('all');
  const [availableOnly, setAvailableOnly] = useState(false);

  const piers = [...new Set(departures.map((item) => item.pier))];

  const filteredDepartures = departures
    .filter((departure) => {
      const cruise = cruises.find(
        (item) => item.id === departure.cruiseId
      );

      return (
        departure.date === selectedDate &&
        (category === 'all' || cruise?.category === category) &&
        (pier === 'all' || departure.pier === pier) &&
        (!availableOnly || departure.availableSeats > 0)
      );
    })
    .sort((a, b) => a.time.localeCompare(b.time));

  const quickDates = [
    { label: 'Сегодня', value: getDateString() },
    { label: 'Завтра', value: getDateString(1) },
    {
      label: new Date(`${getDateString(2)}T12:00:00`)
        .toLocaleDateString('ru-RU', {
          day: 'numeric',
          month: 'short',
        }),
      value: getDateString(2),
    },
  ];

  return (
    <main className="inner-page schedule-page">
      <h1>Расписание</h1>
      <p>Выберите удобное время отправления</p>

      <div className="schedule-filters">
        <div className="quick-dates">
          {quickDates.map((date) => (
            <button
              key={date.value}
              className={`date-button ${
                selectedDate === date.value ? 'active' : ''
              }`}
              onClick={() => setSelectedDate(date.value)}
            >
              {date.label}
            </button>
          ))}
        </div>

        <div className="schedule-input">
          <CalendarDays size={19} />
          <input
            type="date"
            aria-label="Дата отправления"
            value={selectedDate}
            min={getDateString()}
            max={getDateString(29)}
            onChange={(event) => {
              if (event.target.value) {
                setSelectedDate(event.target.value);
              }
            }}
          />
        </div>

        <div className="schedule-input">
          <MapPin size={19} />
          <select
            aria-label="Причал отправления"
            value={pier}
            onChange={(event) => setPier(event.target.value)}
          >
            <option value="all">Все причалы</option>

            {piers.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <CategoryFilter
          active={category}
          onChange={setCategory}
        />

        <label className="available-checkbox">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(event) =>
              setAvailableOnly(event.target.checked)
            }
          />
          Только рейсы со свободными местами
        </label>
      </div>

      <div className="section-heading">
        <h2>Отправления</h2>
        <span>Найдено: {filteredDepartures.length}</span>
      </div>

      <div className="departure-list">
        {filteredDepartures.map((departure) => (
          <DepartureCard
            key={departure.id}
            departure={departure}
          />
        ))}
      </div>

      {filteredDepartures.length === 0 && (
        <div className="empty-state">
          <Ship size={48} strokeWidth={1.3} />
          <h2>Рейсы не найдены</h2>
          <p>Попробуйте изменить параметры поиска</p>

          <button
            className="primary-button"
            onClick={() => {
              setCategory('all');
              setPier('all');
              setAvailableOnly(false);
              setSelectedDate(getDateString());
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </main>
  );
}
