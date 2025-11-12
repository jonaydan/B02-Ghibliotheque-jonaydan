import express from 'express';
import movies from './data/movies.js'; 

const app = express();
const port = 3000;


app.use(express.static('public'));


app.set('view engine', 'ejs');
app.set('views', './views');

// Route principale
app.get('/', (req, res) => {
    const featuredMovies = movies.slice(0, 3);
  res.render('home', { movies:featuredMovies }); 
});

app.listen(port, () => {
  console.log(`✅ Serveur EJS avec movies en écoute sur http://localhost:${port}`);
});
