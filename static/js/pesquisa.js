// Pesquisa textual e filtros da página inicial.
// A pesquisa incide sobre todo o texto de cada cartão (nome, descrição,
// ingredientes e preparação), ignorando maiúsculas e acentos.
document.addEventListener('DOMContentLoaded', () => {
  const campo = document.getElementById('pesquisa');
  const filtroTipo = document.getElementById('filtro-tipo');
  const filtroCozinha = document.getElementById('filtro-cozinha');
  const filtroTag = document.getElementById('filtro-tag');
  const contador = document.getElementById('contador');
  const cartoes = Array.from(document.querySelectorAll('.card'));
  if (!cartoes.length) return;

  const normalizar = (s) => (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Cada cartão pode pertencer a vários valores (listas separadas por vírgula).
  const valores = (cartao, chave) => (cartao.dataset[chave] || '').split(',');

  function aplicar() {
    const texto = normalizar(campo ? campo.value.trim() : '');
    let visiveis = 0;

    cartoes.forEach((cartao) => {
      const okTexto = !texto || normalizar(cartao.textContent).includes(texto);
      const okTipo = !filtroTipo || !filtroTipo.value || valores(cartao, 'tipo').includes(filtroTipo.value);
      const okCozinha = !filtroCozinha || !filtroCozinha.value || valores(cartao, 'cozinha').includes(filtroCozinha.value);
      const okTag = !filtroTag || !filtroTag.value || valores(cartao, 'tags').includes(filtroTag.value);
      const mostrar = okTexto && okTipo && okCozinha && okTag;

      cartao.style.display = mostrar ? '' : 'none';
      if (mostrar) visiveis += 1;
    });

    if (contador) {
      contador.textContent = visiveis === 1 ? '1 receita' : visiveis + ' receitas';
    }
  }

  [campo, filtroTipo, filtroCozinha, filtroTag].forEach((el) => {
    if (el) {
      el.addEventListener('input', aplicar);
      el.addEventListener('change', aplicar);
    }
  });

  aplicar();
});
