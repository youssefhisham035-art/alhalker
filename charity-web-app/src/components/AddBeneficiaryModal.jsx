import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const AddBeneficiaryModal = ({ isOpen, onClose, onSave, editingBeneficiary }) => {
    const [name, setName] = useState('');
    const [baseAmount, setBaseAmount] = useState('');

    useEffect(() => {
        if (editingBeneficiary) {
            setName(editingBeneficiary.name);
            setBaseAmount(editingBeneficiary.baseAmount);
        } else {
            setName('');
            setBaseAmount('');
        }
    }, [editingBeneficiary, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            id: editingBeneficiary?.id,
            name,
            baseAmount: parseFloat(baseAmount) || 0
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white dark:bg-dark-card w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">{editingBeneficiary ? 'تعديل مستفيد' : 'إضافة مستفيد'}</h2>
                    <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">اسم المستفيد</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl p-4 text-lg focus:ring-2 focus:ring-primary-500"
                            placeholder="الاسم الثلاثي"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">المبلغ الأساسي</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={baseAmount}
                                onChange={(e) => setBaseAmount(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl p-4 text-lg focus:ring-2 focus:ring-primary-500 pl-16"
                                placeholder="0.00"
                                required
                            />
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">ج.م</span>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 mt-4">
                        <Save size={20} />
                        <span>حفظ</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBeneficiaryModal;
