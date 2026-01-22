import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("Client connected");

  socket.on("start-upload", (file) => {
    console.log(`Starting upload for: ${file.name}`);
    let progress = 0;

    const interval = setInterval(() => {
      // Random progress increment between 5 and 15
      const increment = Math.floor(Math.random() * 10) + 5;
      progress += increment;

      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }

      socket.emit("upload-progress", {
        ...file,
        progress,
        status: progress === 100 ? "completed" : "uploading",
      });

      console.log(`Progress for ${file.name}: ${progress}%`);
    }, Math.random() * 1000 + 500); // Random interval between 0.5s and 1.5s
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

server.listen(8000, () => {
  console.log("Socket server on 8000");
});
