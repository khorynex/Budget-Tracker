import react, {useEffect, useState} from 'react';

import {getIncomeCategories, createIncome} from '../services/incomeApi.js';
import {getExpenseCategories, createExpense} from '../services/expenseApi.js';

const AddCard = () => {
    const [isExpense, setIsExpense] = useState(false);
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const handleIncomeSubmit = async () => {
        const data = await createIncome({category, amount, description, date});
        console.log( 'Income Successfully Submitted' );
        setCategory(categories[0]);
        setAmount('');
        setDescription('');
        setDate('');
        return data;
    };
    const handleExpenseSubmit = async () => {
        const data = await createExpense({category, amount, description, date});
        console.log( 'Expense Successfully Submitted' );
        setCategory(categories[0]);
        setAmount('');
        setDescription('');
        setDate('');
        return data;
    };
    useEffect( () => {
        if( isExpense ) {
            const data = getExpenseCategories().then( response =>  {
                setCategories( response.data );
                setCategory( response.data[0] );
            });
        } else {
            const data = getIncomeCategories().then( response => {
                setCategories( response.data );
                setCategory( response.data[0] );
            });
        }
    }, [isExpense] );
    return (
        <div className='add-card'>
            <h3>Add Transaction</h3>
            <div className='transaction-types'>
                <div className={isExpense ? 'income' : 'active income'} onClick={() => setIsExpense(false)}>Income</div>
                <div className={isExpense ? 'active expense' : 'expense'} onClick={() => setIsExpense(true)}>Expense</div>
            </div>
            <div className='transaction-inputs'>
                <div>
                    <label htmlFor="category">Category</label>
                    <select id='category' defaultValue={category} onChange={e => setCategory(e.target.value)}>
                        {categories.map( (income, index) => <option key={index}>{income}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor='amount'>Amount</label>
                    <input id='amount' type='text' value={amount} onChange={e => setAmount(e.target.value)}/>
                </div>
                <div>
                    <label htmlFor='description'>Description</label>
                    <input id='description' type='text' value={description} onChange={e => setDescription(e.target.value)}/>
                </div>
                <div>
                    <label htmlFor='date'>Date</label>
                    <input id='date' type='date' value={date} onChange={e => setDate(e.target.value)}/>
                </div>
            </div>
            <button className='add-btn' onClick={isExpense ? handleExpenseSubmit : handleIncomeSubmit}>Add Transaction</button>
        </div>
    );
};

export default AddCard;