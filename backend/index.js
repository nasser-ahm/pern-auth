import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authroute from './routes/auth.js';

dotenv.config();

const port = process.env.PORT;

const app = express();

app.use(cors({
  origin:"https://pern-auth-uoe1.onrender.com",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());



app.use("/api/auth", authroute);



app.listen(port, ()=> {
    console.log(`server is runing on port ${port}`);
});
