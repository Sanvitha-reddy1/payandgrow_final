

import React, { useState } from 'react';
import { User } from '../../types';

interface SignInProps {
    onLogin: (user: User) => void;
    onSwitch: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onLogin, onSwitch }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd validate credentials here.
        if (name && email && password) {
            // FIX: Add a default upiPin to satisfy the User type for this mock sign-in.
            onLogin({ name, email, upiPin: '1234' });
        } else {
            alert('Please fill in all fields');
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-green-600">Sign in to PayAndGrow</h2>
                <p className="mt-2 text-lg text-gray-600">Welcome Back!</p>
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
                <div>
                    <button className="w-full py-3 text-lg font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105" type="submit">
                        Sign In
                    </button>
                </div>
            </form>
            <p className="text-sm text-center text-gray-500">
                Don't have an account?{' '}
                <button onClick={onSwitch} className="font-medium text-green-600 hover:underline">
                    Sign Up
                </button>
            </p>
        </div>
    );
};

export default SignIn;