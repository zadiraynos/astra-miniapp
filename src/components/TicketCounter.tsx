
import { Minus, Plus } from 'lucide-react';
import type { Tariff } from '../types/tariff';

interface Props {
  tariff: Tariff;
  count: number;
  canAdd: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function TicketCounter({
  tariff,
  count,
  canAdd,
  onIncrease,
  onDecrease,
}: Props) {
  return (
    <div className="ticket-counter">
      <div className="ticket-tariff">
        <h3>{tariff.name}</h3>

        <span>
          {tariff.price.toLocaleString('ru-RU')} ₽
        </span>

        {tariff.description && (
          <p>{tariff.description}</p>
        )}
      </div>

      <div className="counter-controls">
        <button
          type="button"
          className="counter-button"
          disabled={count === 0}
          onClick={onDecrease}
          aria-label={`Уменьшить: ${tariff.name}`}
        >
          <Minus size={18} />
        </button>

        <span className="counter-value">
          {count}
        </span>

        <button
          type="button"
          className="counter-button"
          disabled={!canAdd}
          onClick={onIncrease}
          aria-label={`Добавить: ${tariff.name}`}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}
