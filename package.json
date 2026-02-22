const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http, {
  cors: { origin: "*" } // Это позволит сайту на Netlify подключаться к серверу
});

let players = {}; // Тут храним ники, пароли и координаты

io.on('connection', (socket) => {
    socket.on('auth', (data) => {
        // Простая проверка: если игрока нет, создаем. Если есть — проверяем пароль.
        if (players[data.nick] && players[data.nick].pass !== data.pass) {
            return socket.emit('error-msg', 'Неверный пароль');
        }
        players[data.nick] = { pass: data.pass, x: 0, z: 0, id: socket.id };
        socket.nick = data.nick;
        socket.emit('success');
        console.log(`Игрок ${data.nick} вошел!`);
    });

    socket.on('move', (pos) => {
        if (players[socket.nick]) {
            players[socket.nick].x = pos.x;
            players[socket.nick].z = pos.z;
            socket.broadcast.emit('update', players);
        }
    });

    socket.on('disconnect', () => {
        delete players[socket.nick];
        socket.broadcast.emit('update', players);
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log('Сервер Standoff запущен!'));
