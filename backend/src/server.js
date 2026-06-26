const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/authRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const userRoutes = require("./routes/userRoutes");
const Message = require("./models/Message");
const messageRoutes = require("./routes/messageRoutes");
mongoose.connect("mongodb+srv://balaji:Balaji167@cluster0.vvbzttz.mongodb.net/")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const app = express();
const server = http.createServer(app);

// 🔥 Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/users", userRoutes);
app.use("api/messages",messageRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});


io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", (appointmentId) => {
    socket.join(appointmentId);
  });

  // Handle sending message
  socket.on("sendMessage", async (data) => {
    try {
      const newMessage = await Message.create({
        appointmentId: data.appointmentId,
        senderId: data.senderId,
        text:data.text
      });
      io.to(data.appointmentId).emit("receiveMessage", newMessage);
    } catch(err){
      console.log(err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

const PORT = 5000;


server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
