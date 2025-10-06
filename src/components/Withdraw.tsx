import React, { useState } from 'react';
import { useGetCardsQuery, useUpdateCardMutation } from '../api/localApi';

interface WithdrawProps {
    onBack: () => void;
    card: { cardNumber: string };
}

const Withdraw: React.FC<WithdrawProps> = ({ onBack, card }) => {
    const { data: cards } = useGetCardsQuery();
    const [updateCard] = useUpdateCardMutation();
    const cardData = cards ? cards.find(c => c.cardNumber === card.cardNumber) : undefined;
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleWithdraw = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        const value = parseFloat(amount);
        if (isNaN(value) || value <= 0) {
            setError('Please enter a valid positive amount.');
            return;
        }
        if (!cardData) {
            setError('Card not found.');
            return;
        }
        if (cardData.balance < value) {
            setError('Insufficient funds.');
            return;
        }
        try {
            await updateCard({ cardNumber: card.cardNumber, patch: { balance: cardData.balance - value } }).unwrap();
            setSuccess('Withdrawal successful!');
            setAmount('');
        } catch (err: any) {
            setError(err?.data || 'Failed to withdraw funds');
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold mb-2">Withdraw</h2>
            <div className="text-sm mb-2">
                Current Balance: ${cardData ? cardData.balance.toFixed(2) : 'N/A'}
            </div>
            <form onSubmit={handleWithdraw} className="flex flex-col gap-2">
                <input
                    type="number"
                    className="border rounded px-3 py-2"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                />
                {error && <div className="text-red-500 text-sm">{error}</div>}
                {success && <div className="text-green-600 text-sm">{success}</div>}
                <button type="submit" className="bg-yellow-500 text-white rounded px-4 py-2 hover:bg-yellow-600">
                    Withdraw
                </button>
            </form>
            <button onClick={onBack} className="text-blue-600 underline mt-2">Back</button>
        </div>
    );
};

export default Withdraw;
