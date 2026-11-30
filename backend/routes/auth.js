import pool from "../config/db.js";
import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';
import {protect} from '../middleware/protect.js';


const router = express.Router();


const cookiesOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
}

const generateToken = (id) => {
    return jwt.sign({id} , process.env.JWT_SECRET, {
        expiresIn : '30d'
    });
}


// register 


router.post('/register' , async (req, res) => {
    const {name, email, password} = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({message: 'please provide all required fileds'});
    }
    const existedUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existedUser.rows.length > 0) {
        return res.status(400).json('user already existed');
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    
        const newuser = await pool.query("INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING id, name, email", [name, email, hashedpassword]);
        const token = generateToken(newuser.rows[0].id);
        res.cookie('token', token, cookiesOptions);
        return res.status(201).json({user: newuser.rows[0]});
  


});


router.post('/login', async (req, res) => {
    const {email, password} = req.body;
    if (!email || !password) {
      return  res.status(400).json('invalid email or password');
    }
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (user.rows.length === 0) {
        return res.status(400).json("user does not existe plz sign in");
    };
    const userData = user.rows[0];
    const usermatch =  await bcrypt.compare(password, userData.password);

    if (!usermatch) {
      return  res.status(400).json({message: "invalide password or email"});
    }
    const token = generateToken(userData.id);
    res.cookie('token', token, cookiesOptions);
    res.json({user : {id : userData.id, name: userData.name, email:userData.email}});
});


// me 

router.get('/me', protect , async (req, res) => {
    res.json(req.user);
});


// logout 

router.post('/logout', (req,res)=> {
    res.cookie('token', '', {...cookiesOptions, maxAge: 1 });
    res.json({message: 'logged out successfully'});
});


export default router;