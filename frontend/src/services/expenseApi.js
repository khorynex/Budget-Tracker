export const getExpenseCategories = async () => {
    const response = await fetch('http://localhost:3000/transactions/expenses/categories');
    const data = await response.json();
    return data;
};

export const getExpenses = async () => {
    const response = await fetch('http://localhost:3000/transactions/expenses');
    const data = await response.json();
    return data;
};

export const createExpense = async ({category, amount, description, date}) => {
    const response = await fetch('http://localhost:3000/transactions/expenses', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({category, amount, description, date}),
    });
    const data = await response.json();
    return data;
};