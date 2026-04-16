
import { LivreModel } from '../models/livreModel.js';
import { AuteurModel } from '../models/auteurModel.js';

export const livreController = {
  liste: async (req, res) => {
    try {
      const { rows } = await LivreModel.getAll();
      res.render('pages/livres/liste', { title: 'Livres', livres: rows, searchTerm: req.query.q || '' });
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Impossible de charger les livres' });
    }
  },
  rechercher: async (req, res) => {
    try {
      const { rows } = await LivreModel.search(req.query.q || '');
      res.render('pages/livres/liste', { title: 'Recherche', livres: rows, searchTerm: req.query.q });
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors de la recherche' });
    }
  },
  ajouterForm: async (req, res) => {
    try {
      const { rows: auteurs } = await AuteurModel.getAll();
      res.render('pages/livres/ajouter', { title: 'Ajouter un livre', livre: {}, auteurs });
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors du chargement' });
    }
  },
  ajouter: async (req, res) => {
    try {
      const data = { ...req.body, disponible: req.body.disponible === 'on' };
      await LivreModel.create(data);
      res.redirect('/livres');
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors de l\'ajout' });
    }
  },
  details: async (req, res) => {
    try {
      const { rows } = await LivreModel.getById(req.params.id);
      if (!rows[0]) return res.status(404).render('pages/404', { title: 'Introuvable' });
      res.render('pages/livres/details', { title: rows[0].titre, livre: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors du chargement' });
    }
  },
  modifierForm: async (req, res) => {
    try {
      const { rows: livres } = await LivreModel.getById(req.params.id);
      const { rows: auteurs } = await AuteurModel.getAll();
      if (!livres[0]) return res.status(404).render('pages/404', { title: 'Introuvable' });
      res.render('pages/livres/modifier', { title: 'Modifier un livre', livre: livres[0], auteurs });
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors du chargement' });
    }
  },
  modifier: async (req, res) => {
    try {
      const data = { ...req.body, disponible: req.body.disponible === 'on' };
      await LivreModel.update(req.params.id, data);
      res.redirect(`/livres/${req.params.id}`);
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors de la modification' });
    }
  },
  supprimer: async (req, res) => {
    try {
      await LivreModel.delete(req.params.id);
      res.redirect('/livres');
    } catch (err) {
      console.error(err);
      res.status(500).render('pages/error', { title: 'Erreur', message: 'Erreur lors de la suppression' });
    }
  }
};