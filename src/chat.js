import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

app.use(express.static("src/public"));
app.use(express.static("node_modules/socket.io/client-dist/"))


const io = new Server(server);

app.get("/",(req,res)=>{
    res.sendFile("src" + '/index.html');
});

io.on('connection',(socket) => {
socket.on("chat message",(msg)=>{
    socket.broadcast.emit('chat message',msg);
});
});

server.listen(3000,()=>{
console.log(`App running at http://127.0.0.1:3000`);
});