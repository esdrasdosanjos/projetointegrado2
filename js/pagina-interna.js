import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';

/**
 * Controlador reutilizável para páginas internas e páginas de apoio.
 * Lê o atributo data-pagina do <body> para configurar o estado ativo do menu
 * e inicializar barra de acessibilidade, cabeçalho e rodapé automaticamente.
 */
export class AppPaginaInterna {
  #pagina;
  #layout;
  #a11yManager;

  /**
   * @param {string} [pagina]
   */
  constructor(pagina = document.body?.dataset?.pagina || '') {
    this.#pagina = String(pagina);
    this.#layout = new LayoutComponent(this.#pagina);
    this.#a11yManager = new AcessibilidadeManager();
  }

  get pagina() {
    return this.#pagina;
  }

  get layout() {
    return this.#layout;
  }

  get a11yManager() {
    return this.#a11yManager;
  }

  /**
   * Inicializa o layout global, controles de acessibilidade e ação de retorno nas páginas de apoio.
   */
  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);
    this.#configurarBotaoVoltar();
  }

  #configurarBotaoVoltar() {
    const botoesVoltar = document.querySelectorAll('[data-acao="voltar"]');
    for (const botao of botoesVoltar) {
      botao.addEventListener('click', (event) => {
        if (window.history.length > 1 && document.referrer.startsWith(window.location.origin)) {
          event.preventDefault();
          window.history.back();
        }
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppPaginaInterna();
  app.iniciar();
});
