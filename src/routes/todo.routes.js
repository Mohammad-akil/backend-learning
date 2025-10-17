import express from "express";
import { createTodo, getTodos } from "../controllers/todo.controller.js";

const router = express.Router();

router.get("/", getTodos);
router.post("/", createTodo);

export default router;
