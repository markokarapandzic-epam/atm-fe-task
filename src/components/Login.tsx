import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { selectCard, setPin, setPinError, login } from '../store/atmSlice';
import { useGetCardsQuery } from '../api/localApi';

const Login: React.FC = () => {
    const dispatch = useDispatch();
    const { selectedCardIndex, pin, pinError } = useSelector((state: RootState) => state.atm);
    const { data: cards } = useGetCardsQuery();

    const handleCardSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(selectCard(Number(e.target.value)));
    };

    const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const numeric4DigitRegex = /^\d{0,4}$/;
        if (numeric4DigitRegex.test(value)) {
            dispatch(setPin(value));
            if (value.length === 4 && !/^\d{4}$/.test(value)) {
                dispatch(setPinError('PIN must be 4 digits.'));
            } else {
                dispatch(setPinError(''));
            }
        }
    };

    const handlePinSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!/^\d{4}$/.test(pin)) {
            dispatch(setPinError('PIN must be a 4-digit number.'));
            return;
        }
        dispatch(login());
    };

    return (
        <form onSubmit={handlePinSubmit} className="flex flex-col gap-4">
            <label className="font-semibold">Select Card:</label>
            <select
                value={selectedCardIndex !== null ? selectedCardIndex : ''}
                onChange={handleCardSelect}
                className="border rounded px-3 py-2"
            >
                <option value="" disabled>Select a card</option>
                {(cards || []).map((c, idx) => (
                    <option key={c.cardNumber} value={idx}>
                        {c.fullName} - {c.cardNumber}
                    </option>
                ))}
            </select>
            {selectedCardIndex !== null && cards && cards[selectedCardIndex] && cards[selectedCardIndex].type && (
                <div className="text-sm text-gray-600">Card Type: {cards[selectedCardIndex].type}</div>
            )}
            <label className="font-semibold">Enter PIN:</label>
            <input
                type="password"
                value={pin}
                onChange={handlePinChange}
                className="border rounded px-3 py-2 focus:outline-none focus:ring"
                maxLength={4}
                inputMode="numeric"
                autoFocus
                disabled={selectedCardIndex === null}
            />
            {pinError && <div className="text-red-500 text-sm">{pinError}</div>}
            <button
                type="submit"
                className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
                disabled={selectedCardIndex === null}
            >
                Enter
            </button>
        </form>
    );
};

export default Login;
