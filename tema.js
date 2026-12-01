(() => {
  const storageKey = 'curriculo-fabiana-tema';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // Alguns navegadores bloqueiam o armazenamento ao abrir arquivos locais.
  }

  function applyTheme() {
    const systemDefault = systemTheme.matches ? 'dark' : 'light';
    const theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : systemDefault;
    document.documentElement.dataset.theme = theme;
    document.getElementById('tema')?.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function toggleTheme() {
    savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();

    try {
      localStorage.setItem(storageKey, savedTheme);
    } catch {
      // A escolha continua válida enquanto a página estiver aberta.
    }
  }

  // Aplica as cores antes da primeira pintura. O botão só existe depois.
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('tema');
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', toggleTheme);
  });
})();
