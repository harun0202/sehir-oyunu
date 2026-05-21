// server.js
// Node.js ve Socket.io Kullanılarak yazılmış hafif Backend Sunucusu
const io = require('socket.io')(3000, {
    cors: { 
        origin: "*", // Tüm adreslerden gelen bağlantılara izin verir
        methods: ["GET", "POST"]
    }
});

let onlineUsers = 0;

io.on('connection', (socket) => {
    // Yeni biri oyuna bağlandığında
    onlineUsers++;
    
    // Anlık oyuncu sayısını "TÜM" kullanıcılara gönder
    io.emit('onlineCount', onlineUsers);
    console.log(`Yeni oyuncu bağlandı! Aktif oyuncu: ${onlineUsers}`);

    // Bir oyuncudan mesaj geldiğinde
    socket.on('chatMessage', (data) => {
        // Gönderen kişi HARİÇ diğer tüm bağlı kullanıcılara mesajı ilet
        socket.broadcast.emit('chatMessage', data);
    });

    // Oyuncu oyundan çıktığında
    socket.on('disconnect', () => {
        onlineUsers--;
        // Sayıyı tekrar hesapla ve herkese yolla
        io.emit('onlineCount', onlineUsers);
        console.log(`Oyuncu ayrıldı. Aktif oyuncu: ${onlineUsers}`);
    });
});

console.log('Sohbet sunucusu 3000 portunda başarıyla çalışıyor...');