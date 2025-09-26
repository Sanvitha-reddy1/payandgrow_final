// Fix: Create full content for UpiPinModal.tsx to provide the UPI PIN entry modal.
import React, { useState, useRef, useEffect } from 'react';

interface UpiPinModalProps {
    onSubmit: (pin: string) => void;
    onClose: () => void;
    error?: string;
}

const UpiPinModal: React.FC<UpiPinModalProps> = ({ onSubmit, onClose, error }) => {
    const [pin, setPin] = useState<string[]>(['', '', '', '']);
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    // Clear pin on error
    useEffect(() => {
        if(error) {
            setPin(['','','','']);
            inputsRef.current[0]?.focus();
        }
    }, [error])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return;

        const newPin = [...pin];
        newPin[index] = value;
        setPin(newPin);

        if (value && index < 3) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !pin[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const fullPin = pin.join('');
        if (fullPin.length === 4) {
            onSubmit(fullPin);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className={`bg-white rounded-2xl p-8 shadow-2xl w-full max-w-sm text-center transform transition-all animate-fade-in-up ${error ? 'animate-shake' : ''}`}>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Enter UPI PIN</h2>
                <p className="text-gray-600 mb-4">Enter your 4-digit secret PIN to proceed.</p>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="flex justify-center space-x-3 mb-6">
                        {pin.map((digit, index) => (
                            <input
                                key={index}
                                // FIX: Correct ref callback assignment to ensure it returns void.
                                ref={el => { inputsRef.current[index] = el; }}
                                type="password"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className="w-14 h-16 text-center text-white bg-gray-700 text-2xl font-bold border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                required
                            />
                        ))}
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
                            disabled={pin.join('').length !== 4}
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpiPinModal;