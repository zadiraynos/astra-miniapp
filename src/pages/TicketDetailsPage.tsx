import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    MapPin,
    CalendarDays,
    Clock,
} from 'lucide-react';

import { QRCodeSVG } from 'qrcode.react';

import { getOrderById } from '../services/orderService';
import { getTicketsByOrder } from '../services/ticketService';
import { departures } from '../data/departures';
import { cruises } from '../data/cruises';

export default function TicketDetailsPage() {
    const { orderId } = useParams();
    const [activeIndex, setActiveIndex] = useState(0);

    const touchStart = useRef<{
        x: number;
        y: number;
    } | null>(null);

    const order = orderId
        ? getOrderById(orderId)
        : undefined;

    const tickets = order
        ? getTicketsByOrder(order)
        : [];

    const ticket = tickets[activeIndex];

    function nextTicket() {
        setActiveIndex((index) =>
            Math.min(index + 1, tickets.length - 1)
        );
    }

    function previousTicket() {
        setActiveIndex((index) =>
            Math.max(index - 1, 0)
        );
    }

    if (!order || !ticket) {
        return (
            <main className="inner-page">
                <h1>Билеты не найдены</h1>

                <Link to="/tickets" className="primary-button">
                    Вернуться к билетам
                </Link>
            </main>
        );
    }

    const departure = departures.find(
        (item) => item.id === order.departureId
    );

    const cruise = cruises.find(
        (item) =>
            String(item.id) === String(departure?.cruiseId)
    );

    const formattedDate = departure
        ? new Date(
            `${departure.date}T12:00:00`
        ).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })
        : 'Дата недоступна';

    return (
        <main className="inner-page ticket-details-page">

            <div className="ticket-topbar">
                <Link to="/tickets" className="back-button">
                    <ArrowLeft size={20} />
                    Мои билеты
                </Link>

                <span className="ticket-pagination">
                    {activeIndex + 1} из {tickets.length}
                </span>
            </div>

            <article
                className="electronic-ticket"
                onTouchStart={(event) => {
                    const touch = event.touches[0];

                    touchStart.current = {
                        x: touch.clientX,
                        y: touch.clientY,
                    };
                }}
                onTouchEnd={(event) => {
                    const start = touchStart.current;

                    touchStart.current = null;

                    if (!start) return;

                    const touch = event.changedTouches[0];

                    const deltaX = touch.clientX - start.x;
                    const deltaY = touch.clientY - start.y;

                    if (
                        Math.abs(deltaX) < 50 ||
                        Math.abs(deltaX) <= Math.abs(deltaY)
                    ) {
                        return;
                    }

                    if (deltaX < 0) {
                        nextTicket();
                    } else {
                        previousTicket();
                    }
                }}
                onTouchCancel={() => {
                    touchStart.current = null;
                }}
            >

                <div className="electronic-ticket-header">
                    <span>Электронный билет</span>

                    <h1>
                        {cruise?.title ?? 'Водная прогулка'}
                    </h1>
                </div>

                <div className="electronic-ticket-content">

                    <div className="ticket-info-grid">

                        <div className="ticket-info-item">
                            <span>
                                <CalendarDays size={15} />
                                Дата
                            </span>

                            <strong>{formattedDate}</strong>
                        </div>

                        <div className="ticket-info-item">
                            <span>
                                <Clock size={15} />
                                Отправление
                            </span>

                            <strong>
                                {departure?.time ?? '—'}
                            </strong>
                        </div>

                        <div className="ticket-info-item">
                            <span>Тариф</span>

                            <strong>{ticket.tariffName}</strong>
                        </div>

                        <div className="ticket-info-item">
                            <span>Стоимость</span>

                            <strong>
                                {ticket.price.toLocaleString('ru-RU')} ₽
                            </strong>
                        </div>

                    </div>

                    <div className="ticket-pier">
                        <MapPin size={19} />

                        <div>
                            <span>Место отправления</span>

                            <strong>
                                {departure?.pier ?? 'Причал не указан'}
                            </strong>

                            <p>{departure?.address ?? ''}</p>
                        </div>
                    </div>

                </div>

                <div className="ticket-perforation" />

                <div className="ticket-qr-section">

                    {ticket.status === 'cancelled' ? (
                        <strong>Билет отменён</strong>
                    ) : (
                        <QRCodeSVG
                            value={ticket.qrValue}
                            size={180}
                            level="M"
                            bgColor="#ffffff"
                            fgColor="#153d60"
                            marginSize={4}
                        />
                    )}

                    <span className="ticket-number">
                        {ticket.id}
                    </span>

                    <p>
                        Тестовый билет. Недействителен для посадки.
                    </p>

                </div>

            </article>

            {tickets.length > 1 && (
                <div className="ticket-navigation">

                    <button
                        className="ticket-navigation-button"
                        aria-label="Предыдущий билет"
                        disabled={activeIndex === 0}
                        onClick={previousTicket}
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <div className="ticket-dots">
                        {tickets.map((item, index) => (
                            <button
                                key={item.id}
                                className={
                                    index === activeIndex
                                        ? 'ticket-dot active'
                                        : 'ticket-dot'
                                }
                                aria-label={`Билет ${index + 1}`}
                                aria-current={
                                    index === activeIndex
                                        ? 'true'
                                        : undefined
                                }
                                onClick={() => setActiveIndex(index)}
                            />
                        ))}
                    </div>

                    <button
                        className="ticket-navigation-button"
                        aria-label="Следующий билет"
                        disabled={activeIndex === tickets.length - 1}
                        onClick={nextTicket}
                    >
                        <ChevronRight size={24} />
                    </button>

                </div>
            )}

        </main>
    );
}