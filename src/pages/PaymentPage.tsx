import { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Info } from 'lucide-react';

import type { OrderDraft } from '../types/order';
import { createOrder } from '../services/orderService';

export default function PaymentPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const draft = location.state?.draft as OrderDraft | undefined;

    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    const paymentLock = useRef(false);

    if (!draft || !draft.tickets.length) {
        return (
            <main className="inner-page">
                <h1>Заказ не найден</h1>

                <button
                    className="primary-button"
                    onClick={() => navigate('/schedule')}
                >
                    Выбрать рейс
                </button>
            </main>
        );
    }

    const totalPrice = draft.tickets.reduce(
        (sum, ticket) => sum + ticket.price * ticket.quantity,
        0
    );

    const totalTickets = draft.tickets.reduce(
        (sum, ticket) => sum + ticket.quantity,
        0
    );

    function handlePay() {
        if (!draft || paymentLock.current) {
            return;
        }

        paymentLock.current = true;
        setIsProcessing(true);
        setError('');

        try {
            const order = createOrder(draft);

            navigate(`/order-success/${order.id}`, {
                replace: true,
            });
        } catch {
            setError('Не удалось оформить заказ. Попробуйте ещё раз.');
            paymentLock.current = false;
            setIsProcessing(false);
        }
    }

    return (
        <main className="inner-page payment-page">
            <button
                className="back-button"
                onClick={() => navigate(-1)}
                disabled={isProcessing}
            >
                <ArrowLeft size={20} />
                Назад
            </button>

            <h1>Оплата заказа</h1>

            <section className="checkout-section">
                <div className="payment-amount">
                    <CreditCard size={42} strokeWidth={1.5} />

                    <span>Сумма к оплате</span>

                    <strong>
                        {totalPrice.toLocaleString('ru-RU')} ₽
                    </strong>
                </div>

                <div className="checkout-summary-row">
                    <span>Количество билетов</span>
                    <strong>{totalTickets}</strong>
                </div>

                <div className="checkout-summary-row">
                    <span>Способ оплаты</span>
                    <strong>Тестовая оплата</strong>
                </div>
            </section>

            <div className="payment-notice">
                <Info size={22} />

                <p>
                    Приложение работает в тестовом режиме.
                    Денежные средства не списываются.
                </p>
            </div>

            {error && (
                <p role="alert" className="payment-error">
                    {error}
                </p>
            )}

            <button
                className="primary-button checkout-button"
                disabled={isProcessing}
                onClick={handlePay}
            >
                {isProcessing
                    ? 'Оформляем заказ...'
                    : `Оплатить ${totalPrice.toLocaleString('ru-RU')} ₽`}
            </button>

            <button
                className="payment-cancel"
                disabled={isProcessing}
                onClick={() => navigate(-1)}
            >
                Отменить оплату
            </button>
        </main>
    );
}