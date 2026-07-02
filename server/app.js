import express from "express";
import {Server} from "socket.io";
import { createServer } from "http"; 
import cors from 'cors';
import console from "console";
import jwt from 'jsonwebtoken';
import cookieParser from "cookie-parser";

const secretkeyjwt = "fgkhasdrtfyghjk"
const port = 3000;
const app = express();
const server = createServer(app);

const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }
});
app.use(cors({
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }));

app.get("/",(req,res)=>{
    res.send("hello");
})

app.get("/login",(req,res)=>{
    const token = jwt.sign({_id:"redtfghjkm"},secretkeyjwt);
    res
    .cookie("token",token)
    //.json("login success");  or
    .json({
        message:"login success",
    })
})

const user = false;

io.use((socket, next) => {
    cookieParser()(socket.request, socket.request.res,(err) => {
        if(err) return next(err)
        
        const token = socket.request.cookies.token;
        
        if(!token) return next(new Error("Authentication Error"))
        
        const decoded = jwt.verify(token, secretkeyjwt);

        if(!decoded) return next(new Error("Authentication Error"))
        
        next();
    });
    if(user) next();

})

io.on("connection",(socket) =>{
    console.log("user connected",socket.id);

    socket.on("message",({message,room})=>{
        console.log({message,room});
        io.to(room).emit("receive-message",message);

       // socket.emit("receive-message",data);
       // socket.broadcast.emit("receive-message",data);
    })
socket.on("join-room",(Room)=>{
    socket.join(Room);
    console.log(`user join ${Room} `)
})
    //socket.broadcast.emit("welcome",`Welcome to the server,${socket.id}`);
    socket.on("disconnect",()=>{
        console.log("user disconnected");
    })

})

server.listen(port,() => {
    console.log(`server is running on port ${port}`);
});