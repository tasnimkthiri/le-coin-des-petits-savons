// Sélectionner tous les formulaires sur la page
const forms = document.querySelectorAll('form');

// Boucle à travers chaque formulaire et ajout d'un écouteur d'événement pour la soumission du formulaire
forms.forEach(form => {
    form.addEventListener('submit', function(event) {
        // Empêcher le comportement par défaut de la soumission du formulaire (rechargement de la page)
        event.preventDefault();
        
        // Action exemple : Afficher un message d'alerte lors de la soumission du formulaire
        alert('Formulaire soumis avec succès !');
        
        // Vous pouvez ajouter des actions ici pour envoyer des données, valider, etc.
    });
});

// Ajouter de l'interactivité pour les champs de saisie (focus et blur)
const inputs = document.querySelectorAll('input, textarea, select');

// Boucle à travers chaque élément de saisie et ajouter des écouteurs d'événements pour focus et blur
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        // Changer la couleur de fond lors du focus sur un champ
        input.style.backgroundColor = '#f0f8ff';
    });
    input.addEventListener('blur', function() {
        // Réinitialiser la couleur de fond après avoir quitté le champ
        input.style.backgroundColor = '';
    });
});

// Ajout d'une fonctionnalité pour valider le formulaire avant l'envoi
const submitButton = document.querySelector('button[type="submit"]');
submitButton.addEventListener('click', function() {
    // Sélectionner tous les champs de saisie
    const name = document.querySelector('#nom');
    const email = document.querySelector('#email');
    
    // Vérifier si les champs ne sont pas vides
    if (!name.value || !email.value) {
        alert('Veuillez remplir tous les champs avant de soumettre le formulaire.');
        return; // Empêche la soumission du formulaire
    }
    
    // Si tout est valide, afficher un message
    alert('Formulaire validé et prêt à être soumis.');
});

// Ajouter un effet de survol pour les boutons (ex: couleur de fond changeante)
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('mouseover', function() {
        // Modifier la couleur de fond au survol
        button.style.backgroundColor = '#ffcb6b';
    });
    button.addEventListener('mouseout', function() {
        // Réinitialiser la couleur de fond après le survol
        button.style.backgroundColor = '';
    });
});

// Animation de fade-in lors du chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner tous les éléments avec la classe "fade-in" et appliquer l'animation
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach(element => {
        element.style.animation = 'fadeIn 2s ease-in-out';
    });
});

// Code pour ajouter une fonctionnalité de menu déroulant (nav)
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('mouseover', function() {
        // Changer la couleur du lien lors du survol
        link.style.color = '#ffae42';
    });
    link.addEventListener('mouseout', function() {
        // Réinitialiser la couleur du lien après le survol
        link.style.color = '#000';
    });
});

// Code pour gérer l'affichage de l'élément "formulaire" avec animation
const formulaire = document.querySelector('#formulaire');
const formulaireButton = document.querySelector('#toggleForm');
formulaireButton.addEventListener('click', function() {
    // Afficher ou masquer le formulaire avec un effet d'animation
    if (formulaire.style.display === 'none') {
        formulaire.style.display = 'block';
    } else {
        formulaire.style.display = 'none';
    }
});
