
import React from 'react';

interface AINotificationProps {
    message: string;
    isLoading: boolean;
}

const AINotification: React.FC<AINotificationProps> = ({ message, isLoading }) => {
    return (
        <div className="p-4 bg-green-100 border-l-4 border-green-500 rounded-r-lg flex items-start space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <div>
                <h3 className="font-bold text-green-800">AI Insight</h3>
                {isLoading ? (
                    <div className="h-5 w-48 bg-green-200 rounded animate-pulse"></div>
                ) : (
                    <p className="text-sm text-green-700">{message}</p>
                )}
            </div>
        </div>
    );
};

export default AINotification;
