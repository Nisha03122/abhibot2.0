import mongoose from "mongoose";
const mongooseSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ["User" , "assistent"],
        required: true
    },
    content: {
        type: String,
        required: true,
    },

    timeStamp: {
        type: Date,
        default: Date.now
    }
});

const ThreadSchema = new mongoose.Schema({
    threadId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        default: "New chat"
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt:{
        type: Date,
        default: Date.now
    },

});

export default mongoose.model("Thread", ThreadSchema);

