export interface Card {
  fullName: string;
  cardNumber: string;
  expiration: string; // MM/YY
  cvv: string;
  pin: string; // 4-digit PIN
  type?: CardType;
  balance: number;
}

export enum CardType {
  Visa = 'Visa',
  Mastercard = 'Mastercard',
  Amex = 'Amex',
  Discover = 'Discover',
  Other = 'Other',
}
