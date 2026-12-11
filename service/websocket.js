const { WebSocketServer, WebSocket } = require('ws');
const DB = require('./database.js');
const cookieParser = require('cookie-parser');

function initializeWebSocket(server) {
  const wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: 4096,
  });

  wss.on('connection', async (socket, request) => {
    socket.on('error', console.error);

    try {
      const cookies = Object.fromEntries(
        (request.headers.cookie || '')
          .split(';')
          .filter(item => item.includes('='))
          .map(item => {
            const i = item.indexOf('=');
            return [
              item.slice(0, i).trim(),
              decodeURIComponent(item.slice(i + 1))
            ];
          })
      );

      const user = cookies.token
        ? await DB.getUserByToken(cookies.token)
        : null;

      if (!user) {
        socket.close(1008, 'Unauthorized');
        return;
      }

      console.log('Authenticated Simon WebSocket connected');

      socket.on('message', (message) => {
        try {
          const event = JSON.parse(message.toString());

          if (!['gameStart', 'gameEnd'].includes(event.type)) {
            return;
          }

          const score = event.type === 'gameStart'
            ? 0 : event.score;

          if (!Number.isInteger(score) ||
              score < 0 || score >= 900) {
            return;
          }

          const data = JSON.stringify({
            type: event.type,
            username: user.email.split('@')[0],
            score,
          });

          for (const client of wss.clients) {
            if (client !== socket &&
                client.readyState === WebSocket.OPEN) {
              client.send(data);
            }
          }
        } catch {
          console.error('Invalid WebSocket message');
        }
      });
    } catch {
      socket.close(1011, 'Authentication failed');
    }
  });
}

module.exports = { initializeWebSocket };
