const express = require('express');
const app = express();
const booksRouter = require('./books');

app.use(express.json()); // Pour lire le JSON dans les requêtes
app.use('/books', booksRouter); // Route principale

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
