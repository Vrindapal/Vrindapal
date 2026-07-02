import React from 'react'
import { useMemo } from 'react';
import { useEffect, useState } from 'react';
import {io} from "socket.io-client";

const App = () => {
  const socket = useMemo(() => io("http://localhost:3000",{
    withCredentials: true,
}), [])

  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketid, setSocketid] = useState("");
  const [messages, setMessages] = useState([]);
  const [roomname, setRoomname] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    socket.emit("message",{message,room});
    setMessage("");
  };

  const joinRoomHandler=(e)=>{
    e.preventDefault();
    socket.emit('join-room',roomname);
    console.log(roomname);
    setRoomname("");
  }

  useEffect(()=>{
    socket.on("connect",()=>{
    setSocketid(socket.id);
    console.log("connect");
  });

  socket.on("receive-message",(data)=>{
    console.log(data);
    setMessages((messages) => [...messages, data]);
  });

return () => {
  socket.disconnect();
};
}, []);

  return (
    <div><h1>welcome to Socket.io</h1>
    <h1>{socketid}</h1>
    <form onSubmit={joinRoomHandler}>
      <h5>Join Room</h5>
      <input type="text" value={roomname} onChange={(e)=>{ setRoomname(e.target.value)}} />
      <button >JoinRoom</button>

    </form><br/>
    <form onSubmit={handlesubmit}>
    <input type="text" value={message} onChange={(e)=>{ setMessage(e.target.value)}} />
    <input type="text" value={room} onChange={(e)=>{ setRoom(e.target.value)}} />
    <button >send</button>
    <div>{messages.map((m,i)=>(
      <h1>{m}</h1>
    ))}</div>
    </form>
    </div>
  )
};

export default App
