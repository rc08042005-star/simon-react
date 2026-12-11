const { WebSocketServer, WebSocket } = require('ws');

function initializeWebSocket(server) {
  const wss = new WebSocketServer({
    server,
    path: '/ws',
  });

  wss.on('connection', (socket) => {
    console.log('Simon WebSocket client connected');

    socket.on('message', (message) => {
      try {
        const event = JSON.parse(message.toString());

        if (!['gameStart', 'gameEnd'].includes(event.type)) {
          return;
        }

        for (const client of wss.clients) {
          if (client !== socket &&
              client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(event));
          }
        }
      } catch {
        console.error('Invalid WebSocket message');
      }
    });

    socket.on('error', console.error);

    socket.on('close', () => {
      console.log('Simon WebSocket client disconnected');
    });
  });
}

module.exports = { initializeWebSocket };
