// Slider simples: transforma o container das imagens
const slides = document.querySelector('.slides');
const total = document.querySelectorAll('.slide').length;
let index = 0;
function show(i){ slides.style.transform = `translateX(-${i*100}%)`; }
document.querySelector('.next').addEventListener('click', ()=>{ index = (index+1) % total; show(index); });
document.querySelector('.prev').addEventListener('click', ()=>{ index = (index-1 + total) % total; show(index); });
// autoplay a cada 5s
setInterval(()=>{ index = (index+1) % total; show(index); }, 5000);
