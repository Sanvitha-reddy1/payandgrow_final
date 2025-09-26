import React from 'react';
import { Page } from '../../types';
import HomeIcon from '../icons/HomeIcon';
import WalletIcon from '../icons/WalletIcon';
import PaymentIcon from '../icons/PaymentIcon';
import DashboardIcon from '../icons/DashboardIcon';

interface BottomNavProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

interface NavItemProps {
    page: Page;
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ page, label, icon, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'}`}
        >
            {icon}
            <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, setCurrentPage }) => {
    const navItems = [
        { page: Page.Home, label: 'Home', icon: <HomeIcon /> },
        { page: Page.Wallet, label: 'Wallet', icon: <WalletIcon /> },
        { page: Page.Payment, label: 'Payment', icon: <PaymentIcon /> },
        { page: Page.Dashboard, label: 'Dashboard', icon: <DashboardIcon /> },
    ];

    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-top">
            <div className="flex justify-around max-w-3xl mx-auto">
                {navItems.map(item => (
                    <NavItem
                        key={item.page}
                        page={item.page}
                        label={item.label}
                        icon={item.icon}
                        isActive={currentPage === item.page}
                        onClick={() => setCurrentPage(item.page)}
                    />
                ))}
            </div>
        </footer>
    );
};

export default BottomNav;