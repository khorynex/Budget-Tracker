import express from 'express';
import { getIncomeCategories, getIncomes, createIncome } from '../controllers/incomeController.js';
import { getExpenseCategories, getExpenses, createExpense } from '../controllers/expenseController.js';

const transactionRouter = express.Router();

transactionRouter.get( '/incomes/categories', getIncomeCategories );
transactionRouter.get( '/incomes', getIncomes );
transactionRouter.post( '/incomes', createIncome );

transactionRouter.get( '/expenses/categories', getExpenseCategories );
transactionRouter.get( '/expenses', getExpenses );
transactionRouter.post( '/expenses', createExpense );

export default transactionRouter;