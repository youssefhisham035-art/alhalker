import React from 'react';
import { Users, Check } from 'lucide-react';

const StatsCard = ({ remainingCount = 0, receivedAmount = 0, receivedCount = 0 }) => {
    return (
        <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Remaining Card - Darker/Secondary */}
            <div className="bg-white dark:bg-dark-card rounded-3xl p-5 shadow-sm relative overflow-hidden group transition-all duration-300 border-2 border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                <div className="flex flex-col h-full justify-between">
                    <div className="flex justify-end mb-2">
                        <Users className="text-gray-400 group-hover:text-gray-600 transition-colors" size={20} />
                    </div>
                    <div>
                        <span className="text-gray-500 text-sm font-medium">متبقي</span>
                        <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-3xl font-bold text-gray-800 dark:text-white">{remainingCount}</span>
                            <span className="text-xs text-gray-400">شخص</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Received Card - Primary/Success */}
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-3xl p-5 shadow-sm relative overflow-hidden border-2 border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/50 transition-all duration-300">
                <div className="flex flex-col h-full justify-between">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-white dark:bg-dark-bg px-2 py-1 rounded-full shadow-sm">
                            <Check size={12} strokeWidth={3} />
                            <span>تم الصرف</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-0 mt-1 flex-row-reverse justify-end">
                            <span className="text-xs text-emerald-600/70 dark:text-emerald-400/70 mr-1">.ج.م</span>
                            <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{receivedAmount.toLocaleString()}</span>
                        </div>
                        <span className="text-xs text-emerald-600/60 dark:text-emerald-400/60 font-medium">{receivedCount} مستفيد</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
