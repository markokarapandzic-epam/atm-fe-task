import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Card } from '../model/card';

export interface ATMState {
  cards: Card[];
  selectedCardIndex: number | null;
  pin: string;
  pinError: string;
  atmView: 'PIN_ENTRY' | 'MAIN_MENU' | 'ADD_FUNDS' | 'WITHDRAW' | 'CHECK_BALANCE';
}

const initialState: ATMState = {
  cards: [],
  selectedCardIndex: null,
  pin: '',
  pinError: '',
  atmView: 'PIN_ENTRY',
};

const atmSlice = createSlice({
  name: 'atm',
  initialState,
  reducers: {
    selectCard(state, action: PayloadAction<number | null>) {
      state.selectedCardIndex = action.payload;
      state.pin = '';
      state.pinError = '';
    },
    setPin(state, action: PayloadAction<string>) {
      state.pin = action.payload;
    },
    setPinError(state, action: PayloadAction<string>) {
      state.pinError = action.payload;
    },
    setATMView(state, action: PayloadAction<ATMState['atmView']>) {
      state.atmView = action.payload;
    },
    login(state) {
      const idx = state.selectedCardIndex;
      if (idx !== null && state.cards[idx] && state.pin === state.cards[idx].pin) {
        state.atmView = 'MAIN_MENU';
        state.pinError = '';
      } else {
        state.pinError = 'Incorrect PIN. Try again.';
      }
    },
    logout(state) {
      state.atmView = 'PIN_ENTRY';
      state.selectedCardIndex = null;
      state.pin = '';
      state.pinError = '';
    },
    addFunds(state, action: PayloadAction<{ cardNumber: string; amount: number }>) {
      const { cardNumber, amount } = action.payload;
      const idx = state.cards.findIndex(c => c.cardNumber === cardNumber);
      if (idx !== -1) {
        state.cards[idx].balance += amount;
      }
    },
    withdraw(state, action: PayloadAction<{ cardNumber: string; amount: number }>) {
      const { cardNumber, amount } = action.payload;
      const idx = state.cards.findIndex(c => c.cardNumber === cardNumber);
      if (idx !== -1 && state.cards[idx].balance >= amount) {
        state.cards[idx].balance -= amount;
      }
    },
    refreshCards(state) {
      // No-op: persistence is handled by redux-persist; use setCards to overwrite if needed
    },
    setCards(state, action: PayloadAction<Card[]>) {
      state.cards = action.payload;
    },
  },
});

export const {
  selectCard,
  setPin,
  setPinError,
  setATMView,
  login,
  logout,
  addFunds,
  withdraw,
  refreshCards,
  setCards,
} = atmSlice.actions;

export default atmSlice.reducer;
