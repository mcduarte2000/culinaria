// Tema claro/escuro do site.
//
// Automático pela HORA LOCAL do dispositivo: entre as 08:00 e as 20:00 o tema
// é claro; fora desse período é escuro. A mudança é reaplicada a cada minuto
// e quando o separador volta a ficar visível, mesmo com a página aberta.
//
// O botão «toggle-tema» permite mudar manualmente, como antes: a escolha fica
// guardada em localStorage ('tema') e PREVALECE sobre o automático — enquanto
// houver escolha manual guardada, o automático não intervém. Para voltar ao
// automático é preciso remover essa chave (não há botão «auto»).
//
// O script inline do <head> (layouts/partials/head.html) aplica o tema antes de
// pintar, para evitar flash; manter a lógica da hora sincronizada com este ficheiro.
(function () {
  const CHAVE = 'tema';
  const COR_CLARO = '#faf7f2';
  const COR_ESCURO = '#1d1a16';

  // 'light' entre 08:00 e 19:59; 'dark' das 20:00 às 07:59.
  // Recebe um Date opcional (para testes); por defeito, a hora local atual.
  function porHora(data) {
    const h = (data || new Date()).getHours();
    return h >= 8 && h < 20 ? 'light' : 'dark';
  }

  function guardado() {
    try {
      const t = localStorage.getItem(CHAVE);
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) {
      return null; // modo privado / localStorage indisponível
    }
  }

  function temaAtual() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function atualizarRotulo() {
    const botao = document.getElementById('toggle-tema');
    if (!botao) return;
    const rotulo = temaAtual() === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro';
    botao.setAttribute('aria-label', rotulo);
    botao.setAttribute('title', rotulo);
  }

  function aplicar(t) {
    document.documentElement.dataset.theme = t;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? COR_ESCURO : COR_CLARO);
    atualizarRotulo();
  }

  // Reavalia o automático, mas só quando NÃO há escolha manual guardada.
  function atualizarAuto() {
    if (guardado()) return;
    aplicar(porHora());
  }

  document.addEventListener('DOMContentLoaded', () => {
    // O <head> já aplicou o tema antes de pintar; aqui reforços e ligamos o botão.
    aplicar(guardado() || porHora());

    const botao = document.getElementById('toggle-tema');
    if (botao) {
      botao.addEventListener('click', () => {
        const novo = temaAtual() === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(CHAVE, novo); } catch (e) { /* modo privado */ }
        aplicar(novo); // escolha manual: prevalece sobre o automático
      });
    }

    // Muda sozinho às 08:00/20:00, mesmo com a página aberta (sem escolha
    // manual), e ao voltar a ver o separador.
    setInterval(atualizarAuto, 60000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) atualizarAuto();
    });
  });

  // Exposto para testes e reutilização.
  window.Tema = { porHora, guardado, aplicar, atualizarAuto };
})();
