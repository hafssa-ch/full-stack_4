
import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import auteurRoutes from './routes/auteurRoutes.js';
import livreRoutes from './routes/livreRoutes.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Moteur de template
app.set('view engine', 'ejs');
app.set('views', path.resolve('views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve('public')));

// Routes principales
app.get('/', (req, res) => {
  res.render('pages/accueil', { title: 'Accueil - Bibliothèque' });
});
app.use('/auteurs', auteurRoutes);
app.use('/livres', livreRoutes);

// Gestion 404
app.use((req, res) => {
  res.status(404).render('pages/404', { title: 'Page non trouvée' });
});

// Gestion globale des erreurs (optionnel)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('pages/error', { title: 'Erreur serveur', message: 'Quelque chose s\'est mal passé !' });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});