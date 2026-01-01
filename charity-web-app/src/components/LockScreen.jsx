import React, { useState } from 'react';
import { Lock } from 'lucide-react';

const LockScreen = ({ onUnlock }) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);

    const handlePinChange = (val) => {
        if (val.length > 4) return;
        setPin(val);

        if (val.length === 4) {
            // Small delay for UX
            setTimeout(() => {
                const isValid = onUnlock(val);
                if (!isValid) {
                    setError(true);
                    setPin('');
                }
            }, 100);
        } else {
            setError(false);
        }
    };

    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'DEL'];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent">
            <div className="mb-8 flex flex-col items-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-500 ${error ? 'bg-red-100 text-red-500 animate-shake' : 'bg-emerald-100 text-emerald-600'}`}>
                    <Lock size={32} />
                </div>
                <h1 className="text-xl font-bold dark:text-white mb-2">سجل الخير</h1>
                <p className="text-gray-500 text-sm">أدخل رمز المرور للمتابعة</p>
            </div>

            {/* Pin Dots */}
            <div className="flex gap-4 mb-10">
                {[0, 1, 2, 3].map(i => (
                    <div key={i} className={`w-4 h-4 rounded-full transition-all duration-300 ${i < pin.length ? 'bg-emerald-500 scale-110' : 'bg-gray-300 dark:bg-gray-700'}`} />
                ))}
            </div>

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-6 w-full max-w-xs">
                {keys.map((k, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            if (k === 'DEL') {
                                setPin(prev => prev.slice(0, -1));
                            } else if (k !== '') {
                                handlePinChange(pin + k);
                            }
                        }}
                        className={`w-16 h-16 rounded-full text-xl font-bold transition-all active:scale-90 flex items-center justify-center
                        ${k === '' ? 'invisible' : 'bg-white dark:bg-dark-card shadow-sm dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'}
                    `}
                    >
                        {k === 'DEL' ? '⌫' : k}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LockScreen;
