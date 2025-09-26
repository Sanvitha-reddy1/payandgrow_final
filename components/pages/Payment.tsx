// Fix: Create full content for Payment.tsx to provide the payment interface and logic.
import React, { useState } from 'react';

interface PaymentProps {
    onInitiatePayment: (amount: number, recipient: string) => void;
}

const Payment: React.FC<PaymentProps> = ({ onInitiatePayment }) => {
    const [amount, setAmount] = useState('');
    const [recipient, setRecipient] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (numAmount > 0 && recipient) {
            onInitiatePayment(numAmount, recipient);
        }
    };
    
    return (
        <div className="space-y-6 animate-fade-in">
             <header>
                <h1 className="text-3xl font-bold text-gray-800">Make a Payment</h1>
                <p className="text-gray-500">Each payment helps you save more.</p>
            </header>
            
            <div className="p-6 bg-white rounded-2xl shadow-md">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                        <label htmlFor="recipient" className="block text-sm font-medium text-gray-700">Recipient</label>
                        <input
                            id="recipient"
                            type="text"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                            placeholder="Enter name or UPI ID"
                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 text-lg"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount</label>
                         <div className="relative mt-1">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="text-gray-500 text-3xl">₹</span>
                            </div>
                            <input
                                id="amount"
                                type="number"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="block w-full text-center text-4xl font-bold py-4 pl-12 pr-4 border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-4 text-xl font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105"
                    >
                        Pay Now
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;