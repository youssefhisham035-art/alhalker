const STORE_KEY = 'charity_app_data';

export const getBeneficiaries = () => {
    try {
        const data = localStorage.getItem(STORE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error loading data', e);
        return [];
    }
};

export const saveBeneficiaries = (beneficiaries) => {
    localStorage.setItem(STORE_KEY, JSON.stringify(beneficiaries));
};

export const addBeneficiary = (ben) => {
    const current = getBeneficiaries();
    const newItem = { ...ben, id: ben.id || Date.now().toString(), history: {} };
    const updated = [...current, newItem];
    saveBeneficiaries(updated);
    return updated;
};

export const updateBeneficiary = (ben) => {
    const current = getBeneficiaries();
    const updated = current.map(b => b.id === ben.id ? { ...b, ...ben } : b);
    saveBeneficiaries(updated);
    return updated;
};

export const deleteBeneficiary = (id) => {
    const current = getBeneficiaries();
    const updated = current.filter(b => b.id !== id);
    saveBeneficiaries(updated);
    return updated;
};

export const togglePayment = (id, monthKey, status) => {
    const current = getBeneficiaries();
    const updated = current.map(b => {
        if (b.id === id) {
            const history = b.history || {};
            return {
                ...b,
                history: {
                    ...history,
                    [monthKey]: {
                        received: status,
                        date: status ? new Date().toISOString() : null,
                        extraAmount: 0 // Could be passed in future
                    }
                }
            };
        }
        return b;
    });
    saveBeneficiaries(updated);
    return updated;
};
