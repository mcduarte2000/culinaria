// Lightbox simples para a galeria de fotografias das receitas.
// Sem dependências: clicar numa miniatura abre a imagem em tamanho real;
// clicar no fundo, no botão «×» ou premir Esc fecha.
// Sem JavaScript, os links abrem a imagem diretamente (melhoria progressiva).
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a.galeria-link');
  if (!links.length) return;

  let overlay = null;
  let ultimoFoco = null;

  function esc(e) {
    if (e.key === 'Escape') fechar();
  }

  function fechar() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', esc);
    if (ultimoFoco) ultimoFoco.focus();
  }

  function abrir(href, alt, largura, altura) {
    ultimoFoco = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Fotografia ampliada');

    const img = document.createElement('img');
    img.src = href;
    img.alt = alt || '';
    if (largura && altura) {
      img.width = Number(largura);
      img.height = Number(altura);
    }

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'lightbox-fechar';
    botao.setAttribute('aria-label', 'Fechar');
    botao.textContent = '×';

    overlay.appendChild(img);
    overlay.appendChild(botao);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    botao.focus();

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === botao) fechar();
    });
    document.addEventListener('keydown', esc);
  }

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const img = link.querySelector('img');
      abrir(link.href, img ? img.alt : '', link.dataset.width, link.dataset.height);
    });
  });
});
