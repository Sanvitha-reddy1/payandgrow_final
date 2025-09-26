

import React from 'react';
import { Badge, Discount } from '../../types';

interface WalletProps {
    badges: { bronze: number; silver: number; gold: number; };
}

const Wallet: React.FC<WalletProps> = ({ badges }) => {

    const discounts: Discount[] = [
        { badge: Badge.Bronze, description: '5% off on select food delivery apps.', brands: ['Swiggy', 'Zomato'] },
        { badge: Badge.Silver, description: '10% off on movie tickets and streaming.', brands: ['BookMyShow', 'Netflix', 'Prime Video'] },
        { badge: Badge.Gold, description: '15% off on e-commerce fashion stores.', brands: ['Myntra', 'Ajio'] }
    ];

    const getAvailableDiscount = () => {
        if (badges.gold > 0) return discounts.find(d => d.badge === Badge.Gold);
        if (badges.silver > 0) return discounts.find(d => d.badge === Badge.Silver);
        if (badges.bronze > 0) return discounts.find(d => d.badge === Badge.Bronze);
        return null;
    }
    
    const availableDiscount = getAvailableDiscount();

    const InvestmentOption: React.FC<{ name: string, logoUrl: string }> = ({ name, logoUrl }) => (
        <a href="#" className="flex flex-col items-center p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <img src={logoUrl} alt={`${name} logo`} className="h-12 w-12 object-contain mb-2" />
            <span className="font-semibold text-gray-700">{name}</span>
        </a>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            <header>
                <h1 className="text-3xl font-bold text-gray-800">Use Savings Wallet</h1>
                <p className="text-gray-500">Put your invisible savings to work!</p>
            </header>

            <div className="p-6 bg-white rounded-2xl shadow-md space-y-4">
                <h2 className="text-xl font-bold text-green-700 flex items-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    Invest Your Savings
                </h2>
                <p className="text-gray-600">Grow your money by investing with popular platforms.</p>
                <div className="grid grid-cols-2 gap-4">
                    <InvestmentOption name="Zerodha" logoUrl="https://zerodha.com/static/images/logo.svg" />
                    <InvestmentOption name="Groww" logoUrl="https://groww.in/groww-logo-270.png" />
                </div>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-md space-y-4">
                <h2 className="text-xl font-bold text-green-700 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
                    Get Discounts
                </h2>
                <p className="text-gray-600">Unlock exclusive discounts with your savings badges.</p>
                {availableDiscount ? (
                     <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                         <h3 className="font-bold text-green-800">Your current discount level: {availableDiscount.badge}</h3>
                         <p className="text-green-700">{availableDiscount.description}</p>
                         <div className="mt-2 flex flex-wrap gap-2">
                             {availableDiscount.brands.map(brand => (
                                 <span key={brand} className="px-2 py-1 bg-green-200 text-green-800 text-sm rounded">{brand}</span>
                             ))}
                         </div>
                     </div>
                ) : (
                    <p className="text-center text-gray-500 py-4">Save at least ₹100 to unlock your first discount!</p>
                )}
            </div>
        </div>
    );
};

export default Wallet;