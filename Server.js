import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./Routes/chat.js";
const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);

app.listen(PORT, () => {
    console.log(`server running in ${PORT}`);
    connectDB();
     
});

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("connected with mongodb");
    }
    catch(err){
        console.log("failed connect with db",err);
    }
}

//app.POST("/test",async(req, res) => {
    //const options = {
       // method: "Post",
       // headers: {
         //   "Content-Type": "application/json" ,
         //   "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
       // },
       // body: JSON.stringify({
        //    model: "gpt-4o-mini",
        //    messages: [{
        //        role: "user",
        //        content: "Hello!"
       //     }]
    //    })
   // };

  //  try {
    //   const response = await fetch("https://api.openai.com/v1/chat/completions" , options);
     //  const data = await response.json();
      // reply console.log(data.choices[0].message.content);
    //   res.send(data.choices[0].message.content);
   // } catch(err){
    //    console.log(err);

   // }
//});
