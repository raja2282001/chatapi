const express=require('express');
const mongoose=require('mongoose');
const PORT=process.env.PORT || 8000;
const dotenv = require("dotenv");
const socketio = require("socket.io");
const cors = require("cors");
const http = require("http");
const bodyParser = require("body-parser");
dotenv.config();
const app=express();

const userRouter=require("./Router/UserRouter");
const chatRouter=require("./Router/ChatRouter");

app.use(express.json());
const server = http.createServer(app);
const io = socketio(server, { cors: { origin: "*" } });

app.use(cors());
app.use(bodyParser.json());

app.use('/user',userRouter);
app.use('/chat',chatRouter);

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

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});