import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: {
            values: ['Employment', 'Business', 'Other'],
            message: '{VALUE} is not a supported income category',
        },
    },
    amount: {
        type: Number,
        min: 0,
        max: 1000000,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    }
}, {timestamps: true});

const Income = mongoose.model( 'Income', incomeSchema );

export default Income;