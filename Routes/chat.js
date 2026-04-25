import express from "express";
import Thread from "../model/Threads.js";
const router = express.Router();

//
router.post("/test", async(req,res) => {
    try{
        const thread = new Thread({
            threadId: "mpy",
            title: "Testing new thread4"
        });
       const response =  await thread.save();
       res.send(response);

    }catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to save in DB"});
    }
});

// get all threads
router.get("/thread", async(req, res) =>{
    try{
        const threads = await Thread.find({}).sort({updatedAt: -1});
        //descending order of updatedAt// most recented data upward show
        res.json(threads);

    }catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }

});

router.get("/thread/:threadId", async(req,res) => {
    const {threadId} = req.params;
    try{
        const thread = await Thread.findOne({threadId});

        if(!thread){
            req.status(404).json({error: "Thread is not found"});

        }
        res.json(thread.messages);

    }catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
})
    


export default router;

// chat ke liye rout create karna ha 