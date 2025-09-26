import React, { useState } from 'react';

interface WithdrawModalProps {
    onWithdraw: (amount: number) => void;
    onClose: () => void;
    savingsBalance: number;
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({ onWithdraw, onClose, savingsBalance }) => {
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (!isNaN(numAmount) && numAmount > 0) {
            onWithdraw(numAmount);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-sm text-center transform transition-all animate-fade-in-up">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Withdraw Savings</h2>
                <p className="text-gray-600 mb-6">
                    Available to withdraw: <span className="font-bold text-green-600">₹{savingsBalance.toFixed(2)}</span>
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-xl text-gray-400">₹</span>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            className="w-full text-center text-2xl font-bold p-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            max={savingsBalance}
                            step="0.01"
                            required
                        />
                         <button
                            type="button"
                            onClick={() => setAmount(savingsBalance.toFixed(2))}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm font-semibold text-green-600 hover:text-green-800"
                        >
                            Max
                        </button>
                    </div>
                    <div className="flex space-x-3">
                         <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-3 text-lg font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="w-full py-3 text-lg font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none disabled:bg-gray-400"
                            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > savingsBalance}
                        >
                            Withdraw
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WithdrawModal;
