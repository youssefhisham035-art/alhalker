import React, { useState } from 'react';
import { X, FileSpreadsheet, Lock, Upload, Download, Trash2 } from 'lucide-react';
import * as db from '../services/localStore';

const SettingsModal = ({ isOpen, onClose, pinSet, onSetPin, onClearData }) => {
    const [newPin, setNewPin] = useState('');
    const [showPinInput, setShowPinInput] = useState(false);

    if (!isOpen) return null;

    const handleExportCSV = () => {
        const beneficiaries = db.getBeneficiaries();
        // Headers
        let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Add BOM for Excel
        csvContent += "ID,Name,Base Amount,Month,Status,Extra Amount,Date\n";

        // Data rows - Flattening history
        beneficiaries.forEach(ben => {
            const historyKeys = Object.keys(ben.history || {});
            if (historyKeys.length === 0) {
                csvContent += `"${ben.id}","${ben.name}",${ben.baseAmount},"N/A","Unpaid",0,""\n`;
            } else {
                historyKeys.forEach(month => {
                    const record = ben.history[month];
                    csvContent += `"${ben.id}","${ben.name}",${ben.baseAmount},"${month}","${record.received ? 'Paid' : 'Unpaid'}",${record.extraAmount || 0},"${record.date || ''}"\n`;
                });
            }
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "charity_inventory.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSetPin = (e) => {
        e.preventDefault();
        if (newPin.length === 4) {
            onSetPin(newPin);
            setNewPin('');
            setShowPinInput(false);
            alert('تم تفعيل رمز الحماية بنجاح');
        } else {
            alert('يجب أن يتكون الرمز من 4 أرقام');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-dark-card w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">الإعدادات</h2>
                    <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-4">

                    {/* Excel Export */}
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4">
                        <h3 className="font-bold mb-2 flex items-center gap-2">
                            <FileSpreadsheet size={18} className="text-emerald-500" />
                            <span>تصدير البيانات</span>
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">تحميل كشف بجميع العمليات بصيغة Excel/CSV</p>
                        <button
                            onClick={handleExportCSV}
                            className="w-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                        >
                            <Download size={18} />
                            <span>تحميل ملف الإكسل</span>
                        </button>
                    </div>

                    {/* Import / Restore */}
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4">
                        <h3 className="font-bold mb-2 flex items-center gap-2">
                            <Upload size={18} className="text-purple-500" />
                            <span>استعادة نسخة احتياطية</span>
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">استعادة البيانات من ملف (JSON)</p>
                        <label className="w-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-bold py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition">
                            <Upload size={18} />
                            <span>رفع ملف النسخة الاحتياطية</span>
                            <input
                                type="file"
                                accept=".json"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                        try {
                                            const data = JSON.parse(event.target.result);
                                            if (Array.isArray(data)) {
                                                if (window.confirm('سيتم استبدال جميع البيانات الحالية بالبيانات الجديدة. هل أنت متأكد؟')) {
                                                    db.saveBeneficiaries(data);
                                                    alert('تمت استعادة البيانات بنجاح! سيتم إعادة تحميل التطبيق.');
                                                    window.location.reload();
                                                }
                                            } else {
                                                alert('ملف غير صالح. يجب أن يكون ملف JSON يحتوي على قائمة المستفيدين.');
                                            }
                                        } catch (err) {
                                            alert('خطأ في قراءة الملف: ' + err.message);
                                        }
                                    };
                                    reader.readAsText(file);
                                    e.target.value = null; // Reset input
                                }}
                            />
                        </label>
                    </div>

                    {/* Security */}
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4">
                        <h3 className="font-bold mb-2 flex items-center gap-2">
                            <Lock size={18} className="text-blue-500" />
                            <span>الحماية</span>
                        </h3>

                        {!pinSet ? (
                            !showPinInput ? (
                                <button
                                    onClick={() => setShowPinInput(true)}
                                    className="w-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold py-3 rounded-xl"
                                >
                                    تفعيل رمز الدخول
                                </button>
                            ) : (
                                <form onSubmit={handleSetPin} className="flex gap-2">
                                    <input
                                        type="tel"
                                        maxLength={4}
                                        value={newPin}
                                        onChange={(e) => setNewPin(e.target.value)}
                                        placeholder="1234"
                                        className="flex-1 bg-white dark:bg-dark-bg border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-center font-bold tracking-widest"
                                    />
                                    <button type="submit" className="bg-blue-500 text-white px-4 rounded-xl font-bold">حفظ</button>
                                </form>
                            )
                        ) : (
                            <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl">
                                <span className="text-sm font-bold text-blue-700 dark:text-blue-300">التطبيق محمي برمز</span>
                                <button onClick={() => { onSetPin(null); alert('تم إزالة الحماية'); }} className="text-red-500 text-sm font-bold px-2">إزالة</button>
                            </div>
                        )}
                    </div>

                    {/* Danger Zone */}
                    <div className="border border-red-100 dark:border-red-900/30 rounded-2xl p-4 mt-6">
                        <button
                            onClick={onClearData}
                            className="w-full text-red-500 text-sm font-bold flex items-center justify-center gap-2"
                        >
                            <Trash2 size={16} />
                            <span>مسح جميع البيانات (إعادة ضبط)</span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
