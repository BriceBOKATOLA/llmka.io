/**
 * LAMUKA SECURITY MODULE/Rodson_desu
 * Protections contre l'inspection et le vol de contenu
 */

// 1. Désactiver le menu contextuel (Clic droit)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
}, false);

// 2. Désactiver les raccourcis clavier de développement
document.addEventListener('keydown', (e) => {
    // Désactive F12
    if (e.key === "F12") {
        e.preventDefault();
    }
    // Désactive Ctrl+Maj+I (Inspecter)
    if (e.ctrlKey && e.shiftKey && e.key === "I") {
        e.preventDefault();
    }
    // Désactive Ctrl+Maj+J (Console)
    if (e.ctrlKey && e.shiftKey && e.key === "J") {
        e.preventDefault();
    }
    // Désactive Ctrl+U (Afficher le code source)
    if (e.ctrlKey && e.key === "u") {
        e.preventDefault();
    }
    // Désactive Ctrl+S (Enregistrer la page)
    if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
    }
}, false);

// 3. Empêcher le Drag & Drop des images
document.addEventListener('dragstart', (e) => {
    if (e.target.nodeName === 'IMG') {
        e.preventDefault();
    }
}, false);

// 4. Détecteur de console ouverte (Anti-débogage)
// Cette fonction ralentit l'exécution si la console est ouverte
setInterval(() => {
    const startTime = performance.now();
    debugger;
    const endTime = performance.now();
    if (endTime - startTime > 100) {
        // Optionnel : rediriger l'utilisateur ou afficher un message
        console.log("Accès restreint.");
    }
}, 1000);


// 5. Protection spécifique des Vidéos
document.addEventListener('play', (e) => {
    // Désactive le menu contextuel spécifiquement sur les balises vidéo
    if (e.target.tagName === 'VIDEO') {
        e.target.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        });
        
        // Empêche le téléchargement via le raccourci "Enregistrer sous" (Ctrl+S) 
        // quand la vidéo est ciblée
        e.target.setAttribute('controlsList', 'nodownload');
    }
}, true);

// Bloquer les touches de capture d'écran courantes (PrintScreen)
document.addEventListener('keyup', (e) => {
    if (e.key === "PrintScreen") {
        navigator.clipboard.writeText(""); // Vide le presse-papier
        alert("La capture d'écran est désactivée sur cette plateforme.");
    }
});


/////////////////////
// fin du code de securité 
/////////////////////




// Code de changement du titre de chaque page sur la section Production et distribution 
// AFFICHER LE CONTENU DE PRODUCTION
function openSubProduction() {
    play('click');
    
    // Modification dynamique du titre principal
    const mainTitle = document.querySelector('#viewer-content h1');
    if(mainTitle) mainTitle.innerText = "PRODUCTION";

    const innerContainer = document.getElementById('section-inner-content');
    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px; font-family:'Oswald';" onclick="resetProdTitle()">
            <span class="arrow">←</span> RETOUR AU CHOIX
        </div>
        <div class="info-section animate-in">
            <h3 style="font-family:'Oswald'; color:#c5a059;">L'Excellence du Récit</h3>
            <p style="margin-bottom:30px;">LAMUKA s'engage à produire des œuvres qui éveillent les consciences.</p>
            <div class="trombi-grid">
                <div class="actor-card movie-card" onclick="viewMovieDetails('lumuka')">
                    <img src="${movieDetails.lumuka.imageFile}">
                    <h4>${movieDetails.lumuka.title}</h4>
                    <p style="font-size:0.7rem; color:#c5a059">VOIR LES DÉTAILS</p>
                </div>
                <div class="actor-card movie-card" onclick="viewMovieDetails('silence')">
                    <img src="${movieDetails.silence.imageFile}">
                    <h4>${movieDetails.silence.title}</h4>
                    <p style="font-size:0.7rem; color:#c5a059">VOIR LES DÉTAILS</p>
                </div>
            </div>
        </div>
    `;
}

// AFFICHER LE CONTENU DE DISTRIBUTION
function openSubDistribution() {
    play('click');
    
    // Modification dynamique du titre principal
    const mainTitle = document.querySelector('#viewer-content h1');
    if(mainTitle) mainTitle.innerText = "DISTRIBUTION";

    const innerContainer = document.getElementById('section-inner-content');
    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px; font-family:'Oswald';" onclick="resetProdTitle()">
            <span class="arrow">←</span> RETOUR AU CHOIX
        </div>
        <div class="info-section animate-in">
            <h3 style="font-family:'Oswald'; color:#c5a059;">Réseau de Diffusion</h3>
            <p style="margin-bottom:40px;">Nos partenaires stratégiques qui propulsent nos œuvres sur la scène internationale.</p>
            <div class="partners-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 30px;">
                <img src="partenaire1.png" style="width: 100%; filter: grayscale(1) brightness(1.5);">
                <img src="partenaire2.png" style="width: 100%; filter: grayscale(1) brightness(1.5);">
            </div>
        </div>
    `;
}

// Fonction pour remettre le titre d'origine quand on revient au choix
function resetProdTitle() {
    openSection('production'); // Relance la vue split avec le titre d'origine
}