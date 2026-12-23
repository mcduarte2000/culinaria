// Alternância entre tema claro e escuro.
// A preferência fica guardada em localStorage; sem preferência guardada,
// o script no <head> segue a definição do sistema.
document.addEventListener('DOMContentLoaded', () => {
  const botao = document.getElementById('toggle-tema');
  if (!botao) return;

  const temaAtual = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  const atualizarRotulo = () => {
    const escuro = temaAtual() === 'dark';
    const rotulo = escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro';
    botao.setAttribute('aria-label', rotulo);
    botao.setAttribute('title', rotulo);
  };

  botao.addEventListener('click', () => {
    const novo = temaAtual() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = novo;
    try { localStorage.setItem('tema', novo); } catch (e) { /* modo privado */ }
    atualizarRotulo();
  });

  atualizarRotulo();
});
