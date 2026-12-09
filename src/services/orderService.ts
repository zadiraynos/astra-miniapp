import type { Order, OrderDraft } from '../types/order'

const STORAGE_KEY = 'astra-test-orders'

export function getOrders(): Order[] {
    try {
        const savedOrders = localStorage.getItem(STORAGE_KEY)

        if (!savedOrders) {
            return []
        }

        const orders = JSON.parse(savedOrders)

        return Array.isArray(orders) ? orders : []
    } catch {
        return []
    }
}

export function getOrderById(id: string): Order | undefined {
    return getOrders().find((order) => order.id === id)
}

export function createOrder(draft: OrderDraft): Order {
    if (
        draft.tickets.length === 0 ||
        draft.tickets.some(
            (ticket) =>
                !Number.isInteger(ticket.quantity) ||
                ticket.quantity <= 0 ||
                !Number.isFinite(ticket.price) ||
                ticket.price < 0
        )
    ) {
        throw new Error('Некорректные данные билетов')
    }

    const totalPrice = draft.tickets.reduce(
        (total, ticket) => total + ticket.price * ticket.quantity,
        0
    )

    const order: Order = {
        id: 
        `AM-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
        departureId: draft.departureId,
        tickets: draft.tickets,
        totalPrice,
        createdAt: new Date().toISOString(),
        status: 'paid',
        isTest: true,
    }

    const orders = getOrders()

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([order, ...orders])
    )

    return order
}