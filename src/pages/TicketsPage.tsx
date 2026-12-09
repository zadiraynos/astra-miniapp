import { Ticket, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

import { getOrders } from '../services/orderService';
import { departures } from '../data/departures';
import { cruises } from '../data/cruises';

export default function TicketsPage() {
  const orders = getOrders();

  return (
    <main className="inner-page tickets-page">
      <h1>Мои билеты</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <Ticket size={48} strokeWidth={1.3} />
          <h2>У вас пока нет билетов</h2>
          <p>Здесь будут храниться ваши путешествия</p>

          <Link to="/" className="primary-button">
            Выбрать прогулку
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const departure = departures.find(
              (item) => item.id === order.departureId
            );

            const cruise = cruises.find(
              (item) =>
                String(item.id) === String(departure?.cruiseId)
            );

            const totalTickets = order.tickets.reduce(
              (sum, ticket) => sum + ticket.quantity,
              0
            );

            return (
              <article className="saved-order-card" key={order.id}>
                {cruise && (
                  <img
                    className="saved-order-image"
                    src={`${import.meta.env.BASE_URL}${cruise.image}`}
                    alt={cruise.title}
                  />
                )}

                <div className="saved-order-content">
                  <div className="saved-order-top">
                    <span className="order-status">
                      {order.status === 'paid'
                        ? 'Оплачено'
                        : 'Отменено'}
                    </span>

                    {order.isTest && (
                      <span className="order-test">
                        Тестовый заказ
                      </span>
                    )}
                  </div>

                  <h2>{cruise?.title ?? 'Водная прогулка'}</h2>

                  {departure && (
                    <>
                      <div className="departure-meta">
                        <CalendarDays size={16} />
                        <span>
                          {new Date(
                            `${departure.date}T12:00:00`
                          ).toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                          })}
                          {' · '}
                          {departure.time}
                        </span>
                      </div>

                      <div className="departure-meta">
                        <MapPin size={16} />
                        <span>{departure.pier}</span>
                      </div>
                    </>
                  )}

                  <div className="saved-order-summary">
                    <span>Билетов: {totalTickets}</span>

                    <strong>
                      {order.totalPrice.toLocaleString('ru-RU')} ₽
                    </strong>
                  </div>

                  <Link
                    to={`/tickets/${order.id}`}
                    className="primary-button"
                  >
                    Открыть билеты
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}