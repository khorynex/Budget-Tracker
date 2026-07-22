import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import logger from './middlewares/logger.js';
import connectToDatabase from './databases/mongoDB.js';
import transactionRouter from './routes/transactionRouter.js';

const app = express();
app.use( express.json() );
app.use( cors() );

app.use( logger );

app.use( '/transactions', transactionRouter );

const port = process.env.PORT;
app.listen( port, async () => {
    console.log( `Backend running on port: ${port}` );
    await connectToDatabase();
});

export default app;