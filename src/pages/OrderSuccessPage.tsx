import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Ticket } from 'lucide-react';

import { getOrderById } from '../services/orderService';
import { departures } from '../data/departures';
import { cruises } from '../data/cruises';

export default function OrderSuccessPage() {
    const { orderId } = useParams();

    const order = orderId
        ? getOrderById(orderId)
        : undefined;

    if (!order) {
        return (
            <main className="inner-page">
                <h1>Заказ не найден</h1>

                <Link to="/tickets" className="primary-button">
                    Мои билеты
                </Link>
            </main>
        );
    }

    const departure = departures.find(
        (item) => item.id === order.departureId
    );

    const cruise = cruises.find(
        (item) => String(item.id) === String(departure?.cruiseId)
    );

    return (
        <main className="inner-page success-page">
            <div className="success-heading">
                <CheckCircle size={64} strokeWidth={1.5} />

                <h1>Билеты успешно оформлены!</h1>

                <p>Тестовая оплата прошла успешно</p>
            </div>

            <section className="checkout-section">
                <h2>{cruise?.title ?? 'Водная прогулка'}</h2>

                {departure && (
                    <p>
                        {new Date(
                            `${departure.date}T12:00:00`
                        ).toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                        })}
                        {' · '}
                        {departure.time}
                    </p>
                )}

                {order.tickets.map((ticket) => (
                    <div
                        className="checkout-ticket-row"
                        key={ticket.tariffId}
                    >
                        <span>
                            {ticket.title} × {ticket.quantity}
                        </span>

                        <strong>
                            {(ticket.price * ticket.quantity)
                                .toLocaleString('ru-RU')} ₽
                        </strong>
                    </div>
                ))}

                <div className="checkout-summary-row checkout-total">
                    <strong>Оплачено</strong>

                    <strong>
                        {order.totalPrice.toLocaleString('ru-RU')} ₽
                    </strong>
                </div>
            </section>

            <Link to="/tickets" className="primary-button">
                <Ticket size={20} />
                Посмотреть билеты
            </Link>

            <Link to="/" className="payment-cancel">
                Вернуться на главную
            </Link>

            <p className="checkout-hint">
                Это тестовый заказ. Билеты недействительны
                для посадки на судно.
            </p>
        </main>
    );
}