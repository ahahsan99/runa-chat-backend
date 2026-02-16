const express = require("express");
const http = require("http");
const { WebSocketServer } = require("ws");

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Runa chat server running");
});

const wss = new WebSocketServer({ server });

let clients = [];

wss.on("connection", (ws) => {
  console.log("User connected");

  clients.push(ws);

  ws.on("message", (msg) => {
    for (const client of clients) {
      if (client.readyState === 1) {
        client.send(msg.toString());
      }
    }
  });

  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
  });
});

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
