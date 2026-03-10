let isMuted = false;
const hoverSnd = document.getElementById('sound-hover');
const clickSnd = document.getElementById('sound-click');

function toggleMute() {
    isMuted = !isMuted;
    document.getElementById('mute-icon').innerText = isMuted ? '🔇' : '🔊';
}

function play(type) {
    if (isMuted) return;
    const s = type === 'hover' ? hoverSnd : clickSnd;
    s.currentTime = 0; s.volume = type === 'hover' ? 0.2 : 0.4;
    s.play().catch(() => {});
}

// BASE DE DONNÉES FILMS (TOUT EN LOCAL)
const movieDetails = {
    lumuka: {
        title: "NOUVELLE VIE",
        description: "Emprisonnée dans le monde de la prostitution depuis plus d’un an, Gladys tente par tous les moyens de s’en sortir, en vain. Un jour, elle fait la connaissance de Michael, un peintre atypique et énigmatique dont elle tombe secrètement amoureuse. Michael semble connaitre un moyen infaillible qui permettrait à Gladys de changer définitivement de vie.",
        videoFile: "assets/videos/lamula.mp4", 
        imageFile: "assets/img/affiche/nouvelle_vie.png", 
        director: "Richi Mbebele",
        producers: "Dave Mafoua Brightson dit  BOSSVIDI",
        authors: "Richi Mbebele.",
        cinematography: "À compléter", // Chef Opérateur
        editing: "À compléter",       // Monteur
        actors: [
            { name: "Mira Loussi.", img: "assets/img/acteurs/mira.png" }, // Image locale
            { name: "Olivier Kissita.", img: "assets/img/acteurs/Olivier_k.png" }, // Image locale
            { name: "Paul M.", img: "assets/img/acteurs/mira.png" },  // Image locale
            { name: "Elena V.", img: "assets/img/acteurs/mira.png" }, // Image locale
            { name: "Marc O.", img: "assets/img/acteurs/mira.png" }   // Image locale
        ]
    },
    silence: {
        title: "SILENCE",
        description: "Dans un monde saturé de bruit, le silence devient une arme révolutionnaire. Un thriller psychologique intense sur la quête de vérité intérieure.",
        videoFile: "assets/videos/lamula.mp4", 
        imageFile: "poster_silence.jpg", 
        director: "Fatou Niaye",
        producers: "Lamuka Production",
        authors: "Marc O.",
        cinematography: "À compléter",
        editing: "À compléter",
        actors: [
            { name: "Awa D.", img: "actor6.jpg" },  // Image locale
            { name: "Koffi A.", img: "actor7.jpg" }, // Image locale
            { name: "Marie J.", img: "actor8.jpg" }, // Image locale
            { name: "Idris B.", img: "actor9.jpg" }, // Image locale
            { name: "Omar S.", img: "actor10.jpg" }  // Image locale
        ]
    }
};


// BASE DE DONNÉES CONCIERGERIE
const conciergeDetails = {
    logistique: {
        title: "LOGISTIQUE DE TOURNAGE",
        description: "Une gestion technique complète pour garantir la fluidité de votre plateau.",
        image: "assets/img/co_production.jpeg",
        items: [
            "Régie générale et gestion des décors",
            "Location de caméras (Arri Alexa, Red V-Raptor)",
            "Éclairage asservi et machinerie lourde",
            "Unités de montage mobiles et stockage sécurisé DIT"
        ]
    },
    transport: {
        title: "TRANSPORT & HÉBERGEMENT",
        description: "Le confort et la ponctualité pour vos équipes et vos talents.",
        image: "https://images.unsplash.com/photo-1503387762-592997482d97?q=80&w=600",
        items: [
            "Vans VIP et véhicules de production",
            "Hébergement en hôtels de luxe ou résidences privées",
            "Gestion des visas et transferts aéroport",
            "Service de chauffeurs bilingues 24/7"
        ]
    },
    evenements: {
        title: "ÉVÉNEMENTS EXCLUSIFS",
        description: "Des moments prestigieux pour sublimer vos lancements de projets.",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600",
        items: [
            "Organisation d'avant-premières privées",
            "Cocktails de fin de tournage (Wrap parties)",
            "Conférences de presse et junkets",
            "Accès tapis rouge et gestion des listes VIP"
        ]
    }
};


