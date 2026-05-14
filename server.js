
////////Require Module
const express = require("express");
const http = require("http");
const socketIO = require("socket.io");

/////app inititalization
const app = express();
const server = http.createServer(app);
const io = socketIO(server);

///// Route
app.get("/",(req,res) => {
  res.sendFile(__dirname + "/Public/SignUp.html")
});
app.get("/index",(req,res) => {
  res.sendFile(__dirname + "/Public/index1.html")
});

//////Socket.io Handling
io.on("connection",(socket) => {
    console.log("A user Connected");

    socket.on("chat message",(msg) => {
      console.log("Message received" + msg);
      io.emit("chat message",msg);
    });

    socket.on("disconnect",(msg) => {
      console.log("A user disconnect");
    });
});
/////Port 

const PORT = 3000;
server.listen(PORT,() => {
  console.log(`Server is ruinning on http://localhost:${PORT}`);
});