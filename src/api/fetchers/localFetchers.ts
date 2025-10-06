import { Card } from '../../model/card';
import { toast } from 'react-hot-toast';

const CARD_STORAGE_KEY = 'atm_card';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getCardsFetcher(): Promise<{ data?: Card[]; error?: any }> {
  await delay(150);
  try {
    const persistRaw = localStorage.getItem('persist:root');
    if (persistRaw) {
      try {
        const parsed = JSON.parse(persistRaw);
        const atmSliceRaw = parsed?.atm;
        if (typeof atmSliceRaw === 'string') {
          const atmSlice = JSON.parse(atmSliceRaw);
          const cardsFromPersist: Card[] = Array.isArray(atmSlice?.cards) ? atmSlice.cards : [];
          return { data: cardsFromPersist };
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Failed to parse persist:root; falling back to CARD_STORAGE_KEY', e);
        try { toast.error('Corrupted persisted state detected — using fallback storage'); } catch (t) { /* ignore */ }
      }
    }

    const raw = localStorage.getItem(CARD_STORAGE_KEY);
    const data: Card[] = raw ? JSON.parse(raw) : [];
    return { data };
    } catch (err) {
    const message = String(err);
    // eslint-disable-next-line no-console
    console.error('Error in getCardsFetcher:', err);
    try { toast.error(`Failed to load cards: ${message}`); } catch (e) { /* ignore */ }
    return { error: message };
  }
}

export async function updateCardFetcher(cardNumber: string, patch: Partial<Card>): Promise<{ data?: Card; error?: any }> {
  await delay(150);
  try {
    let cards: Card[] = [];
    const persistRaw = localStorage.getItem('persist:root');
    if (persistRaw) {
      try {
        const parsed = JSON.parse(persistRaw);
        const atmSliceRaw = parsed?.atm;
        if (typeof atmSliceRaw === 'string') {
          const atmSlice = JSON.parse(atmSliceRaw);
          cards = Array.isArray(atmSlice?.cards) ? atmSlice.cards : [];
        }
      } catch (e) {
        // Persist root parse failed — log and notify, fall back to CARD_STORAGE_KEY
        // eslint-disable-next-line no-console
        console.warn('Failed to parse persist:root while updating card; falling back to CARD_STORAGE_KEY', e);
        try { toast.error('Persisted state corrupted — falling back to legacy storage for update'); } catch (t) { /* ignore */ }
      }
    }
    if (!cards || cards.length === 0) {
      const raw = localStorage.getItem(CARD_STORAGE_KEY);
      cards = raw ? JSON.parse(raw) : [];
    }
    const idx = cards.findIndex(c => c.cardNumber === cardNumber);
    if (idx !== -1) {
      cards[idx] = { ...cards[idx], ...patch };
      try {
        localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(cards));
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to write to CARD_STORAGE_KEY during updateCardFetcher:', e);
        try { toast.error('Failed to persist updated card to local storage'); } catch (t) { /* ignore */ }
      }

      try {
        const persistRaw2 = localStorage.getItem('persist:root');
        if (persistRaw2) {
          const parsed2 = JSON.parse(persistRaw2);
          if (parsed2?.atm && typeof parsed2.atm === 'string') {
            const atmSlice = JSON.parse(parsed2.atm);
            atmSlice.cards = cards;
            parsed2.atm = JSON.stringify(atmSlice);
            localStorage.setItem('persist:root', JSON.stringify(parsed2));
          }
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to update persist:root during updateCardFetcher:', e);
        try { toast.error('Failed to update persisted state for updated card'); } catch (t) { /* ignore */ }
      }

      return { data: cards[idx] };
    }
    return { error: { status: 404, data: 'Not found' } };
  } catch (err) {
    const message = String(err);
    // eslint-disable-next-line no-console
    console.error('Error in updateCardFetcher:', err);
    try { toast.error(`Failed to update card: ${message}`); } catch (e) { /* ignore */ }
    return { error: message };
  }
}

export async function addCardFetcher(card: Card): Promise<{ data?: Card; error?: any }> {
  await delay(150);
  try {
    let cards: Card[] = [];
    const persistRaw = localStorage.getItem('persist:root');
    if (persistRaw) {
      try {
        const parsed = JSON.parse(persistRaw);
        const atmSliceRaw = parsed?.atm;
        if (typeof atmSliceRaw === 'string') {
          const atmSlice = JSON.parse(atmSliceRaw);
          cards = Array.isArray(atmSlice?.cards) ? atmSlice.cards : [];
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Failed to parse persist:root while adding card; falling back to CARD_STORAGE_KEY', e);
        try { toast.error('Persisted state corrupted — falling back to legacy storage for add'); } catch (t) { /* ignore */ }
      }
    }
    if (!cards || !Array.isArray(cards)) {
      const raw = localStorage.getItem(CARD_STORAGE_KEY);
      cards = raw ? JSON.parse(raw) : [];
    }
    cards.push(card);
    try {
      localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(cards));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to write to CARD_STORAGE_KEY during addCardFetcher:', e);
      try { toast.error('Failed to persist new card to local storage'); } catch (t) { /* ignore */ }
    }
    try {
      const persistRaw2 = localStorage.getItem('persist:root');
      if (persistRaw2) {
        const parsed2 = JSON.parse(persistRaw2);
        if (parsed2?.atm && typeof parsed2.atm === 'string') {
          const atmSlice = JSON.parse(parsed2.atm);
          atmSlice.cards = cards;
          parsed2.atm = JSON.stringify(atmSlice);
          localStorage.setItem('persist:root', JSON.stringify(parsed2));
        }
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to update persist:root during addCardFetcher:', e);
      try { toast.error('Failed to update persisted state for new card'); } catch (t) { /* ignore */ }
    }
    return { data: card };
  } catch (err) {
    const message = String(err);
    // eslint-disable-next-line no-console
    console.error('Error in addCardFetcher:', err);
    try { toast.error(`Failed to add card: ${message}`); } catch (e) { /* ignore */ }
    return { error: message };
  }
}
