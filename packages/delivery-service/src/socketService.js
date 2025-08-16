const { Server } = require('socket.io');
let io;

function initSocket(httpServer) {
  io = new Server(httpServer, { cors: { origin: "*" } });
  return io;
}

function getIO() {
  if (!io) throw new Error('Socket.io not initialized!');
  return io;
}

module.exports = { initSocket, getIO };
