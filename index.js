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
app.get('/movies', (req, res) => {
    console.log("Route /movies appelée");
  res.render('movies', { movies }); // nouvelle route apres la route de la page d'accueil
});
app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id);  // Récupère l'ID depuis l'URL et le convertit en nombre
  const movie = movies.find(m => m.id === id);  // Trouve le film correspondant à l'ID
  if (!movie) {
    return res.status(404).render('404', { 
      message:`Le film avec l'ID ${id} n'a pas été trouvé.`
  });
  }   
  res.render('movie', { movie });  // Passe le film trouvé à la vue
}); 
app.listen(port, () => {
  console.log(`✅ Serveur EJS avec movies en écoute sur http://localhost:${port}`);
});
