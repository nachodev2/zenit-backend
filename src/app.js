import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { version } from 'react';


dotenv.config();


const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ status: 'API Zenit Online', version: '1.0.0' });
});


export default app;