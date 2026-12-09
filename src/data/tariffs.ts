import type { Tariff } from '../types/tariff';

export function getTariffs(basePrice: number): Tariff[] {
  return [
    {
      id: 'adult',
      name: 'Взрослый',
      price: basePrice,
    },
    {
      id: 'child',
      name: 'Детский',
      price: Math.round(basePrice * 0.6),
    },
    {
      id: 'benefit',
      name: 'Льготный',
      price: Math.round(basePrice * 0.8),
    },
  ];
}