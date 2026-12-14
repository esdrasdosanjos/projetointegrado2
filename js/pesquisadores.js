import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { pesquisadoresGela } from './data/dadosGela.js';

/**
 * Controlador da página de Pesquisadores (pesquisadores.html).
 * Renderiza docentes e estudantes usando polimorfismo da classe Pesquisador.
 */
class AppPesquisadores {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('pesquisadores');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const container = document.querySelector('#lista-pesquisadores');
    if (!container) return;

    const fragmento = document.createDocumentFragment();
    for (const pessoa of pesquisadoresGela) {
      fragmento.appendChild(pessoa.renderizar());
    }
    container.replaceChildren(fragmento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppPesquisadores();
  app.iniciar();
});
