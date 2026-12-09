export interface ElectronicTicket {
    id: string;
    orderId: string;
    departureId: string;
    tariffId: string;
    tariffName: string;
    price: number;
    qrValue: string;
    status: 'valid' | 'used' | 'cancelled';
    isTest: boolean;
}