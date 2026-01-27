import express from "express";
import { showLogin, login, logout } from "../controllers/authController.js";

const router = express.Router();

router.get("/login", showLogin);
router.post("/login", login);
router.get("/logout", logout); // use GET since your link is <a href="/auth/logout">

export default router;
