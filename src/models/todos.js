import mongoose, { Schema, model } from "mongoose";


const todoSchema = new Schema({

    title: {
        type: String,
        reqruired: true,
    },

    completed: { 
        type: Boolean,
        default: false,
    },

    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        reqired : true,
    },
 
}, {
    timestamps: true,
})

const Todo = model("Todo", todoSchema);

export default Todo;