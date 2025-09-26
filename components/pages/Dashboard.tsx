
import React from 'react';
import { Transaction } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
    transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions }) => {

    const aggregateDataByDay = () => {
        const dailySavings: { [key: string]: number } = {};
        transactions.forEach(tx => {
            const day = tx.date.toLocaleDateString('en-CA'); // YYYY-MM-DD
            if (dailySavings[day]) {
                dailySavings[day] += tx.saved;
            } else {
                dailySavings[day] = tx.saved;
            }
        });

        return Object.keys(dailySavings).map(day => ({
            name: new Date(day).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' }),
            saved: dailySavings[day]
        })).slice(-15); // Show last 15 days
    };
    
    const chartData = aggregateDataByDay();
    const totalSaved = transactions.reduce((sum, tx) => sum + tx.saved, 0);
    const totalTransactions = transactions.length;

    return (
        <div className="space-y-6 animate-fade-in">
            <header>
                <h1 className="text-3xl font-bold text-gray-800">Savings Dashboard</h1>
                <p className="text-gray-500">Your savings journey at a glance.</p>
            </header>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg text-center">
                    <p className="text-sm text-green-700">Total Saved</p>
                    <p className="text-2xl font-bold text-green-800">₹{totalSaved.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <p className="text-sm text-blue-700">Total Transactions</p>
                    <p className="text-2xl font-bold text-blue-800">{totalTransactions}</p>
                </div>
            </div>

            <div className="p-4 bg-white rounded-2xl shadow-md">
                <h2 className="font-semibold text-lg text-gray-700 mb-4">Daily Savings</h2>
                {transactions.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                            <Legend />
                            <Bar dataKey="saved" fill="#10B981" name="Amount Saved" />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-center text-gray-500 py-16">No transaction data yet. Make a payment to see your savings chart!</p>
                )}
            </div>
            
            <div className="p-4 bg-white rounded-2xl shadow-md">
                <h2 className="font-semibold text-lg text-gray-700 mb-4">Recent Transactions</h2>
                 <div className="space-y-3 max-h-60 overflow-y-auto">
                    {transactions.length > 0 ? (
                        [...transactions].reverse().map(tx => (
                            <div key={tx.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-md">
                                <div>
                                    <p className="font-medium text-gray-800">Paid ₹{tx.amount.toFixed(2)}</p>
                                    <p className="text-xs text-gray-500">{tx.date.toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-green-600">+ ₹{tx.saved.toFixed(2)}</p>
                                    <p className="text-xs text-gray-500">Saved</p>
                                </div>
                            </div>
                        ))
                    ) : (
                         <p className="text-center text-gray-500 py-8">Your recent transactions will appear here.</p>
                    )}
                 </div>
            </div>
        </div>
    );
};

export default Dashboard;
