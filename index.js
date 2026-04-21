// Import stylesheets
// import './style.css';
import './testing.css';

let modeToggle = document.querySelector('.mode-toggle');

let darkMode = document.querySelector('.dark-mode');

modeToggle.addEventListener('click', () => {
  darkMode.classList.toggle('active');
  modeToggle.classList.toggle('active');
});

window.addEventListener('DOMContentLoaded', function () {
  const bodyHeight = document.body.offsetHeight;
  const darkModeBox = document.getElementById('dark-mode');
  darkModeBox.style.width = bodyHeight + 'px';
  darkModeBox.style.height = bodyHeight + 'px';
});
