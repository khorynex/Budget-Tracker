import {useEffect, useState} from 'react';

import {getIncomeCategories, getIncomes} from '../services/incomeApi.js';
import {getExpenseCategories, getExpenses} from '../services/expenseApi.js';

const SummaryCard = () => {
    const [allIncomes, setAllIncomes] = useState([]);
    const [allExpenses, setAllExpenses] = useState([]);
    const [incomeCategories, setIncomeCategories] = useState([]);
    const [expenseCategories, setExpenseCategories] = useState([]);
    const [sumIncomes, setSumIncomes] = useState([]);
    const [sumExpenses, setSumExpenses] = useState([]);
    const [sumInc, setSumInc] = useState( 0 );
    const [sumExp, setSumExp] = useState( 0 );
    const [refresher, setRefresher] = useState( false );
    useEffect(() => {
        const incomeData = getIncomeCategories().then( res => setIncomeCategories( res.data ) );
        const expenseData = getExpenseCategories().then( res => setExpenseCategories( res.data ) );
        const incomes = getIncomes().then( res => setAllIncomes( res.data ) );
        const expenses = getExpenses().then( res => setAllExpenses( res.data ) );
    }, [refresher]);
    useEffect(() => {
        const incomes = [];
        const expenses = [];
        incomeCategories.map( category => incomes.push( { category, sum: allIncomes.filter( data => data.category === category ).reduce( (acc, curr) => acc + Number(curr.amount), 0 ) } ) );
        expenseCategories.map( category => expenses.push( { category, sum: allExpenses.filter( data => data.category === category ).reduce( (acc, curr) => acc + Number(curr.amount), 0 ) } ) );
        setSumIncomes( incomes );
        setSumExpenses( expenses );
        setSumInc(incomes.reduce( (acc, curr) => acc + curr.sum, 0 ));
        setSumExp(expenses.reduce( (acc, curr) => acc + curr.sum, 0 ));
    }, [allIncomes, allExpenses, refresher]);
    return (
        <div className='summary-card'>
            <h3 className='summary-title'>Summary <span className='refresh' onClick={() => setRefresher( !refresher )}>↺</span></h3>
            <div className='summary-columns'>
                <div className='incomes'>
                    <h4>Incomes <span className='sum sum--income'>{sumInc}</span></h4>
                    <div className='inner-incomes'>
                        {sumIncomes.map( (data, index) => <div key={index} className='summary-row'>
                            <span>{data.category}</span><span>{data.sum}</span>
                        </div>)}
                    </div>
                </div>
                <div className='expenses'>
                    <h4>Expenses <span className='sum sum--expense'>{sumExp}</span></h4>
                    <div className='inner-expenses'>
                        {sumExpenses.map( (data, index) => <div key={index} className='summary-row'>
                            <span>{data.category}</span><span>{data.sum}</span>
                        </div>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;