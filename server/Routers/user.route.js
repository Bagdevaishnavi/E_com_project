import { Router } from "express";
import { alluser, deleteuser, loginuser, Registeruser, updateuser } from "../controllers/usercontroller.js";
import { uservalidation} from "../middlewares/uservalidation.js";
import { verifyAdmin, verifytoken, verifyUser } from "../middlewares/adminauth.js";
import { profile } from "node:console";

const userRouter = Router();

userRouter.post("/register", uservalidation, Registeruser);

userRouter.post('/login', loginuser);

userRouter.get('/getalluser', verifytoken, verifyAdmin, alluser);

userRouter.get('/profile/:id', verifytoken, verifyUser, profile);

userRouter.patch('/update/:id', verifytoken, verifyUser, updateuser);

userRouter.delete('/delete/:id', verifytoken, verifyUser, deleteuser);



export default userRouter;