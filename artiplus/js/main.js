// =========================================================
// LP Artiplus · comportamentos da página (mesma base do Aura New Hair)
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
// passive: true avisa o navegador que não vamos bloquear a rolagem,
// então ele rola sem esperar o JS (fica mais suave no celular).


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

// Cada "entrada" diz qual elemento mudou (entrada.target) e se ele
// está aparecendo na tela agora (entrada.isIntersecting: true ou false).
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
