
import React from 'react';
import { useGetCardsQuery } from '../api/localApi';

interface CheckBalanceProps {
    onBack: () => void;
    card: { cardNumber: string };
}

const CheckBalance: React.FC<CheckBalanceProps> = ({ onBack, card }) => {
    const { data: cards } = useGetCardsQuery();
    const cardData = cards ? cards.find(c => c.cardNumber === card.cardNumber) : undefined;

    return (
        <div className="flex flex-col gap-4 items-center">
            <h2 className="text-xl font-semibold mb-2">Balance</h2>
            <div className="text-lg font-mono bg-gray-100 rounded px-4 py-2 mb-4">
                ${cardData ? cardData.balance.toFixed(2) : 'N/A'}
            </div>
            <button onClick={onBack} className="text-blue-600 underline">Back</button>
        </div>
    );
};

export default CheckBalance;
