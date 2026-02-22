const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http, {
  cors: { origin: "*" }
});

let players = {};

io.on('connection', (socket) => {
    socket.on('auth', (data) => {
        if (players[data.nick] && players[data.nick].pass !== data.pass) {
            return socket.emit('error-msg', 'Неверный пароль');
        }
        players[data.nick] = { pass: data.pass, x: 0, z: 0, id: socket.id };
        socket.nick = data.nick;
        socket.emit('success');
    });

    socket.on('move', (pos) => {
        if (players[socket.nick]) {
            players[socket.nick].x = pos.x;
            players[socket.nick].z = pos.z;
            socket.broadcast.emit('update', players);
        }
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log('Server is running!'));
