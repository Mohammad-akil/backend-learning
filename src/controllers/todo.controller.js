import { Todo } from "../models/todo.models.js";

export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json(todo);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
