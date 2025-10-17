import dotenv from "dotenv";

import connectDB from "./src/db/index.js";
import express from "express";

import userRouter from "./src/routes/user.routes.js";
import todoRouter from "./src/routes/todo.routes.js";
import subTodoRouter from "./src/routes/sub_todo.routes.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

dotenv.config({
  path: "./.env",
});
connectDB();

app.get("/", (req, res) => {
  res.json({
    message: "Hello World",
  });
});

app.use("/api/users", userRouter);
app.use("/api/todos", todoRouter);
app.use("/api/sub-todos", subTodoRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
