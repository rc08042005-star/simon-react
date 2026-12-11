let socket;
let handler;
let reconnectTimer;
let stopped = false;

export function connectNotifier(onEvent) {
  handler = onEvent;
  stopped = false;

  function connect() {
    const protocol = window.location.protocol === 'https:'
      ? 'wss' : 'ws';

    socket = new WebSocket(
      `${protocol}://${window.location.host}/ws`
    );

    socket.onopen = () => {
      console.log('Simon WebSocket connected');
    };

    socket.onmessage = (message) => {
      try {
        handler?.(JSON.parse(message.data));
      } catch (error) {
        console.error(error);
      }
    };

    socket.onclose = () => {
      if (!stopped) {
        reconnectTimer = setTimeout(connect, 3000);
      }
    };

    socket.onerror = () => socket.close();
  }

  connect();

  return () => {
    stopped = true;
    clearTimeout(reconnectTimer);
    socket?.close();
  };
}

export function broadcastEvent(type, username, score = 0) {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({
      type,
      username,
      score,
    }));
  }
}
