// Fix: Create full content for SignUp.tsx to provide the registration form.
import React, { useState, useRef, useEffect } from 'react';
import { User } from '../../types';

interface SignUpProps {
    onSignUp: (user: User) => void;
    onSwitch: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignUp, onSwitch }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [pin, setPin] = useState<string[]>(['', '', '', '']);
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return;

        const newPin = [...pin];
        newPin[index] = value;
        setPin(newPin);

        if (value && index < 3) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handlePinKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !pin[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const upiPin = pin.join('');
        if (name && email && password && upiPin.length === 4) {
            onSignUp({ name, email, upiPin });
        } else {
            alert('Please fill in all fields, including the 4-digit PIN.');
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-green-600">Create Account</h2>
                <p className="mt-2 text-lg text-gray-600">Join PayAndGrow Today!</p>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
                 <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1" htmlFor="name">Full Name</label>
                    <input
                        className="h-12 w-full rounded-lg bg-gray-700 text-white px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                        id="name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1" htmlFor="email">Email address</label>
                    <input
                        className="h-12 w-full rounded-lg bg-gray-700 text-white px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                        id="email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1" htmlFor="password">Password</label>
                    <input
                        className="h-12 w-full rounded-lg bg-gray-700 text-white px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                        id="password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="pt-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Create a 4-Digit UPI PIN</label>
                    <div className="flex justify-center space-x-3">
                        {pin.map((digit, index) => (
                            <input
                                key={index}
                                // FIX: Correct ref callback assignment to ensure it returns void.
                                ref={el => { inputsRef.current[index] = el; }}
                                type="password"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handlePinChange(e, index)}
                                onKeyDown={(e) => handlePinKeyDown(e, index)}
                                className="w-14 h-16 text-center text-white bg-gray-700 text-2xl font-bold border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                required
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <button className="w-full py-3 text-lg font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105" type="submit">
                        Sign Up
                    </button>
                </div>
            </form>
            <p className="text-sm text-center text-gray-500">
                Already have an account?{' '}
                <button onClick={onSwitch} className="font-medium text-green-600 hover:underline">
                    Sign In
                </button>
            </p>
        </div>
    );
};

export default SignUp;