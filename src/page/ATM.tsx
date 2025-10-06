
import AddFunds from '../components/AddFunds';
import Withdraw from '../components/Withdraw';
import CheckBalance from '../components/CheckBalance';
import Login from '../components/Login';
import MainMenu from '../components/MainMenu';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import {
    setATMView,
} from '../store/atmSlice';

const ATM: React.FC = () => {
    const dispatch = useDispatch();
    const { cards, selectedCardIndex, atmView } = useSelector((state: RootState) => state.atm);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">ATM Machine</h1>
                {atmView === 'PIN_ENTRY' && <Login />}
                {atmView === 'MAIN_MENU' && <MainMenu />}
                {atmView === 'ADD_FUNDS' && selectedCardIndex !== null && cards[selectedCardIndex] && (
                    <AddFunds onBack={() => dispatch(setATMView('MAIN_MENU'))} card={cards[selectedCardIndex]} />
                )}
                {atmView === 'WITHDRAW' && selectedCardIndex !== null && cards[selectedCardIndex] && (
                    <Withdraw onBack={() => dispatch(setATMView('MAIN_MENU'))} card={cards[selectedCardIndex]} />
                )}
                {atmView === 'CHECK_BALANCE' && selectedCardIndex !== null && cards[selectedCardIndex] && (
                    <CheckBalance onBack={() => dispatch(setATMView('MAIN_MENU'))} card={cards[selectedCardIndex]} />
                )}
            </div>
        </div>
    );
};

export default ATM;
