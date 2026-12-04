// =========================================================
// LP Aura New Hair · comportamentos da página
// 1. Sombra no header ao rolar
// 2. CTA fixo no celular (aparece depois do hero, some nos kits)
// 3. FAQ: abre uma pergunta por vez
// 4. Ano automático no rodapé
// =========================================================

// 1. Sombra no header ao rolar
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('rolou', window.scrollY > 10);
}, { passive: true });


// 2. CTA fixo
// IntersectionObserver "observa" elementos e avisa quando entram/saem da tela.
const ctaFixo = document.getElementById('ctaFixo');
const hero = document.getElementById('topo');
const kits = document.getElementById('kits');

let heroVisivel = true;
let kitsVisivel = false;

function atualizarCta() {
  const mostrar = !heroVisivel && !kitsVisivel;
  ctaFixo.classList.toggle('visivel', mostrar);
  // acessibilidade: quando escondido, o leitor de tela e o Tab ignoram
  ctaFixo.setAttribute('aria-hidden', String(!mostrar));
  ctaFixo.querySelector('a').tabIndex = mostrar ? 0 : -1;
}

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.target === hero) heroVisivel = entrada.isIntersecting;
    if (entrada.target === kits) kitsVisivel = entrada.isIntersecting;
  });
  atualizarCta();
});

observador.observe(hero);
observador.observe(kits);


// 3. FAQ: ao abrir uma pergunta, fecha as outras
const perguntas = document.querySelectorAll('.faq details');

perguntas.forEach((pergunta) => {
  pergunta.addEventListener('toggle', () => {
    if (!pergunta.open) return;
    perguntas.forEach((outra) => {
      if (outra !== pergunta) outra.open = false;
    });
  });
});


// 4. Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
