const express = require('express');

const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/api/hello', (req, res) => {
    res.json({
        imie: 'Maksym',
        nazwisko: 'Kaminskyi',
        indeks: '77313'
    });
});

app.listen(port, () => {
    console.log(`Server works on http://localhost:${port}`);
});