// AFFICHER LE CONTENU DE PRODUCTION (Tout votre contenu actuel)
function openSubProduction() {
    play('click');
    const innerContainer = document.getElementById('section-inner-content');
    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px;" onclick="openSection('production')">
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
    const innerContainer = document.getElementById('section-inner-content');
    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px;" onclick="openSection('production')">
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



// CONTENU DES SECTIONS
const sections = {
    production: {
        title: "PRODUCTION & DISTRIBUTION",
        getContent: () => `
       <div class="info-section animate-in">
                <div class="split-choice-container" style="display: flex; gap: 20px; height: 60vh; margin-top: 30px;">
                    
                    <div class="choice-card" onclick="openSubProduction()" style="flex: 1; position: relative; cursor: pointer; overflow: hidden; border: 1px solid #333; transition: 0.5s;">
                        <img src="assets/img/production.jpg" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9; transition: 0.5s;" class="choice-img">
                        <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.4);">
                            <h3 style="font-family: 'Oswald'; font-size: 2rem; color: #c59359; letter-spacing: 3px;">PRODUCTION</h3>
                            <p style="font-size: 0.8rem; color: #fff; margin-top: 10px;">NOS ŒUVRES CINÉMATOGRAPHIQUES</p>
                        </div>
                    </div>

                    <div class="choice-card" onclick="openSubDistribution()" style="flex: 1; position: relative; cursor: pointer; overflow: hidden; border: 1px solid #333; transition: 0.5s;">
                        <img src="assets/img/distribution.jpg" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9; transition: 0.5s;" class="choice-img">
                        <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.4);">
                            <h3 style="font-family: 'Oswald'; font-size: 2rem; color: #c5a059; letter-spacing: 3px;">DISTRIBUTION</h3>
                            <p style="font-size: 0.8rem; color: #fff; margin-top: 10px;">NOS PARTENAIRES RÉSEAUX</p>
                        </div>
                    </div>

                </div>
            </div>`
    },

    
    premieres: {
        title: "LIVE STREAMING",
        getContent: () => `
            <div class="premieres-layout">
                <div class="live-section">
                    <div class="live-header">
                        <span class="live-indicator">À LA UNE</span>
                        <h3>LUMUKA : PREMIÈRE MONDIALE</h3>
                    </div>
                    <div class="video-container main-stream">
                           <div class="info-section animate-in">
                <div class="split-choice-container" style="display: flex; gap: 20px; height: 60vh; margin-top: 30px;">
                    
                    <div class="choice-card"  style="flex: 1; position: relative; cursor: pointer; overflow: hidden; border: 1px solid #333; transition: 0.5s;">
                        <img src="assets/img/avant_premiere.jpeg" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.4; transition: 0.5s;" class="choice-img">
                        <a href="https://www.ap-lamuka.fr/?utm_source=ig&utm_medium=social&utm_content=link_in_bio" style="position: absolute; text-decoration: none; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.4);">
                            <h3 style="font-family: 'Oswald'; font-size: 2rem; color: #c5a059; letter-spacing: 3px;">Lancer</h3>
                            <p style="font-size: 0.8rem; color: #fff; margin-top: 10px;">Redirection sur la plateforme</p>
                        </a>
                    </div>

             
                    </div>
                    <p class="live-desc" style="margin-top:20px;">Vivez l'expérience LAMUKA en temps réel sur notre plateforme dédiée.</p>
                </div>
            </div>`
    },
    conciergerie: {
       title: "CONCIERGERIE VIP",
        getContent: () => `
            <div class="info-section animate-in">
                <p style="margin-bottom:30px; opacity:0.8;">Cliquez sur un service pour découvrir nos solutions détaillées.</p>
                <div class="services-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                    <div class="actor-card movie-card" onclick="viewConciergeDetails('logistique')">
                        <img src="${conciergeDetails.logistique.image}">
                        <h4>LOGISTIQUE DE TOURNAGE</h4>
                        <p style="font-size:0.7rem; color:#c5a059">DÉCOUVRIR L'ÉQUIPEMENT</p>
                    </div>
                    <div class="actor-card movie-card" onclick="viewConciergeDetails('transport')">
                        <img src="${conciergeDetails.transport.image}">
                        <h4>TRANSPORT & HÉBERGEMENT</h4>
                        <p style="font-size:0.7rem; color:#c5a059">VOIR LES SOLUTIONS</p>
                    </div>
                    <div class="actor-card movie-card" onclick="viewConciergeDetails('evenements')">
                        <img src="${conciergeDetails.evenements.image}">
                        <h4>ÉVÉNEMENTS EXCLUSIFS</h4>
                        <p style="font-size:0.7rem; color:#c5a059">VOIR LES PRESTATIONS</p>
                    </div>
                </div>

                <div class="contact-info-block" style="background: rgba(197, 160, 89, 0.05); border: 1px solid #333; padding: 30px; text-align: center; border-radius: 8px; margin-top:40px;">
                    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.9rem; color: #fff; font-family:'Oswald';">
                        <p>📍 Le Havre, FRANCE | 📞 +33 (0)1 23 45 67 89 | <a style="color: #ffffff; text-decoration: none;" href="mailto:contact@lamuka.com">✉️ contact@lamuka.com</a> </p>
                    </div>
                </div>
            </div>`
    },

    
    about: {
        title: "À PROPOS",
        getContent: () => `
            <div class="info-section animate-in">
                <div class="about-layout" style="display: flex; flex-direction: column; gap: 30px; max-width: 900px; margin-top: 30px;">
                    
                    <div class="about-image" style="width: 100%; height: 350px; overflow: hidden; border-radius: 8px; border: 1px solid #333;">
                        <img src="assets/img/img2.png" alt="Tournage Lamuka" style="width: 100%; height: 100%; object-fit: cover; opacity: 100;">
                    </div>

                    <div class="about-text">
                        <h3 style="color: #c5a059; font-size: 1.8rem; margin-bottom: 15px; font-family: 'Oswald';">Lamuka, c'est l'éveil du cinéma</h3>
                        <p style="font-size: 1.1rem; line-height: 1.7; opacity: 0.9; color: #fff;">
                            Offrant des films de haute qualité et des services de conciergerie exclusifs pour les professionnels de l'industrie.
                        </p>
                    </div>

                    <div class="mission-box" style="background: rgba(197, 160, 89, 0.05); border-left: 4px solid #c5a059; padding: 25px;">
                        <h3 style="color: #c5a059; font-size: 1.4rem; margin-bottom: 10px; font-family: 'Oswald';">Notre Mission</h3>
                        <p style="font-size: 1rem; line-height: 1.6; color: #fff;">
                            Produire des films d'exception et fournir un soutien personnalisé aux acteurs, réalisateurs et producteurs, tout en répondant aux besoins variés de nos clients.
                        </p>
                    </div>

                    <div class="about-footer" style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #333; text-align: center;">
                        <div class="social-icons" style="display: flex; justify-content: center; gap: 20px; ">
                            
                        <p style="font-size: 0.8rem;  letter-spacing: 1px; color: #dfd7d7; font-family: 'Oswald'; ext-decoration: none">
                            © ${new Date().getFullYear()} LAMUKA -<a style="color: #c5a059; text-decoration: none;" href="https://rodsonebanga.com/">  BRICE EBANGA.</a> TOUS DROITS RÉSERVÉS.
                        </p>
                    </div>
                </div>
            </div>`
    }
};


function openSection(id) {
    play('click');
    const d = sections[id];
    const viewer = document.getElementById('viewer');
    document.getElementById('viewer-content').innerHTML = `
        <h1 style="font-family:'Oswald'; font-size:clamp(2rem, 5vw, 4rem); color:#c5a059; letter-spacing:5px">${d.title}</h1>
        <div id="section-inner-content">${d.getContent()}</div>
    `;
    viewer.classList.add('active');
}

function viewMovieDetails(movieKey) {
    play('click');
    const movie = movieDetails[movieKey];
    const innerContainer = document.getElementById('section-inner-content');

    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px; display:inline-block;" onclick="openSection('production')">
            <span class="arrow">←</span> RETOUR À LA LISTE
        </div>
        <div class="movie-detail-view slide-in">
            <div class="video-container" style="width:100%; aspect-ratio:16/9; background:#000;">
                <video controls controlslist="nodownload" oncontextmenu="return false;" style="width:100%; height:100%; outline:none;">
                    <source src="${movie.videoFile}" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
            </div>
            <h2 style="color:#c5a059; font-family:'Oswald'; font-size:2.5rem; margin-top:20px">${movie.title}</h2>
            <p style="margin:20px 0; line-height:1.8; font-size:1.1rem; opacity:0.9; color:#fff;">${movie.description}</p>
            
            <h4 style="color:#c5a059; margin-top:40px; border-bottom:1px solid #333; padding-bottom:10px; font-family:'Oswald'">CASTING PRINCIPAL</h4>
            <div style="display:flex; gap:25px; flex-wrap:wrap; margin-top:25px;">
                ${movie.actors.map(a => `
                    <div style="text-align:center; width:90px;">
                        <img src="${a.img}" style="width:70px; height:70px; border-radius:50%; object-fit:cover; border:2px solid #c5a059; transition:0.3s" class="actor-mini">
                        <p style="font-size:0.7rem; margin-top:10px; font-weight:600; color:#fff;">${a.name}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.getElementById('viewer').scrollTop = 0;
}

function closeSection() { 
    document.getElementById('viewer').classList.remove('active'); 
}

document.querySelectorAll('.panel').forEach(p => {
    p.addEventListener('mouseenter', () => play('hover'));
});




// FONCTION POUR AFFICHER LES DÉTAILS D'UN SERVICE
function viewConciergeDetails(key) {
    play('click');
    const service = conciergeDetails[key];
    const innerContainer = document.getElementById('section-inner-content');

    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px; display:inline-block;" onclick="openSection('conciergerie')">
            <span class="arrow">←</span> RETOUR À LA CONCIERGERIE
        </div>
        <div class="movie-detail-view slide-in">
            <div style="width:100%; height:300px; border-radius:8px; overflow:hidden; border:1px solid #c5a059;">
                <img src="${service.image}" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <h2 style="color:#c5a059; font-family:'Oswald'; font-size:2rem; margin-top:20px">${service.title}</h2>
            <p style="margin:15px 0; line-height:1.6; font-size:1.1rem; opacity:0.9; color:#fff;">${service.description}</p>
            
            <div style="background: rgba(255,255,255,0.03); padding:20px; border-radius:5px; margin-top:20px;">
                <h4 style="color:#c5a059; margin-bottom:15px; font-family:'Oswald'; border-bottom:1px solid #333; padding-bottom:10px;">ÉLÉMENTS & ÉQUIPEMENTS INCLUS</h4>
                <ul style="list-style: none; padding:0;">
                    ${service.items.map(item => `
                        <li style="margin-bottom:10px; display:flex; align-items:center; gap:10px; color:#eee;">
                            <span style="color:#c5a059;">✔</span> ${item}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div style="margin-top:30px; text-align:center;">
                <a href="mailto:contact@lamuka.com?subject=Demande pour ${service.title}" class="btn-gold" style="display:inline-block; padding:12px 30px; text-decoration:none; color:#000; font-weight:bold; font-family:'Oswald';">DEMANDER UN DEVIS</a>
            </div>
        </div>
    `;
    document.getElementById('viewer').scrollTop = 0;}


// Detial pro 
    function viewMovieDetails(movieKey) {
    play('click');
    const movie = movieDetails[movieKey];
    const innerContainer = document.getElementById('section-inner-content');

    innerContainer.innerHTML = `
        <div class="back-link" style="cursor:pointer; color:#c5a059; margin-bottom:20px; display:inline-block;" onclick="openSection('production')">
            <span class="arrow">←</span> RETOUR À LA LISTE
        </div>
        <div class="movie-detail-view slide-in">
            <div class="video-container" style="width:100%; aspect-ratio:16/9; background:#000;">
                <video controls controlslist="nodownload" oncontextmenu="return false;" style="width:100%; height:100%; outline:none;">
                    <source src="${movie.videoFile}" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
            </div>
            
            <h2 style="color:#c5a059; font-family:'Oswald'; font-size:2.5rem; margin-top:20px">${movie.title}</h2>
            
            <div style="margin: 15px 0; padding: 15px; border-top: 1px solid #333; border-bottom: 1px solid #333; font-family:'Oswald'; font-size:0.9rem; letter-spacing:1px;">
                <p style="color:#fff; margin-bottom:5px;"><span style="color:#c5a059;">RÉALISATEURS :</span> ${movie.director}</p>
                <p style="color:#fff; margin-bottom:5px;"><span style="color:#c5a059;">PRODUCTEURS :</span> ${movie.producers}</p>
                <p style="color:#fff;"><span style="color:#c5a059;">AUTEURS :</span> ${movie.authors}</p>
            </div>

            <p style="margin:20px 0; line-height:1.8; font-size:1.1rem; opacity:0.9; color:#fff;">${movie.description}</p>
            
            <h4 style="color:#c5a059; margin-top:40px; border-bottom:1px solid #333; padding-bottom:10px; font-family:'Oswald'">CASTING PRINCIPAL</h4>
            <div style="display:flex; gap:25px; flex-wrap:wrap; margin-top:25px;">
                ${movie.actors.map(a => `
                    <div style="text-align:center; width:90px;">
                        <img src="${a.img}" style="width:70px; height:70px; border-radius:50%; object-fit:cover; border:2px solid #c5a059;" class="actor-mini">
                        <p style="font-size:0.7rem; margin-top:10px; font-weight:600; color:#fff;">${a.name}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.getElementById('viewer').scrollTop = 0;
}




