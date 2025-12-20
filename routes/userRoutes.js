import express from "express";
import { userSignUp, userLogin } from "../controllers/userController.js";

export const router = express.Router();

router.post("/login", userLogin);

router.post("/signup", userSignUp);
