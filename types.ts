// Fix: Create full content for types.ts to define shared interfaces and enums.
export interface User {
    name: string;
    email: string;
    upiPin: string;
}

export interface Transaction {
    id: number;
    amount: number;
    saved: number;
    date: Date;
}

export enum Page {
    Home = 'Home',
    Wallet = 'Wallet',
    Payment = 'Payment',
    Dashboard = 'Dashboard'
}

export enum Badge {
    Bronze = 'Bronze',
    Silver = 'Silver',
    Gold = 'Gold'
}

export interface Discount {
    badge: Badge;
    description: string;
    brands: string[];
}