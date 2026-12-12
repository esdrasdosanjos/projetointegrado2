import { ConteudoCard } from './ConteudoCard.js';

/**
 * Modelo de Realização (Portfólio) do GELA.
 * Estende ConteudoCard com renderização em linha horizontal (texto à esquerda, imagem 4:3 à direita).
 */
export class Realizacao extends ConteudoCard {
  #ano;
  #autoria;
  #textoBotao;

  /**
   * @param {Object} dados
   * @param {string} [dados.ano=''] Ano da realização
   * @param {string} [dados.autoria=''] Autoria ou coordenação
   * @param {string} [dados.textoBotao='Ver detalhes'] Rótulo do botão de ação
   */
  constructor({ ano = '', autoria = '', textoBotao = 'Ver detalhes', ...base }) {
    super(base);
    this.#ano = String(ano);
    this.#autoria = String(autoria);
    this.#textoBotao = String(textoBotao);
  }

  get ano() {
    return this.#ano;
  }

  get autoria() {
    return this.#autoria;
  }

  get textoBotao() {
    return this.#textoBotao;
  }

  /**
   * Renderiza a linha de portfólio conforme o componente "Row" de Últimas realizações no Figma.
   * @returns {HTMLElement}
   */
  renderizar() {
    const article = this.criarElemento('article', 'realizacao-row');
    article.dataset.id = this.id;

    const left = this.criarElemento('div', 'realizacao-row__content');
    const top = this.criarElemento('div', 'realizacao-row__top');

    const tags = this.criarElemento('div', 'realizacao-row__tags');
    const badge = this.criarElemento('span', 'badge realizacao-row__badge', this.categoria);
    tags.appendChild(badge);

    const textBlock = this.criarElemento('div', 'realizacao-row__text');
    const titulo = this.criarElemento('h3', 'realizacao-row__title', this.titulo);
    const descricao = this.criarElemento('p', 'realizacao-row__description', this.descricao);
    textBlock.append(titulo, descricao);

    top.append(tags, textBlock);

    const actions = this.criarElemento('div', 'realizacao-row__actions');
    const cta = this.criarElemento('a', 'btn btn--primary realizacao-row__cta');
    cta.href = this.link;
    cta.textContent = `${this.#textoBotao} `;
    const seta = this.criarElemento('span', 'btn__arrow', '→');
    seta.setAttribute('aria-hidden', 'true');
    cta.appendChild(seta);
    actions.appendChild(cta);

    left.append(top, actions);

    const mediaWrapper = this.criarElemento('div', 'realizacao-row__media-wrap');
    if (this.imagem) {
      const img = document.createElement('img');
      img.className = 'realizacao-row__media realizacao-row__media--img';
      img.src = this.imagem;
      img.alt = `Registro visual da realização ${this.titulo}`;
      img.loading = 'lazy';
      mediaWrapper.appendChild(img);
    } else {
      const placeholder = this.criarElemento('div', 'realizacao-row__media');
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', `Espaço reservado para registro visual de ${this.titulo}`);
      mediaWrapper.appendChild(placeholder);
    }

    article.append(left, mediaWrapper);
    return article;
  }
}
