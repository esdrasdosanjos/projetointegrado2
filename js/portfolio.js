import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { realizacoesGela } from './data/dadosGela.js';

const ROTULOS_ORDEM = {
  recentes: 'Mais recentes',
  antigos: 'Mais antigos',
  destaque: 'Em destaque',
  atualizado: 'Atualizado'
};

/**
 * Controlador da página de Portfólio (portfolio.html).
 * Gerencia ordenação cronológica e destaques das realizações do GELA.
 */
class AppPortfolio {
  #layout;
  #a11yManager;
  #ordemAtual = 'antigos';

  constructor() {
    this.#layout = new LayoutComponent('portfolio');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const selectOrdem = document.querySelector('#portfolio-ordem');
    const chip = document.querySelector('#portfolio-chip-ativo');
    const chipTexto = document.querySelector('#portfolio-chip-texto');
    const btnLimpar = document.querySelector('#portfolio-chip-limpar');
    const btnVerTudo = document.querySelector('#portfolio-ver-tudo');

    if (selectOrdem) {
      selectOrdem.value = this.#ordemAtual;
      selectOrdem.addEventListener('change', () => {
        this.#ordemAtual = selectOrdem.value;
        this.#atualizarLista();
      });
    }

    btnLimpar?.addEventListener('click', () => {
      this.#ordemAtual = 'recentes';
      if (selectOrdem) selectOrdem.value = 'recentes';
      this.#atualizarLista();
    });

    btnVerTudo?.addEventListener('click', () => {
      this.#ordemAtual = 'recentes';
      if (selectOrdem) selectOrdem.value = 'recentes';
      this.#atualizarLista();
      document.querySelector('#lista-portfolio')?.scrollIntoView({ behavior: 'smooth' });
    });

    this.#atualizarLista(chip, chipTexto);
  }

  #obterOrdenados() {
    const copia = [...realizacoesGela];
    switch (this.#ordemAtual) {
      case 'antigos':
        return copia.sort((a, b) => Number(a.ano) - Number(b.ano));
      case 'destaque':
        return copia.filter((item) => item.destaque);
      case 'atualizado':
      case 'recentes':
      default:
        return copia.sort((a, b) => Number(b.ano) - Number(a.ano));
    }
  }

  #atualizarLista() {
    const container = document.querySelector('#lista-portfolio');
    const status = document.querySelector('#portfolio-status');
    const chip = document.querySelector('#portfolio-chip-ativo');
    const chipTexto = document.querySelector('#portfolio-chip-texto');

    if (!container) return;

    const itens = this.#obterOrdenados();
    const fragmento = document.createDocumentFragment();
    for (const item of itens) {
      fragmento.appendChild(item.renderizarLinhaDoTempo(false));
    }
    container.replaceChildren(fragmento);

    if (chip && chipTexto) {
      chipTexto.textContent = ROTULOS_ORDEM[this.#ordemAtual] || 'Mais recentes';
      chip.hidden = false;
    }

    if (status) {
      status.textContent = `Exibindo ${itens.length} ${itens.length === 1 ? 'realização' : 'realizações'} (${ROTULOS_ORDEM[this.#ordemAtual]}).`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppPortfolio();
  app.iniciar();
});
