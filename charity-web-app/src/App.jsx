import { useState, useEffect, useMemo } from 'react'
import { Plus, Filter, Search, X } from 'lucide-react'
import { format } from 'date-fns'
import Layout from './components/Layout'
import DatePicker from './components/DatePicker'
import StatsCard from './components/StatsCard'
import BeneficiaryCard from './components/BeneficiaryCard'
import AddBeneficiaryModal from './components/AddBeneficiaryModal'
import * as db from './services/localStore'
import SettingsModal from './components/SettingsModal'
import LockScreen from './components/LockScreen'

function App() {
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ||
                (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
        return false;
    });

    const [currentDate, setCurrentDate] = useState(new Date());
    const [beneficiaries, setBeneficiaries] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBen, setEditingBen] = useState(null);

    const filteredBeneficiaries = useMemo(() => {
        if (!searchQuery) return beneficiaries;
        return beneficiaries.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [beneficiaries, searchQuery]);

    // Security State
    const [pin, setPin] = useState(() => localStorage.getItem('app_pin'));
    const [isLocked, setIsLocked] = useState(() => !!localStorage.getItem('app_pin'));
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    // Load initial data
    useEffect(() => {
        setBeneficiaries(db.getBeneficiaries());
    }, []);

    // Theme effect
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const toggleTheme = () => setDarkMode(!darkMode);

    // Security Actions
    const handleSetPin = (newPin) => {
        if (newPin) {
            localStorage.setItem('app_pin', newPin);
            setPin(newPin);
        } else {
            localStorage.removeItem('app_pin');
            setPin(null);
        }
    };

    const handleUnlock = (inputPin) => {
        if (inputPin === pin) {
            setIsLocked(false);
            return true;
        }
        return false;
    };

    const handleClearData = () => {
        if (window.confirm('WARNING: This will delete ALL data separately! are you sure?')) {
            localStorage.removeItem('charity_app_data');
            setBeneficiaries([]);
            setIsSettingsOpen(false);
        }
    };

    // Derived state
    const currentMonthKey = format(currentDate, 'yyyy-MM');

    const stats = useMemo(() => {
        let receivedCount = 0;
        let receivedAmount = 0;
        let remaining = 0;

        beneficiaries.forEach(ben => {
            const hist = ben.history?.[currentMonthKey];
            if (hist?.received) {
                receivedCount++;
                receivedAmount += (ben.baseAmount + (hist.extraAmount || 0));
            } else {
                remaining++;
            }
        });

        return { receivedCount, receivedAmount, remaining };
    }, [beneficiaries, currentMonthKey]);

    // Actions
    const handleSave = (ben) => {
        if (ben.id) {
            setBeneficiaries(db.updateBeneficiary(ben));
        } else {
            setBeneficiaries(db.addBeneficiary(ben));
        }
        setEditingBen(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('هل أنت متأكد من الحذف؟')) {
            setBeneficiaries(db.deleteBeneficiary(id));
        }
    };

    const handleEdit = (ben) => {
        setEditingBen(ben);
        setIsModalOpen(true);
    };

    const handleTogglePayment = (id, status) => {
        setBeneficiaries(db.togglePayment(id, currentMonthKey, status));
    };

    const openAddModal = () => {
        setEditingBen(null);
        setIsModalOpen(true);
    };

    if (isLocked) {
        return <LockScreen onUnlock={handleUnlock} />;
    }

    return (
        <Layout darkMode={darkMode} toggleTheme={toggleTheme} onOpenSettings={() => setIsSettingsOpen(true)}>
            <DatePicker currentDate={currentDate} onDateChange={setCurrentDate} />

            <StatsCard
                remainingCount={stats.remaining}
                receivedAmount={stats.receivedAmount}
                receivedCount={stats.receivedCount}
            />

            {/* Action Buttons */}
            <button
                onClick={openAddModal}
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 mb-8 transition-transform active:scale-95"
            >
                <Plus size={24} strokeWidth={2.5} />
                <span>إضافة مستفيد...</span>
            </button>

            {/* Search Bar */}
            <div className="mb-4 relative">
                <input
                    type="text"
                    placeholder="بحث عن مستفيد..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-dark-card border-none rounded-2xl py-3.5 px-12 shadow-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
                />
                <div className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400">
                    <Search size={20} />
                </div>
                {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400 p-1">
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* List */}
            <div>
                {filteredBeneficiaries.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 opacity-50">
                        <Search size={48} className="text-gray-300 dark:text-gray-600 mb-2" strokeWidth={1.5} />
                        <p className="text-gray-400 dark:text-gray-500 font-medium">{searchQuery ? 'لا يوجد نتائج للبحث' : 'لا يوجد مستفيدين'}</p>
                    </div>
                ) : (
                    filteredBeneficiaries.map(ben => (
                        <BeneficiaryCard
                            key={ben.id}
                            beneficiary={ben}
                            currentMonthKey={currentMonthKey}
                            onMarkPaid={handleTogglePayment}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            <AddBeneficiaryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                editingBeneficiary={editingBen}
            />

            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                pinSet={!!pin}
                onSetPin={handleSetPin}
                onClearData={handleClearData}
            />

        </Layout>
    )
}



export default App
