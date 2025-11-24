import Todo from "../models/todos.js";
import { Router } from "express";
import * as todoController from "../controllers/todo.js";
import { proctect } from "../middlewares/auth.js";


const router = Router();

router.post("/api/todos", proctect ,todoController.createTodo);
router.get("/api/todos/", proctect , todoController.getTodos );
router.put("/api/todos/:id", proctect , todoController.updateTodo);
router.delete("/api/todos/:id",proctect, todoController.deleteTodo);

export default router;