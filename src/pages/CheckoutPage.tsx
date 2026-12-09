
import { useState } from 'react';
import {
    useParams,
    useNavigate,
    useLocation,
} from 'react-router-dom';

import {
    ArrowLeft,
    CalendarDays,
    MapPin,
    TicketPercent,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';

import { departures } from '../data/departures';
import { cruises } from '../data/cruises';
import { getTariffs } from '../data/tariffs';

import type { CheckoutField, OrderDraft } from '../types/order';

const checkoutFields: CheckoutField[] = [];

export default function CheckoutPage() {
    const { departureId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const counts = (location.state?.counts ?? {}) as
        Record<string, number>;

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    const [showPromo, setShowPromo] = useState(false);
    const [promoCode, setPromoCode] = useState('');
    const [promoMessage, setPromoMessage] = useState('');

    const [personalData, setPersonalData] = useState(false);
    const [purchaseTerms, setPurchaseTerms] = useState(false);

    const [additionalFields, setAdditionalFields] =
        useState<Record<string, string>>({});

    const departure = departures.find(
        (item) => item.id === departureId
    );

    const cruise = cruises.find(
        (item) => String(item.id) === String(departure?.cruiseId)
    );

    const tariffs = departure
        ? getTariffs(departure.price)
        : [];

    const selectedTickets = tariffs
        .map((tariff) => ({
            ...tariff,
            quantity: counts[tariff.id] ?? 0,
        }))
        .filter((ticket) => ticket.quantity > 0);

    const totalTickets = selectedTickets.reduce(
        (sum, ticket) => sum + ticket.quantity,
        0
    );

    const totalPrice = selectedTickets.reduce(
        (sum, ticket) => sum + ticket.price * ticket.quantity,
        0
    );

    const discount = 0;
    const finalPrice = totalPrice - discount;

    if (
        !departure ||
        !cruise ||
        totalTickets === 0 ||
        totalTickets > departure.availableSeats
    ) {
        return (
            <main className="inner-page">
                <h1>Необходимо выбрать билеты</h1>

                <button
                    className="primary-button"
                    onClick={() =>
                        navigate(
                            departure
                                ? `/booking/${departure.id}`
                                : '/schedule'
                        )
                    }
                >
                    К выбору билетов
                </button>
            </main>
        );
    }

    const isFormValid =
        name.trim().length > 0 &&
        phone.replace(/\D/g, '').length >= 10 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
        personalData &&
        purchaseTerms &&
        checkoutFields.every(
            (field) =>
                !field.required ||
                Boolean(additionalFields[field.id]?.trim())
        );

    function applyPromo() {
        if (!promoCode.trim()) {
            setPromoMessage('Введите промокод');
            return;
        }

        setPromoMessage(
            'Проверка промокодов будет доступна после подключения API.'
        );
    }

    function handlePayment() {
        if (!isFormValid || !departure) {
            return;
        }

        const draft: OrderDraft = {
            departureId: departure.id,

            tickets: selectedTickets.map((ticket) => ({
                tariffId: ticket.id,
                title: ticket.name,
                quantity: ticket.quantity,
                price: ticket.price,
            })),

            contacts: {
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim(),
            },

            promoCode: promoCode.trim(),
            additionalFields,

            consents: {
                personalData,
                purchaseTerms,
            },
        };

        navigate('/payment', {
            state: { draft },
        });
    }
        return (
        <main className="inner-page checkout-page">
            <button
                className="back-button"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft size={20} />
                Назад
            </button>

            <h1>Оформление заказа</h1>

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

            <section className="checkout-section">
                <h2>Ваши билеты</h2>

                {selectedTickets.map((ticket) => (
                    <div
                        className="checkout-ticket-row"
                        key={ticket.id}
                    >
                        <span>
                            {ticket.name} × {ticket.quantity}
                        </span>

                        <strong>
                            {(ticket.price * ticket.quantity)
                                .toLocaleString('ru-RU')} ₽
                        </strong>
                    </div>
                ))}
            </section>

            <section className="checkout-section">
                <h2>Контактные данные</h2>

                <label className="checkout-field">
                    <span>Имя *</span>
                    <input
                        type="text"
                        autoComplete="given-name"
                        placeholder="Ваше имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </label>

                <label className="checkout-field">
                    <span>Телефон *</span>
                    <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </label>

                <label className="checkout-field">
                    <span>Электронная почта *</span>
                    <input
                        type="email"
                        autoComplete="email"
                        placeholder="example@mail.ru"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>

                <p className="checkout-hint">
                    На указанную почту будут отправлены
                    электронные билеты и чек.
                </p>
            </section>

            {checkoutFields.length > 0 && (
                <section className="checkout-section">
                    <h2>Дополнительные данные</h2>

                    {checkoutFields.map((field) => (
                        <label
                            className="checkout-field"
                            key={field.id}
                        >
                            <span>
                                {field.label}
                                {field.required ? ' *' : ''}
                            </span>

                            {field.type === 'select' ? (
                                <select
                                    value={additionalFields[field.id] ?? ''}
                                    onChange={(e) =>
                                        setAdditionalFields((prev) => ({
                                            ...prev,
                                            [field.id]: e.target.value,
                                        }))
                                    }
                                >
                                    <option value="">Выберите значение</option>
                                    {field.options?.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            ) : field.type === 'textarea' ? (
                                <textarea
                                    placeholder={field.placeholder}
                                    value={additionalFields[field.id] ?? ''}
                                    onChange={(e) =>
                                        setAdditionalFields((prev) => ({
                                            ...prev,
                                            [field.id]: e.target.value,
                                        }))
                                    }
                                />
                            ) : (
                                <input
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    value={additionalFields[field.id] ?? ''}
                                    onChange={(e) =>
                                        setAdditionalFields((prev) => ({
                                            ...prev,
                                            [field.id]: e.target.value,
                                        }))
                                    }
                                />
                            )}
                        </label>
                    ))}
                </section>
            )}

            <section className="checkout-section">
                <button
                    className="promo-toggle"
                    aria-expanded={showPromo}
                    onClick={() => setShowPromo(!showPromo)}
                >
                    <TicketPercent size={21} />
                    <span>У меня есть промокод</span>

                    {showPromo
                        ? <ChevronUp size={19} />
                        : <ChevronDown size={19} />}
                </button>

                {showPromo && (
                    <div className="promo-content">
                        <div className="promo-input-row">
                            <input
                                type="text"
                                placeholder="Промокод"
                                value={promoCode}
                                onChange={(e) => {
                                    setPromoCode(e.target.value);
                                    setPromoMessage('');
                                }}
                            />

                            <button
                                className="promo-apply"
                                onClick={applyPromo}
                            >
                                Применить
                            </button>
                        </div>

                        {promoMessage && (
                            <p className="checkout-hint">
                                {promoMessage}
                            </p>
                        )}
                    </div>
                )}
            </section>

            <section className="checkout-section">
                <label className="checkout-consent">
                    <input
                        type="checkbox"
                        checked={personalData}
                        onChange={(e) =>
                            setPersonalData(e.target.checked)
                        }
                    />

                    <span>
                        Согласен на обработку персональных данных
                    </span>
                </label>

                <label className="checkout-consent">
                    <input
                        type="checkbox"
                        checked={purchaseTerms}
                        onChange={(e) =>
                            setPurchaseTerms(e.target.checked)
                        }
                    />

                    <span>
                        Принимаю условия покупки и возврата билетов
                    </span>
                </label>
            </section>

            <div className="checkout-summary">
                <div className="checkout-summary-row">
                    <span>Стоимость билетов</span>
                    <strong>
                        {totalPrice.toLocaleString('ru-RU')} ₽
                    </strong>
                </div>

                <div className="checkout-summary-row">
                    <span>Скидка</span>
                    <strong>{discount} ₽</strong>
                </div>

                <div className="checkout-summary-row checkout-total">
                    <strong>Итого к оплате</strong>
                    <strong>
                        {finalPrice.toLocaleString('ru-RU')} ₽
                    </strong>
                </div>

                <button
                    className="primary-button checkout-button"
                    disabled={!isFormValid}
                    onClick={handlePayment}
                >
                    Перейти к оплате
                </button>
            </div>
        </main>
    );
}
