const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ТЕСТОВЫЙ эндпоинт
app.get('/api/test', (req, res) => {
    res.json({ message: '🚕 Пиццерия API работает!' });
});

// МОК-данные для меню
app.get('/api/menu', (req, res) => {
    res.json([
        { id: 1, name: 'Маргарита', price: 800, image: '/logo192.png' },
        { id: 2, name: 'Пепперони', price: 950, image: '/logo192.png' }
    ]);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚕 Server: http://localhost:${PORT}`);
});
