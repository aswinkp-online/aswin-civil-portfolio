const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));
document.getElementById('year').textContent = new Date().getFullYear();

// Show only the project images that exist
document.querySelectorAll('img[data-src]').forEach((img) => {
  img.onload = () => {
    img.closest('figure').hidden = false;
    document.getElementById('gallery').hidden = false;
  };
  img.src = img.dataset.src;
});
