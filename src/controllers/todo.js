import Todo from "../models/todos.js";


export async function createTodo(req, res) {

    //validate input ;

    const { title } = req.body;
    // console.log(req.body.title);


    const todo = await Todo.create({ title: title, userId: req.user._id });

    return res.status(201).json({ todo });

}

export async function getTodos(req, res) {

    //  we need to validate path params

    const todos = await Todo.find({ userId: req.user._id });
    res.status(200).json({ todos });
}

export async function updateTodo(req, res) {

    const todoId = req.params.id;
    const todo = await Todo.findById({ _id: todoId, userId: req.user._id }); // also checking if the one updting is same as the owner of the todo
    if (!todo) return res.status(404).json({ message: "no such todo found" });
    if (req.body.title !== undefined) todo.title = req.body.title;
    if (req.body.completed !== undefined) todo.completed = req.body.completed;
    await todo.save();

    res.status(200).json(todo);

}


export async function deleteTodo(req, res) {


    const todoId = req.params.id;
    const deletedInfo = await Todo.deleteOne({_id : todoId, userId : req.user._id});

    console.log(deletedInfo);
    res.status(200).json({message : "deleted", deletedInfo});


}