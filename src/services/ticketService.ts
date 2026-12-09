import type { Order } from '../types/order';
import type { ElectronicTicket } from '../types/ticket';

export function getTicketsByOrder(
    order: Order
): ElectronicTicket[] {
    const tickets: ElectronicTicket[] = [];

    let ticketNumber = 1;

    for (const item of order.tickets) {
        for (let i = 0; i < item.quantity; i++) {
            const suffix = String(ticketNumber).padStart(2, '0');
            const ticketId = `${order.id}-${suffix}`;

            tickets.push({
                id: ticketId,
                orderId: order.id,
                departureId: order.departureId,
                tariffId: item.tariffId,
                tariffName: item.title,
                price: item.price,
                qrValue: `ASTRA-TEST:${ticketId}`,
                status: order.status === 'cancelled'
                    ? 'cancelled'
                    : 'valid',
                isTest: true,
            });

            ticketNumber++;
        }
    }

    return tickets;
}