import express from 'express';
import movies from './data/movies.js';

const app = express();
const port = 3000;

// Configuration des fichiers statiques - AVANT les routes
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', './views');
app.get('/', (req, res) => {
  res.send('Home!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});



