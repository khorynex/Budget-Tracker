import mongoose from 'mongoose';

import Income from '../models/incomeModel.js';

export const getIncomeCategories = (req, res, next) => {
    try {
        const categories = Income.schema.path('category').enumValues;
        res.status(200).json({success: true, data: categories});
    } catch( err ) {
        next( err );
    }
};

export const getIncomes = async (req, res, next) => {
    try {
        const incomes = await Income.find();
        res.status(200).json({success: true, data: incomes});
    } catch( err ) {
        next( err );
    }
};

export const createIncome = async (req, res, next) => {
    try {
        const {category, amount, description, date} = req.body;
        const income = await Income.create({category, amount, description, date});
        res.status(201).json({success: true, data: income});
    } catch( err ) {
        next( err );
    }
};