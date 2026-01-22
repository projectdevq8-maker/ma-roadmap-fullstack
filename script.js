// 1. Une VARIABLE de type "Tableau" (Array) pour stocker nos données
const competences = ["HTML", "CSS", "JavaScript", "VSCode"];

// 2. On récupère notre liste vide du HTML
const listeUl = document.getElementById('liste-competences');

// 3. Une BOUCLE (Loop) pour créer les éléments automatiquement
competences.forEach(function(nom) {
    // On crée une petite puce <li>
    const puce = document.createElement('li');
    // On met le nom de la compétence dedans
    puce.innerText = nom;
    // On l'ajoute dans notre liste <ul>
    listeUl.appendChild(puce);
});