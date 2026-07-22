export const getIncomeCategories = async () => {
    const response = await fetch('http://localhost:3000/transactions/incomes/categories');
    const data = await response.json();
    return data;
};

export const getIncomes = async () => {
    const response = await fetch('http://localhost:3000/transactions/incomes');
    const data = await response.json();
    return data;
};

export const createIncome = async ({category, amount, description, date}) => {
    const response = await fetch('http://localhost:3000/transactions/incomes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({category, amount, description, date}),
    });
    const data = await response.json();
    return data;
};