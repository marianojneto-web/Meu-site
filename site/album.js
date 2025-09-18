const thumbs = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbClose = document.getElementById('lightbox-close');

thumbs.forEach(t => {
  t.addEventListener('click', () => {
    const full = t.dataset.full || t.src;
    lbImg.src = full;
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden','false');
  });
});
lbClose.addEventListener('click', () => {
  lightbox.classList.add('hidden');
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src = '';
});
// fecha ao clicar fora da imagem
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) { lbClose.click(); }
});
// feche com Escape
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') lbClose.click(); });
