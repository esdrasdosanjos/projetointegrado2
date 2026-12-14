import { ConteudoCard } from './ConteudoCard.js';

/**
 * Modelo de Realização (Portfólio) do GELA.
 * Estende ConteudoCard com renderização em linha horizontal ou item de linha do tempo.
 */
export class Realizacao extends ConteudoCard {
  #ano;
  #dataTexto;
  #local;
  #autoria;
  #textoBotao;
  #destaque;

  /**
   * @param {Object} dados
   * @param {string} [dados.ano=''] Ano da realização
   * @param {string} [dados.dataTexto=''] Data descritiva exibida na linha do tempo
   * @param {string} [dados.local=''] Local da realização
   * @param {string} [dados.autoria=''] Autoria ou coordenação
   * @param {string} [dados.textoBotao='Ver detalhes'] Rótulo do botão de ação
   * @param {boolean} [dados.destaque=false] Marca se a realização está em destaque
   */
  constructor({
    ano = '',
    dataTexto = '',
    local = '',
    autoria = '',
    textoBotao = 'Ver detalhes',
    destaque = false,
    ...base
  }) {
    super(base);
    this.#ano = String(ano);
    this.#dataTexto = String(dataTexto || ano || 'Data a confirmar');
    this.#local = String(local);
    this.#autoria = String(autoria);
    this.#textoBotao = String(textoBotao);
    this.#destaque = Boolean(destaque);
  }

  get ano() {
    return this.#ano;
  }

  get dataTexto() {
    return this.#dataTexto;
  }

  get local() {
    return this.#local;
  }

  get autoria() {
    return this.#autoria;
  }

  get textoBotao() {
    return this.#textoBotao;
  }

  get destaque() {
    return this.#destaque;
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
      img.alt = `Registro visual de ${this.titulo}`;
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

  /**
   * Renderiza item horizontal na linha do tempo de portfolio.html e eventos.html.
   * @param {boolean} [compacto=false] Versão compacta usada em Eventos anteriores
   * @returns {HTMLElement}
   */
  renderizarLinhaDoTempo(compacto = false) {
    const item = this.criarElemento(
      'article',
      compacto ? 'timeline-item timeline-item--compact' : 'timeline-item'
    );
    item.dataset.id = this.id;

    const mediaCard = this.criarElemento('div', 'timeline-item__media-card');
    if (this.imagem) {
      const img = document.createElement('img');
      img.className = 'timeline-item__img';
      img.src = this.imagem;
      img.alt = `Registro de ${this.titulo}`;
      img.loading = 'lazy';
      mediaCard.appendChild(img);
    } else {
      const placeholder = this.criarElemento('div', 'timeline-item__placeholder');
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', `Espaço reservado para imagem de ${this.titulo}`);
      mediaCard.appendChild(placeholder);
    }

    const body = this.criarElemento('div', 'timeline-item__body');

    const marker = this.criarElemento('div', 'timeline-item__marker');
    const dot = this.criarElemento('span', 'timeline-item__dot');
    dot.setAttribute('aria-hidden', 'true');
    const dateEl = this.criarElemento('span', 'timeline-item__date', this.#dataTexto);
    marker.append(dot, dateEl);

    const content = this.criarElemento('div', 'timeline-item__registro');
    const badge = this.criarElemento('span', 'badge timeline-item__badge', this.categoria);
    const titulo = this.criarElemento('h3', 'timeline-item__title', this.titulo);
    const descricao = this.criarElemento('p', 'timeline-item__desc', this.descricao);
    content.append(badge, titulo, descricao);

    const cta = this.criarElemento('a', 'btn btn--primary timeline-item__cta');
    cta.href = this.link;
    cta.textContent = `${this.#textoBotao} `;
    const seta = this.criarElemento('span', 'btn__arrow', '→');
    seta.setAttribute('aria-hidden', 'true');
    cta.appendChild(seta);

    body.append(marker, content, cta);
    item.append(mediaCard, body);
    return item;
  }
}
