import mongoose from 'mongoose';

import Expense from '../models/expenseModel.js';

export const getExpenseCategories = (req, res, next) => {
    try {
        const categories = Expense.schema.path('category').enumValues;
        res.status(200).json({success: true, data: categories});
    } catch( err ) {
        next( err );
    }
};

export const getExpenses = async (req, res, next) => {
    try {
        const expenses = await Expense.find();
        res.status(200).json({success: true, data: expenses});
    } catch( err ) {
        next( err );
    }
};

export const createExpense = async (req, res, next) => {
    try {
        const {category, amount, description, date} = req.body;
        const expense = await Expense.create({category, amount, description, date});
        res.status(201).json({success: true, data: expense});
    } catch( err ) {
        next( err );
    }
};