import React, { useState } from 'react';
import { User } from '../../types';
import BronzeBadge from '../icons/BronzeBadge';
import SilverBadge from '../icons/SilverBadge';
import GoldBadge from '../icons/GoldBadge';
import AINotification from '../shared/AINotification';

interface HomeProps {
    user: User | null;
    mainBalance: number;
    savingsBalance: number;
    badges: { bronze: number; silver: number; gold: number; };
    aiMessage: string;
    isFetchingAiMessage: boolean;
    onWithdraw: () => void;
    onLogout: () => void;
    savingsMultiplier: number;
    onMultiplierChange: (multiplier: number) => void;
}

const Home: React.FC<HomeProps> = ({ user, mainBalance, savingsBalance, badges, aiMessage, isFetchingAiMessage, onWithdraw, onLogout, savingsMultiplier, onMultiplierChange }) => {
    
    const [isSavingsVisible, setIsSavingsVisible] = useState(false);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const BalanceDisplay: React.FC<{ title: string; balance: number; isSavings?: boolean; isVisible?: boolean; onToggleVisibility?: () => void; }> = ({ title, balance, isSavings = false, isVisible, onToggleVisibility }) => (
        <button 
            onClick={onToggleVisibility} 
            disabled={!isSavings}
            className={`p-4 rounded-lg text-center w-full ${isSavings ? 'bg-green-50 cursor-pointer' : 'bg-gray-50'}`}
        >
            <p className="text-sm text-gray-500 flex items-center justify-center">
                {title}
                {isSavings && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isVisible ? "M15 12a3 3 0 11-6 0 3 3 0 016 0z" : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.029m0 0l-2.14 2.14"} />
                    </svg>
                )}
            </p>
            <p className={`text-2xl font-bold tracking-widest ${isSavings ? 'text-green-600' : 'text-gray-800'}`}>
                {isSavings ? (isVisible ? `₹${balance.toLocaleString('en-IN')}` : '₹ ••••') : `₹${balance.toLocaleString('en-IN')}`}
            </p>
        </button>
    );
    
    return (
        <div className="space-y-6 animate-fade-in">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">{getGreeting()}, {user?.name.split(' ')[0]}!</h1>
                    <p className="text-gray-500">Welcome to your PayAndGrow dashboard.</p>
                </div>
                <button onClick={onLogout} title="Logout" className="p-2 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                </button>
            </header>
            
            <AINotification message={aiMessage} isLoading={isFetchingAiMessage} />

            <div className="p-6 bg-white rounded-2xl shadow-md space-y-4">
                <h2 className="font-semibold text-lg text-gray-700">Account Overview</h2>
                <div className="grid grid-cols-2 gap-4">
                    <BalanceDisplay title="Main Balance" balance={mainBalance} />
                    <button onClick={onWithdraw} className="w-full h-full bg-red-100 text-red-700 font-semibold rounded-lg flex flex-col items-center justify-center hover:bg-red-200 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H9a2 2 0 00-2 2v2m9 4v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m9 0h-2.586a1 1 0 00-.707.293l-1.414 1.414a1 1 0 01-1.414 0l-1.414-1.414A1 1 0 006.586 13H4" /></svg>
                        Withdraw Savings
                    </button>
                </div>
                 <BalanceDisplay 
                    title="Savings Wallet" 
                    balance={savingsBalance} 
                    isSavings={true}
                    isVisible={isSavingsVisible}
                    onToggleVisibility={() => setIsSavingsVisible(prev => !prev)}
                />
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-md">
                <h2 className="font-semibold text-lg text-gray-700 mb-4">Savings Boost</h2>
                <p className="text-sm text-gray-500 mb-4">Multiply the amount saved on each transaction.</p>
                <div className="flex justify-center space-x-2 bg-gray-100 p-1 rounded-lg">
                    {[1, 2, 3].map(multiplier => (
                         <button 
                            key={multiplier}
                            onClick={() => onMultiplierChange(multiplier)}
                            className={`w-full py-2 px-4 rounded-md font-semibold transition-all duration-300 ${savingsMultiplier === multiplier ? 'bg-green-500 text-white shadow' : 'bg-transparent text-gray-600 hover:bg-gray-200'}`}
                         >
                            {multiplier}x
                         </button>
                    ))}
                </div>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-md">
                 <h2 className="font-semibold text-lg text-gray-700 mb-4">Your Badges</h2>
                 <div className="flex justify-around items-end">
                    <div className={`text-center transition-all duration-500 ${badges.gold === 0 ? 'filter grayscale opacity-50' : ''}`}>
                        <GoldBadge />
                        <span className="font-bold text-yellow-600 block mt-1">x {badges.gold}</span>
                        <span className="text-xs text-gray-500">Gold</span>
                    </div>
                    <div className={`text-center transition-all duration-500 ${badges.silver === 0 ? 'filter grayscale opacity-50' : ''}`}>
                        <SilverBadge />
                        <span className="font-bold text-gray-500 block mt-1">x {badges.silver}</span>
                        <span className="text-xs text-gray-500">Silver</span>
                    </div>
                    <div className={`text-center transition-all duration-500 ${badges.bronze === 0 ? 'filter grayscale opacity-50' : ''}`}>
                        <BronzeBadge />
                        <span className="font-bold text-orange-600 block mt-1">x {badges.bronze}</span>
                        <span className="text-xs text-gray-500">Bronze</span>
                    </div>
                 </div>
            </div>

            <div className="p-6 bg-green-50 rounded-2xl">
                 <h2 className="font-semibold text-lg text-green-800 mb-2">How Badges Work</h2>
                 <ul className="list-disc list-inside space-y-1 text-green-700">
                    <li>Earn a <span className="font-bold">Bronze Badge</span> for every ₹100 saved.</li>
                    <li>Collect 3 Bronze Badges to get a <span className="font-bold">Silver Badge</span>.</li>
                    <li>Collect 3 Silver Badges to get a <span className="font-bold">Gold Badge</span>.</li>
                 </ul>
            </div>
        </div>
    );
};

export default Home;