import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { eventosGela, realizacoesGela } from './data/dadosGela.js';

/**
 * Controlador da página de Eventos (eventos.html).
 * Renderiza agenda de próximos eventos (ou estado vazio acessível) e histórico de eventos anteriores.
 */
class AppEventos {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('eventos');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const listaProximos = document.querySelector('#lista-proximos-eventos');
    const vazioProximos = document.querySelector('#eventos-empty');
    const listaAnteriores = document.querySelector('#lista-eventos-anteriores');

    if (listaProximos && vazioProximos) {
      if (!Array.isArray(eventosGela) || eventosGela.length === 0) {
        listaProximos.replaceChildren();
        listaProximos.hidden = true;
        vazioProximos.hidden = false;
      } else {
        const frag = document.createDocumentFragment();
        for (const evento of eventosGela) {
          const card = evento.renderizar();
          card.id = evento.id;
          frag.appendChild(card);
        }
        listaProximos.replaceChildren(frag);
        const temCards = listaProximos.children.length > 0;
        listaProximos.hidden = !temCards;
        vazioProximos.hidden = temCards;
      }
    }

    if (listaAnteriores) {
      const frag = document.createDocumentFragment();
      for (const realizacao of realizacoesGela) {
        frag.appendChild(realizacao.renderizarLinhaDoTempo(true));
      }
      listaAnteriores.replaceChildren(frag);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppEventos();
  app.iniciar();
});
