require("dotenv").config();
const express=require("express");
const app=express();
const connectDb=require("./config/db");

app.use(express.json());

const PORT=process.env.PORT|5000;
const startServer=async()=>{ 
   try {
      await connectDb();
    app.listen(PORT,()=>{
     console.log(`Server is running on ${PORT}`)
    })
   } catch (error) {
    console.error(error.message);
   }
}
startServer();