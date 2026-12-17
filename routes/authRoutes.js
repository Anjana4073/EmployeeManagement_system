import express from 'express';
import { loginUser, registerUser } from '../controllers/authController.js';

const router=express.Router();

router.post('/register',registerUser);
//login routes

router.post('/login',loginUser)
 export default router;
