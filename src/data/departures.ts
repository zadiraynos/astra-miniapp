
import type { Departure } from '../types/departure';

export function getDateString(offset = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const dailyDepartures = [
  {
    cruiseId: 'hovercraft',
    time: '12:00',
    pier: 'Спуск со Львами',
    address: 'Адмиралтейская набережная, 2',
    price: 2500,
    availableSeats: 12,
    capacity: 20,
  },
  {
    cruiseId: 'neva-cruise',
    time: '12:00',
    pier: 'Спуск со Львами',
    address: 'Адмиралтейская набережная, 2',
    price: 1200,
    availableSeats: 42,
    capacity: 80,
  },
  {
    cruiseId: 'rivers-canals',
    time: '13:00',
    pier: 'Тучков мост',
    address: 'Набережная Макарова, 24',
    price: 900,
    availableSeats: 8,
    capacity: 50,
  },
  {
    cruiseId: 'paradny-petersburg',
    time: '14:00',
    pier: 'Румянцевский причал',
    address: 'Университетская набережная',
    price: 1500,
    availableSeats: 65,
    capacity: 100,
  },
  {
    cruiseId: 'hovercraft',
    time: '15:00',
    pier: 'Спуск со Львами',
    address: 'Адмиралтейская набережная, 2',
    price: 2500,
    availableSeats: 4,
    capacity: 20,
  },
  {
    cruiseId: 'neva-cruise',
    time: '16:00',
    pier: 'Спуск со Львами',
    address: 'Адмиралтейская набережная, 2',
    price: 1200,
    availableSeats: 0,
    capacity: 80,
  },
  {
    cruiseId: 'dinner-cruise',
    time: '19:00',
    pier: 'Румянцевский причал',
    address: 'Университетская набережная',
    price: 2900,
    availableSeats: 24,
    capacity: 80,
  },
  {
    cruiseId: 'jazz-bridges',
    time: '23:50',
    pier: 'Спуск со Львами',
    address: 'Адмиралтейская набережная, 2',
    price: 2500,
    availableSeats: 6,
    capacity: 100,
  },
];

export const departures: Departure[] = Array.from(
  { length: 30 },
  (_, dayIndex) =>
    dailyDepartures.map((departure, index) => ({
      ...departure,
      id: `${dayIndex}-${index}`,
      date: getDateString(dayIndex),
    }))
).flat();
