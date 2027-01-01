// Pesquisa textual e filtros da página inicial.
// O texto integral é carregado do índice JSON apenas quando é necessário.
document.addEventListener('DOMContentLoaded', () => {
  const campo = document.getElementById('pesquisa');
  const filtroTipo = document.getElementById('filtro-tipo');
  const filtroCozinha = document.getElementById('filtro-cozinha');
  const filtroTag = document.getElementById('filtro-tag');
  const contador = document.getElementById('contador');
  const cartoes = Array.from(document.querySelectorAll('.card'));
  if (!campo || !cartoes.length) return;

  const normalizar = (s) => (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Cada cartão pode pertencer a vários valores (listas separadas por vírgula).
  const valores = (cartao, chave) => (cartao.dataset[chave] || '').split(',');
  const caminho = (url) => new URL(url, window.location.origin).pathname;

  const textoIndice = (entrada) => normalizar([
    entrada.nome,
    entrada.descricao,
    entrada.dificuldade,
    entrada.doses,
    entrada.preparacao,
    entrada.confeccao,
    entrada.repouso,
    ...(entrada.tipos || []),
    ...(entrada.cozinhas || []),
    ...(entrada.tags || []),
    entrada.conteudo
  ].filter((valor) => valor !== null && valor !== undefined && valor !== '').join(' '));

  let indice = null;
  let pedido = null;
  let versao = 0;

  async function carregarIndice() {
    if (indice) return indice;
    if (!campo.dataset.indice) return null;
    if (!pedido) {
      pedido = fetch(campo.dataset.indice)
        .then((resposta) => {
          if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
          return resposta.json();
        })
        .then((entradas) => {
          indice = new Map(entradas.map((entrada) => [caminho(entrada.url), textoIndice(entrada)]));
          return indice;
        })
        .catch((erro) => {
          console.error('Não foi possível carregar o índice de pesquisa.', erro);
          pedido = null;
          return null;
        });
    }
    return pedido;
  }

  function chaveCartao(cartao) {
    const ligacao = cartao.querySelector('.card-titulo');
    return ligacao ? caminho(ligacao.href) : '';
  }

  async function aplicar() {
    const versaoAtual = ++versao;
    const texto = normalizar(campo.value.trim());
    let mapa = null;

    if (texto) {
      if (contador && !indice) contador.textContent = 'A carregar índice de pesquisa…';
      mapa = await carregarIndice();
      // Ignora uma pesquisa antiga que termine depois de uma mais recente.
      if (versaoAtual !== versao) return;
    }

    let visiveis = 0;
    cartoes.forEach((cartao) => {
      let textoCartao = normalizar(cartao.textContent);
      if (mapa) {
        const indexado = mapa.get(chaveCartao(cartao));
        if (indexado !== undefined) textoCartao = indexado;
      }
      const okTexto = !texto || textoCartao.includes(texto);
      const okTipo = !filtroTipo || !filtroTipo.value || valores(cartao, 'tipo').includes(filtroTipo.value);
      const okCozinha = !filtroCozinha || !filtroCozinha.value || valores(cartao, 'cozinha').includes(filtroCozinha.value);
      const okTag = !filtroTag || !filtroTag.value || valores(cartao, 'tags').includes(filtroTag.value);
      const mostrar = okTexto && okTipo && okCozinha && okTag;

      cartao.style.display = mostrar ? '' : 'none';
      if (mostrar) visiveis += 1;
    });

    if (contador) {
      const resultado = visiveis === 1 ? '1 receita' : visiveis + ' receitas';
      contador.textContent = texto && !mapa ? resultado + '. Pesquisa completa indisponível.' : resultado;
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
