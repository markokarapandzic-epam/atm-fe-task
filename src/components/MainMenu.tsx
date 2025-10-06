import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setATMView, logout } from '../store/atmSlice';
import { useGetCardsQuery } from '../api/localApi';

const MainMenu: React.FC = () => {
    const dispatch = useDispatch();
    const { selectedCardIndex } = useSelector((state: RootState) => state.atm);
    const { data: apiCards, isLoading } = useGetCardsQuery();
    const reduxCards = useSelector((state: RootState) => state.atm.cards);
    const cards = apiCards ?? reduxCards;

    if (selectedCardIndex === null) {
        return (
            <div className="flex flex-col gap-4 items-center">
                <div className="text-sm text-gray-600">No card selected. Return to login to select a card.</div>
                <button onClick={() => dispatch(logout())} className="text-blue-600 underline">Back to login</button>
            </div>
        );
    }

    if (isLoading && !cards) {
        return <div className="text-center">Loading card...</div>;
    }

    if (!cards || !cards[selectedCardIndex]) {
        return <div className="text-center text-red-600">Selected card not found.</div>;
    }

    const card = cards[selectedCardIndex];

    return (
        <div className="flex flex-col gap-4">
            <div className="mb-2 p-2 border rounded bg-gray-50">
                <div className="font-semibold">{card.fullName}</div>
                <div className="text-sm">Card: {card.cardNumber}</div>
                <div className="text-sm">Exp: {card.expiration}</div>
            </div>
            <button
                className="bg-green-500 text-white rounded px-4 py-2 hover:bg-green-600"
                onClick={() => dispatch(setATMView('ADD_FUNDS'))}
            >
                Add Funds
            </button>
            <button
                className="bg-yellow-500 text-white rounded px-4 py-2 hover:bg-yellow-600"
                onClick={() => dispatch(setATMView('WITHDRAW'))}
            >
                Withdraw
            </button>
            <button
                className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600"
                onClick={() => dispatch(setATMView('CHECK_BALANCE'))}
            >
                Check Balance
            </button>
            <button onClick={() => dispatch(logout())} className="bg-gray-400 text-white rounded px-4 py-2 hover:bg-gray-500">Exit</button>
        </div>
    );
};

export default MainMenu;
