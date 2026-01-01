import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, setMonth, setYear, getYear, getMonth } from 'date-fns';
import { ar } from 'date-fns/locale';

const months = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const DatePicker = ({ currentDate, onDateChange }) => {
    const currentYear = new Date().getFullYear();
    // Range: 5 years past, 40 years future
    const years = Array.from({ length: 46 }, (_, i) => currentYear - 5 + i);

    const handlePrevMonth = () => {
        onDateChange(subMonths(currentDate, 1));
    };

    const handleNextMonth = () => {
        onDateChange(addMonths(currentDate, 1));
    };

    const handleYearChange = (e) => {
        onDateChange(setYear(currentDate, parseInt(e.target.value)));
    };

    const handleMonthChange = (e) => {
        onDateChange(setMonth(currentDate, parseInt(e.target.value)));
    };

    return (
        <div className="bg-white dark:bg-dark-card rounded-3xl p-4 shadow-sm mb-6 transition-colors duration-300">
            <div className="flex items-center justify-between gap-2">
                {/* Previous Month */}
                <button
                    onClick={handlePrevMonth}
                    className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                    <ChevronRight size={20} className="text-gray-600 dark:text-gray-300 rtl:rotate-180" />
                    {/* Note: In RTL, right arrow points left visually if not rotated, but logical Prev is back in time. 
                 Usually Back arrow points Right in RTL? No, Right arrow points Right. 
                 Time moves Right to Left? No, Time moves Left to Right usually.
                 In Calendar: < [Month] > 
                 Left arrow = Previous. Right arrow = Next.
                 Let's stick to ChevronLeft for Prev and ChevronRight for Next universally, 
                 but in RTL layouts, flex-row-reverse might flip positions.
             */}
                </button>

                {/* Year Select */}
                <div className="flex-1 relative">
                    <select
                        value={getYear(currentDate)}
                        onChange={handleYearChange}
                        className="w-full appearance-none bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-bold py-3 px-4 rounded-xl text-center cursor-pointer focus:ring-2 focus:ring-primary-500 outline-none transition-colors"
                    >
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <span className="text-xs text-gray-400">▼</span>
                    </div>
                </div>

                {/* Month Select */}
                <div className="flex-[1.5] relative">
                    <select
                        value={getMonth(currentDate)}
                        onChange={handleMonthChange}
                        className="w-full appearance-none bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-bold py-3 px-4 rounded-xl text-center cursor-pointer focus:ring-2 focus:ring-primary-500 outline-none transition-colors"
                    >
                        {months.map((month, index) => (
                            <option key={index} value={index}>{month}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <span className="text-xs text-gray-400">▼</span>
                    </div>
                </div>

                {/* Next Month */}
                <button
                    onClick={handleNextMonth}
                    className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                    <ChevronLeft size={20} className="text-gray-600 dark:text-gray-300 rtl:rotate-180" />
                </button>
            </div>
        </div>
    );
};

export default DatePicker;
