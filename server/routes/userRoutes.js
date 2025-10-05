import express from 'express'
import { register,login, isAuth, logout,otp,verify } from '../controller/userController.js';
import authUser from '../middleware/authUser.js';

const userRouter = express.Router();
console.log("User Routes Loaded");
userRouter.post('/register', register);
userRouter.post('/otp', otp );
userRouter.post('/verify', verify );
userRouter.post('/login', login);
userRouter.post('/logout', logout);
userRouter.get('/is-auth',authUser,isAuth); //,
userRouter.get('/next',authUser, logout);


export default userRouter;