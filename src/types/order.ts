export interface OrderTicket {
  tariffId: string;
  title: string;
  quantity: number;
  price: number;
}

export interface ContactDetails {
  name: string;
  phone: string;
  email: string;
}

export interface CheckoutField {
  id: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'date' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  options?: {
    value: string;
    label: string;
  }[];
}

export interface OrderDraft {
  departureId: string;
  tickets: OrderTicket[];
  contacts: ContactDetails;
  promoCode: string;
  additionalFields: Record<string, string>;
  consents: {
    personalData: boolean;
    purchaseTerms: boolean;
  };
}

export interface Order {
  id: string;
  departureId: string;
  tickets: OrderTicket[];
  totalPrice: number;
  createdAt: string;
  status: 'paid' | 'cancelled';
  isTest: boolean;
}