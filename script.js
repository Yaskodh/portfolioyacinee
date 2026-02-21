// 1. Initialisation de AOS (Animations au défilement)
AOS.init({
    duration: 1000,
    once: true,
    mirror: false
});

// 2. Gestion du curseur personnalisé (Point et Cercle)
const dot = document.querySelector('.cursor-dot');
const outline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    // Position immédiate pour le point central
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    
    // Position fluide pour le cercle extérieur
    outline.animate({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
    }, { duration: 400, fill: "forwards" });
});

// 3. Smooth Scroll (Défilement doux)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // On ne gère que les ancres internes, pas les liens vers les fichiers .html
        if (targetId.startsWith("#") && targetId.length > 1) {
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// 4. Sécurité chargement (Optionnel mais recommandé)
// Force le rafraîchissement de AOS si on revient sur la page
window.addEventListener('pageshow', () => {
    AOS.refresh();
});