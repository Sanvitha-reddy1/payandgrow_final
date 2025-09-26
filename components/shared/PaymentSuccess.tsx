// Fix: Create full content for PaymentSuccess.tsx to provide the payment confirmation screen.
import React from 'react';

interface PaymentSuccessProps {
    amountPaid: number;
    onDone: () => void;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ amountPaid, onDone }) => {
    return (
        <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50 p-4 text-center animate-fade-in">
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                 <svg className="w-16 h-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
            <p className="text-lg text-gray-600 mb-8">Your transaction was completed.</p>
            
            <div className="w-full max-w-sm space-y-4">
                 <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Amount Paid</span>
                    <span className="font-bold text-xl text-gray-800">₹{amountPaid.toFixed(2)}</span>
                </div>
            </div>

            <button
                onClick={onDone}
                className="mt-12 w-full max-w-sm py-3 text-lg font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
                Done
            </button>
        </div>
    );
};

export default PaymentSuccess;