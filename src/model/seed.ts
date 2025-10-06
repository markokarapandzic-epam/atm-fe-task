import { CARD_STORAGE_KEY } from '../constants';
import { Card, CardType } from './card';

const SEED_CARDS: Card[] = [
  {
    fullName: 'John Doe',
    cardNumber: '1234 5678 9012 3456',
    expiration: '12/28',
    cvv: '123',
    pin: '1111',
    type: CardType.Visa,
    balance: 1000.0,
  },
  {
    fullName: 'Jane Smith',
    cardNumber: '9876 5432 1098 7654',
    expiration: '11/27',
    cvv: '456',
    pin: '2222',
    type: CardType.Mastercard,
    balance: 2500.5,
  },
  {
    fullName: 'Alice Johnson',
    cardNumber: '1111 2222 3333 4444',
    expiration: '01/30',
    cvv: '789',
    pin: '3333',
    type: CardType.Amex,
    balance: 500.25,
  },
];

export function getSeedCards(): Card[] {
  return SEED_CARDS;
}

export function seedToLocalStorageIfEmpty() {
  const existing = localStorage.getItem(CARD_STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(SEED_CARDS));
  }
}
