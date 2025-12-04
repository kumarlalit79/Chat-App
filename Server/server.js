import express from 'express'
import cors from 'cors'
import { Server } from 'socket.io'
import http from 'http'

const app = express();

app.use(cors());
const server = http.createServer(app);

// setting up websocket
const io = new Server(server,{
    cors : {
        origin:"http://localhost:5173",
        method:["GET","PUT"]
    }
});

// socket ko on krne ke liye. jese route banate the wese hi karna hai
io.on("connection" , (socket) => {
    console.log("New socket connected:",socket.id);

    // route : join chat
    socket.on("join_room" , (room) => {
        if (room) {
      socket.join(room);
      console.log(`${socket.id} joined room: ${room}`);
    }
    })

    // route : send message
    socket.on("send_message" , (data) => {console.log("Send message data : " , data)
    // msg dikhna bhi to chahiye doosre ke usme, wo kaam kar re
    socket.to(data.room).emit("recieve_msg" , data)
    })
    

    // connection on kiya hai to connection off bhi karna hoga
    socket.on("disconnect" , () => {
        console.log("User disconnected" , socket.id);
    })

    
});


server.listen(1000,() => console.log("Server is running on port 1000"));