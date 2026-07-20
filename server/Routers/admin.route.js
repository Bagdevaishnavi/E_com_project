import { Router } from "express";
import { validation } from "../middlewares/uservalidation.js";
import { login, register } from "../controllers/usercontroller.js";

const adminRouter = Router();

adminRouter.post("/admin/register", validation, register);
adminRouter.post("/admin/login", login);

export default adminRouter;