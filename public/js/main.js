
document.addEventListener('DOMContentLoaded', () => {
  // Formatage des dates (tous les éléments avec la classe 'format-date')
  document.querySelectorAll('.format-date').forEach(el => {
    const dateText = el.textContent.trim();
    if (dateText && !isNaN(Date.parse(dateText))) {
      const d = new Date(dateText);
      el.textContent = d.toLocaleDateString('fr-FR');
    }
  });

  // Confirmation de suppression (déjà gérée par les attributs onclick, mais sécurité supplémentaire)
  const deleteButtons = document.querySelectorAll('form button[type="submit"]');
  deleteButtons.forEach(btn => {
    if (btn.closest('form') && btn.closest('form').action.includes('supprimer')) {
      // Déjà un confirm dans l'attribut, on ne fait rien de plus
    }
  });
});