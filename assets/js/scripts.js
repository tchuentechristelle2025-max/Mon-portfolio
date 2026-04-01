// --- Thème clair/sombre avec animation ---
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');

  // Change l’icône du bouton selon le thème
  if (document.body.classList.contains('dark-theme')) {
    themeToggle.textContent = "☀️"; // soleil pour revenir au clair
  } else {
    themeToggle.textContent = "🌙"; // lune pour passer au sombre
  }

  // Ajoute une classe temporaire pour l’animation
  themeToggle.classList.add('animate-toggle');
  setTimeout(() => {
    themeToggle.classList.remove('animate-toggle');
  }, 400); // durée de l’animation
});


// --- Menu mobile ---
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

// --- Animation de révélation au scroll ---
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);

// --- Bouton retour en haut ---
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Validation du formulaire ---
const contactForm = document.querySelector('#contact form');

contactForm.addEventListener('submit', (e) => {
  const emailField = document.getElementById('email');
  const messageField = document.getElementById('message');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailField.value)) {
    alert("Veuillez entrer une adresse email valide.");
    e.preventDefault();
    return;
  }

  if (messageField.value.trim().length < 10) {
    alert("Votre message doit contenir au moins 10 caractères.");
    e.preventDefault();
    return;
  }

  alert("Formulaire envoyé avec succès !");
});
