/**
 * Gerenciador de Acessibilidade do GELA.
 * Controla o redimensionamento de fonte (A-/A+), alternância do modo Alto Contraste,
 * integração sob demanda com o VLibras e persistência em localStorage.
 */
export class AcessibilidadeManager {
  #fontScale;
  #altoContraste;
  #vlibrasCarregado;
  #minScale = 0.875;
  #maxScale = 1.5;
  #stepScale = 0.125;
  #liveRegion;
  #storageKeys = Object.freeze({
    fontScale: 'gela_a11y_font_scale',
    altoContraste: 'gela_a11y_alto_contraste'
  });

  constructor() {
    this.#fontScale = this.#carregarEscalaSalva();
    this.#altoContraste = this.#carregarContrasteSalvo();
    this.#vlibrasCarregado = false;
    this.#liveRegion = null;
    this.aplicarPreferencias();
  }

  get fontScale() {
    return this.#fontScale;
  }

  get altoContraste() {
    return this.#altoContraste;
  }

  get vlibrasCarregado() {
    return this.#vlibrasCarregado;
  }

  #carregarEscalaSalva() {
    try {
      const salvo = Number.parseFloat(localStorage.getItem(this.#storageKeys.fontScale));
      if (!Number.isNaN(salvo) && salvo >= this.#minScale && salvo <= this.#maxScale) {
        return salvo;
      }
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
    return 1;
  }

  #carregarContrasteSalvo() {
    try {
      return localStorage.getItem(this.#storageKeys.altoContraste) === 'true';
    } catch {
      return false;
    }
  }

  #salvarPreferencias() {
    try {
      localStorage.setItem(this.#storageKeys.fontScale, String(this.#fontScale));
      localStorage.setItem(this.#storageKeys.altoContraste, String(this.#altoContraste));
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }

  /**
   * Aplica a escala tipográfica e a classe de alto contraste no elemento raiz (<html>).
   */
  aplicarPreferencias() {
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(this.#fontScale));
    root.classList.toggle('alto-contraste', this.#altoContraste);
    root.dataset.tema = this.#altoContraste ? 'alto-contraste' : 'claro';
  }

  /**
   * Aumenta o tamanho base da tipografia até o limite máximo configurado.
   */
  aumentarFonte() {
    if (this.#fontScale >= this.#maxScale) {
      this.#anunciar('Tamanho máximo de fonte atingido.');
      return;
    }
    this.#fontScale = Math.min(this.#maxScale, Number((this.#fontScale + this.#stepScale).toFixed(3)));
    this.aplicarPreferencias();
    this.#salvarPreferencias();
    this.#atualizarEstadoBotoes();
    this.#anunciar(`Tamanho do texto ajustado para ${Math.round(this.#fontScale * 100)}%.`);
  }

  /**
   * Diminui o tamanho base da tipografia até o limite mínimo configurado.
   */
  diminuirFonte() {
    if (this.#fontScale <= this.#minScale) {
      this.#anunciar('Tamanho mínimo de fonte atingido.');
      return;
    }
    this.#fontScale = Math.max(this.#minScale, Number((this.#fontScale - this.#stepScale).toFixed(3)));
    this.aplicarPreferencias();
    this.#salvarPreferencias();
    this.#atualizarEstadoBotoes();
    this.#anunciar(`Tamanho do texto ajustado para ${Math.round(this.#fontScale * 100)}%.`);
  }

  /**
   * Alterna o modo de Alto Contraste e persiste a escolha.
   */
  alternarAltoContraste() {
    this.#altoContraste = !this.#altoContraste;
    this.aplicarPreferencias();
    this.#salvarPreferencias();
    this.#atualizarEstadoBotoes();
    this.#anunciar(this.#altoContraste ? 'Modo alto contraste ativado.' : 'Modo alto contraste desativado.');
  }

  /**
   * Carrega e ativa o widget oficial VLibras sob demanda sem bloquear a renderização inicial.
   */
  ativarVLibras() {
    const existente = document.querySelector('[vw-access-button]');
    if (this.#vlibrasCarregado && existente) {
      existente.click();
      this.#anunciar('Widget VLibras alternado.');
      return;
    }

    if (!document.querySelector('[vw]')) {
      const container = document.createElement('div');
      container.setAttribute('vw', '');
      container.className = 'enabled';
      container.innerHTML = `
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>
      `;
      document.body.appendChild(container);
    }

    const script = document.createElement('script');
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    script.onload = () => {
      if (window.VLibras && typeof window.VLibras.Widget === 'function') {
        new window.VLibras.Widget('https://vlibras.gov.br/app');
        this.#vlibrasCarregado = true;
        this.#atualizarEstadoBotoes();
        this.#anunciar('Tradutor VLibras carregado.');
        const btn = document.querySelector('[vw-access-button]');
        if (btn) btn.click();
      }
    };
    script.onerror = () => {
      this.#anunciar('Não foi possível carregar o VLibras no momento. Verifique sua conexão.');
    };
    document.body.appendChild(script);
  }

  /**
   * Vincula os botões da barra de acessibilidade aos métodos do gerenciador.
   * @param {ParentNode} [container=document]
   */
  vincularControles(container = document) {
    this.#liveRegion = container.querySelector('#a11y-live-region') || document.getElementById('a11y-live-region');

    const btnDiminuir = container.querySelector('[data-a11y="diminuir"]');
    const btnAumentar = container.querySelector('[data-a11y="aumentar"]');
    const btnContraste = container.querySelector('[data-a11y="contraste"]');
    const btnVlibras = container.querySelector('[data-a11y="vlibras"]');

    btnDiminuir?.addEventListener('click', () => this.diminuirFonte());
    btnAumentar?.addEventListener('click', () => this.aumentarFonte());
    btnContraste?.addEventListener('click', () => this.alternarAltoContraste());
    btnVlibras?.addEventListener('click', () => this.ativarVLibras());

    this.#atualizarEstadoBotoes(container);
  }

  #atualizarEstadoBotoes(container = document) {
    const btnContraste = container.querySelector('[data-a11y="contraste"]');
    const btnVlibras = container.querySelector('[data-a11y="vlibras"]');
    const btnDiminuir = container.querySelector('[data-a11y="diminuir"]');
    const btnAumentar = container.querySelector('[data-a11y="aumentar"]');

    if (btnContraste) {
      btnContraste.setAttribute('aria-pressed', String(this.#altoContraste));
    }
    if (btnVlibras) {
      btnVlibras.setAttribute('aria-pressed', String(this.#vlibrasCarregado));
    }
    if (btnDiminuir) {
      btnDiminuir.setAttribute('aria-disabled', String(this.#fontScale <= this.#minScale));
    }
    if (btnAumentar) {
      btnAumentar.setAttribute('aria-disabled', String(this.#fontScale >= this.#maxScale));
    }
  }

  #anunciar(mensagem) {
    if (!this.#liveRegion) return;
    this.#liveRegion.textContent = '';
    window.requestAnimationFrame(() => {
      if (this.#liveRegion) {
        this.#liveRegion.textContent = mensagem;
      }
    });
  }
}
