// Typing Effect
const words = ["Software Developer", "Web Developer", "Freelancer"];
const menuToggle =document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
  currentWord = words[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.querySelector(".typing").textContent =
    currentWord.substring(0, j);

  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;
    setTimeout(type, 1000);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Theme Toggle
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}

menuToggle.addEventListener('click', () => {navMenu.classList.toggle('active');
    
});