
import React, { useState } from 'react';

interface TargetModalProps {
    onSetTarget: (amount: number) => void;
}

const TargetModal: React.FC<TargetModalProps> = ({ onSetTarget }) => {
    const [target, setTarget] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numTarget = parseInt(target, 10);
        if (numTarget > 0) {
            onSetTarget(numTarget);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-sm text-center transform transition-all animate-fade-in-up">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Set a Savings Goal!</h2>
                <p className="text-gray-600 mb-6">What are you saving for? Give your savings a purpose.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-xl text-gray-400">₹</span>
                        <input
                            type="number"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            placeholder="e.g., 5000"
                            className="w-full text-center text-2xl font-bold p-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-3 text-lg font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-105 transition-transform"
                    >
                        Set Target
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TargetModal;
