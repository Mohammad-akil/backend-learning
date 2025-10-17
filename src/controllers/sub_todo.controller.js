import { SubTodo } from "../models/sub_todo.models.js";

export const createSubTodo = async (req, res) => {
  try {
    const subTodo = await SubTodo.create(req.body);
    res.status(201).json(subTodo);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const getSubTodos = async (req, res) => {
  try {
    const subTodos = await SubTodo.find();
    res.status(200).json(subTodos);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
