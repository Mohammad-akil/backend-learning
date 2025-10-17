import express from "express";
import {
  createSubTodo,
  getSubTodos,
} from "../controllers/sub_todo.controller.js";

const router = express.Router();

router.get("/", getSubTodos);
router.post("/", createSubTodo);

export default router;
