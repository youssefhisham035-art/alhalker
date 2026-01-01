import React from 'react';
import { User, CheckCircle2, Circle, MoreVertical, Edit, Trash2, DollarSign } from 'lucide-react';

const BeneficiaryCard = ({ beneficiary, currentMonthKey, onMarkPaid, onEdit, onDelete }) => {
    const history = beneficiary.history || {};
    const monthData = history[currentMonthKey] || {};
    const isPaid = monthData.received;

    // Format amount
    const amount = monthData.extraAmount
        ? beneficiary.baseAmount + monthData.extraAmount
        : beneficiary.baseAmount;

    return (
        <div className="bg-white dark:bg-dark-card rounded-2xl p-4 mb-3 shadow-sm border border-transparent hover:border-gray-100 dark:hover:border-gray-700 transition-all">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-full ${isPaid ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-500'} transition-colors`}>
                        <User size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-100">{beneficiary.name}</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                            <span>الأساسي:</span>
                            <span className="font-mono">{beneficiary.baseAmount}</span>
                        </div>
                    </div>
                </div>

                <button className="text-gray-400 p-1">
                    <MoreVertical size={18} />
                </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onMarkPaid(beneficiary.id, !isPaid)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold transition-all ${isPaid
                                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200'
                            }`}
                    >
                        {isPaid ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                        <span>{isPaid ? 'تم الصرف' : 'صرف'}</span>
                    </button>

                    {isPaid && (
                        <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                            {amount} ج.م
                        </span>
                    )}
                </div>

                {/* Actions (Hidden by default or shown on swipe/long press in real app, but here visible for simplicity) */}
                <div className="flex gap-2">
                    <button onClick={() => onEdit(beneficiary)} className="p-2 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                        <Edit size={16} />
                    </button>
                    <button onClick={() => onDelete(beneficiary.id)} className="p-2 rounded-lg bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BeneficiaryCard;
