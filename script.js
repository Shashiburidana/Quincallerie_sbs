/* ============================================================
QUINCAILLERIE SERIGNE BABACAR SY — script.js
============================================================ */

/**
 * Affiche une page principale et met à jour le bouton de navigation actif.
 * @param {string} id - ID de la page à afficher
 * @param {HTMLElement} btn - Bouton cliqué dans la navbar
 */
function showPage(id, btn) {
  // Masquer toutes les pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Afficher la page demandée
  document.getElementById(id).classList.add('active');

  // Mettre à jour l’état actif des boutons de navigation
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // Remonter en haut de la page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Affiche une sous-catégorie dans la page Matériels.
 * @param {string} id - ID du panneau à afficher
 * @param {HTMLElement} btn - Onglet cliqué
 */
function showCat(id, btn) {
  // Masquer tous les panneaux
  document.querySelectorAll('.cat-panel').forEach(p => p.classList.remove('active'));

  // Désactiver tous les onglets
  document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));

  // Afficher le panneau sélectionné
  document.getElementById(id).classList.add('active');

  // Activer l’onglet cliqué
  if (btn) btn.classList.add('active');
}