const express=require('express');
const mongoose=require('mongoose');
const PORT=process.env.PORT || 8000;
const dotenv = require("dotenv");
dotenv.config();
const app=express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser: true,
    useUnifiedTopology: true
},(error)=>{
    if(error){
        console.log("Error connecting to database:", error);
    }else{
        console.log("Connected to database successfully");
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});