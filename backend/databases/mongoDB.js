import mongoose from 'mongoose';

const connectToDatabase = async () => {
    try {
        const connect = await mongoose.connect( process.env.MONGO_URI );
        console.log( 'MongoDB connected' );
    } catch( err ) {
        console.error( err );
        process.exit( 1 );
    }
};

export default connectToDatabase;