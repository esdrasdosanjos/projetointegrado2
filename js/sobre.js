import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { pesquisadoresGela } from './data/dadosGela.js';

/**
 * Controlador da página Sobre (sobre.html).
 * Inicializa layout/acessibilidade e renderiza a equipe de coordenação a partir dos dados compartilhados.
 */
class AppSobre {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('sobre');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const container = document.querySelector('#lista-coordenacao');
    if (!container) return;

    const fragmento = document.createDocumentFragment();
    for (const pessoa of pesquisadoresGela.slice(0, 2)) {
      fragmento.appendChild(pessoa.renderizar());
    }
    container.replaceChildren(fragmento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppSobre();
  app.iniciar();
});
