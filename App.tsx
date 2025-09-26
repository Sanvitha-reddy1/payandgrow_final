// Fix: Create full content for App.tsx to serve as the main application component.
import React, { useState, useEffect, useCallback } from 'react';
import { Page, User, Transaction } from './types';
import Home from './components/pages/Home';
import Wallet from './components/pages/Wallet';
import Payment from './components/pages/Payment';
import Dashboard from './components/pages/Dashboard';
import BottomNav from './components/shared/BottomNav';
import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';
import TargetModal from './components/shared/TargetModal';
import UpiPinModal from './components/shared/UpiPinModal';
import PaymentSuccess from './components/shared/PaymentSuccess';
import { getSavingsInsight } from './services/geminiService';
import WithdrawModal from './components/shared/WithdrawModal';

const initialPaymentState = {
    isPinModalVisible: false,
    isPaymentSuccessVisible: false,
    pinError: '',
    amountToPay: 0,
    lastTransaction: { paid: 0, saved: 0 },
    recipient: '',
};

const App: React.FC = () => {
    // App State
    const [user, setUser] = useState<User | null>(null);
    const [isLoginView, setIsLoginView] = useState(true);
    const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
    
    // Financial State
    const [mainBalance, setMainBalance] = useState(10000);
    const [savingsBalance, setSavingsBalance] = useState(0);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [savingsMultiplier, setSavingsMultiplier] = useState(1);
    
    // Goal & AI State
    const [savingsTarget, setSavingsTarget] = useState<number | null>(null);
    const [aiMessage, setAiMessage] = useState<string>("Set a savings goal to get started!");
    const [isFetchingAiMessage, setIsFetchingAiMessage] = useState(false);
    
    // Badges State
    const [badges, setBadges] = useState({ bronze: 0, silver: 0, gold: 0 });
    
    // Payment & Withdraw Flow State
    const [paymentState, setPaymentState] = useState(initialPaymentState);
    const [isWithdrawModalVisible, setIsWithdrawModalVisible] = useState(false);

    const fetchAiInsight = useCallback(async (lastSaved: number) => {
        if (!savingsTarget || !process.env.API_KEY) return;
        setIsFetchingAiMessage(true);
        try {
            const insight = await getSavingsInsight(savingsTarget, savingsBalance, lastSaved);
            setAiMessage(insight);
        } catch (error) {
            console.error("Failed to fetch AI insight:", error);
            setAiMessage("Keep up the great savings habit!");
        } finally {
            setIsFetchingAiMessage(false);
        }
    }, [savingsTarget, savingsBalance]);

    const handlePaymentExecution = (amountToPay: number) => {
        const roundedUpAmount = Math.ceil(amountToPay / 10) * 10;
        const baseSavedAmount = roundedUpAmount > amountToPay ? roundedUpAmount - amountToPay : 0;
        const finalSavedAmount = baseSavedAmount * savingsMultiplier;
        const totalDeduction = amountToPay + finalSavedAmount;

        if (mainBalance >= totalDeduction) {
            setMainBalance(prev => prev - totalDeduction);
            setSavingsBalance(prev => prev + finalSavedAmount);
            
            const newTransaction: Transaction = {
                id: Date.now(),
                amount: amountToPay,
                saved: finalSavedAmount,
                date: new Date()
            };
            setTransactions(prev => [...prev, newTransaction]);
            
            fetchAiInsight(finalSavedAmount);

            return { totalPaidByUser: totalDeduction, amountSaved: finalSavedAmount };
        } else {
            alert("Insufficient balance for this transaction!");
            return { totalPaidByUser: 0, amountSaved: 0 };
        }
    };

    const handleInitiatePayment = (amount: number, recipient: string) => {
        setPaymentState({
            ...paymentState,
            isPinModalVisible: true,
            amountToPay: amount,
            recipient,
            pinError: '',
        });
    };

    const handlePinVerification = (pin: string) => {
        if (user && user.upiPin === pin) {
            const { totalPaidByUser, amountSaved } = handlePaymentExecution(paymentState.amountToPay);
            if (totalPaidByUser > 0) {
                 setPaymentState(prev => ({
                    ...prev,
                    isPinModalVisible: false,
                    isPaymentSuccessVisible: true,
                    lastTransaction: { paid: totalPaidByUser, saved: amountSaved }
                }));
            } else {
                 handleClosePinModal();
            }
        } else {
            setPaymentState(prev => ({...prev, pinError: 'Incorrect PIN. Please try again.'}));
        }
    };
    
    const handleClosePinModal = () => {
        setPaymentState(prev => ({...prev, isPinModalVisible: false, pinError: ''}));
    };

    const handlePaymentDone = () => {
        setPaymentState(initialPaymentState);
        setCurrentPage(Page.Home);
    };
    
    const handleWithdraw = (amount: number) => {
        if (amount > 0 && amount <= savingsBalance) {
            setMainBalance(prev => prev + amount);
            setSavingsBalance(prev => prev - amount);
            alert(`Successfully withdrew ₹${amount.toFixed(2)} to your main balance.`);
            setIsWithdrawModalVisible(false);
        } else if (amount > savingsBalance) {
            alert("Withdrawal amount cannot exceed your savings balance.");
        } else {
            alert("Please enter a valid amount to withdraw.");
        }
    };

    const handleLogout = () => {
        setUser(null);
        setSavingsTarget(null);
        setCurrentPage(Page.Home);
    };
    
    useEffect(() => {
        let totalBronze = Math.floor(savingsBalance / 100);
        const gold = Math.floor(totalBronze / 9);
        totalBronze %= 9;
        const silver = Math.floor(totalBronze / 3);
        totalBronze %= 3;
        
        setBadges({ bronze: totalBronze, silver, gold });
    }, [savingsBalance]);

    const renderPage = () => {
        switch (currentPage) {
            case Page.Home:
                return <Home 
                    user={user}
                    mainBalance={mainBalance}
                    savingsBalance={savingsBalance}
                    badges={badges}
                    aiMessage={aiMessage}
                    isFetchingAiMessage={isFetchingAiMessage}
                    onWithdraw={() => setIsWithdrawModalVisible(true)}
                    onLogout={handleLogout}
                    savingsMultiplier={savingsMultiplier}
                    onMultiplierChange={setSavingsMultiplier}
                />;
            case Page.Wallet:
                return <Wallet badges={badges} />;
            case Page.Payment:
                return <Payment onInitiatePayment={handleInitiatePayment} />;
            case Page.Dashboard:
                return <Dashboard transactions={transactions} />;
            default:
                return <Home 
                    user={user}
                    mainBalance={mainBalance}
                    savingsBalance={savingsBalance}
                    badges={badges}
                    aiMessage={aiMessage}
                    isFetchingAiMessage={isFetchingAiMessage}
                    onWithdraw={() => setIsWithdrawModalVisible(true)}
                    onLogout={handleLogout}
                    savingsMultiplier={savingsMultiplier}
                    onMultiplierChange={setSavingsMultiplier}
                />;
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
                {isLoginView ? 
                    <SignIn onLogin={setUser} onSwitch={() => setIsLoginView(false)} /> :
                    <SignUp onSignUp={setUser} onSwitch={() => setIsLoginView(true)} />
                }
            </div>
        );
    }
    
    if (!savingsTarget) {
        return <TargetModal onSetTarget={setSavingsTarget} />;
    }

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <main className="max-w-3xl mx-auto p-4 pb-24">
                {renderPage()}
            </main>
            <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
            
            {paymentState.isPinModalVisible && <UpiPinModal 
                onSubmit={handlePinVerification} 
                onClose={handleClosePinModal}
                error={paymentState.pinError}
             />}
            {paymentState.isPaymentSuccessVisible && <PaymentSuccess 
                amountPaid={paymentState.lastTransaction.paid}
                onDone={handlePaymentDone} 
            />}
            {isWithdrawModalVisible && <WithdrawModal
                savingsBalance={savingsBalance}
                onClose={() => setIsWithdrawModalVisible(false)}
                onWithdraw={handleWithdraw}
            />}
        </div>
    );
}

export default App;