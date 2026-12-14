import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { eventosGela, realizacoesGela, parceirosGela } from './data/dadosGela.js';

/**
 * Controlador principal da página inicial (index.html).
 * Inicializa o layout global, acessibilidade e renderiza polimorficamente as coleções dinâmicas.
 */
export class AppHome {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('inicio');
    this.#a11yManager = new AcessibilidadeManager();
  }

  get layout() {
    return this.#layout;
  }

  get a11yManager() {
    return this.#a11yManager;
  }

  /**
   * Inicializa componentes globais e popula as seções dinâmicas da Home.
   */
  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    this.#renderizarColecao('#lista-eventos', eventosGela, 'Nenhum evento próximo disponível.');
    this.#renderizarColecao('#lista-realizacoes', realizacoesGela.slice(0, 2), 'Nenhuma realização cadastrada.');
    this.#renderizarColecao('#lista-parceiros', parceirosGela, 'Nenhum apoio ou parceria cadastrado.');
  }

  /**
   * Renderiza uma lista de instâncias derivadas de ConteudoCard usando polimorfismo (.renderizar()).
   * @param {string} seletor
   * @param {Array<import('./models/ConteudoCard.js').ConteudoCard>} itens
   * @param {string} mensagemVazio
   */
  #renderizarColecao(seletor, itens, mensagemVazio) {
    const container = document.querySelector(seletor);
    if (!container) return;

    container.innerHTML = '';

    if (!Array.isArray(itens) || itens.length === 0) {
      const aviso = document.createElement('p');
      aviso.className = 'section-description';
      aviso.textContent = mensagemVazio;
      container.appendChild(aviso);
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const item of itens) {
      fragmento.appendChild(item.renderizar());
    }
    container.appendChild(fragmento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppHome();
  app.iniciar();
});
