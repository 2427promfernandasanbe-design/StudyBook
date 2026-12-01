const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log('StudyBoook está funcionando');
    console.log(`Abre: http://localhost:${PORT}`);
});