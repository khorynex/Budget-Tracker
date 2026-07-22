import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: {
            values: ['Transport', 'Entertainment', 'Food and Groceries', 'Personal Care', 'Other' ],
            message: '{VALUE} is not a supported expense category',
        },
        required: true,
    },
    amount: {
        type: Number,
        min: 0,
        max: 1000000,
        required: true,
    },
    description: {
        type: String,
    },
    date: {
        type: String,
        required: true,
    }
}, {timestamps: true});

const Expense = mongoose.model( 'Expense', expenseSchema );

export default Expense;