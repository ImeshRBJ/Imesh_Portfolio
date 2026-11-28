const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const themeButton = document.querySelector('.theme-toggle');
const themeIcon = themeButton?.querySelector('span');
const root = document.documentElement;

try {
  const savedTheme = localStorage.getItem('imesh-portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
} catch {}

function updateThemeButton() {
  const darkMode = root.dataset.theme === 'dark';
  if (themeIcon) themeIcon.textContent = darkMode ? '☀' : '☾';
  themeButton?.setAttribute('aria-label', darkMode ? 'Switch to light mode' : 'Switch to dark mode');
  themeButton?.setAttribute('title', darkMode ? 'Switch to light mode' : 'Switch to dark mode');
}

updateThemeButton();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('imesh-portfolio-theme', root.dataset.theme);
  } catch {}
  updateThemeButton();
});

const seeMoreButton = document.querySelector('.see-more');
const projectGrid = document.querySelector('#projectGrid');

seeMoreButton?.addEventListener('click', () => {
  const expanded = seeMoreButton.getAttribute('aria-expanded') === 'true';
  seeMoreButton.setAttribute('aria-expanded', String(!expanded));
  projectGrid?.classList.toggle('show-all', !expanded);
  seeMoreButton.innerHTML = expanded
    ? 'See more <span>↓</span>'
    : 'Show less <span>↑</span>';
});
