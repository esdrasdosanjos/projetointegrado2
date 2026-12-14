import { ConteudoCard } from './ConteudoCard.js';

const ICONE_DATA_SVG = `
  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.75 4.75V10.75H14.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const ICONE_LOCAL_SVG = `
  <svg width="16" height="20" viewBox="0 0 16 21" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.42009 19.82C7.59009 19.94 7.80009 20.01 8.00009 20.01C8.20009 20.01 8.41009 19.95 8.58009 19.82C8.88009 19.6 16.0301 14.45 16.0001 8C16.0001 3.59 12.4101 0 8.00009 0C3.59009 0 9.41395e-05 3.59 9.41395e-05 8C-0.0299059 14.45 7.12009 19.6 7.42009 19.82ZM8.00009 2.01C11.3101 2.01 14.0001 4.7 14.0001 8.01C14.0201 12.45 9.61009 16.44 8.00009 17.75C6.39009 16.44 1.98009 12.46 2.00009 8.01C2.00009 4.7 4.69009 2.01 8.00009 2.01Z" fill="currentColor"/>
  </svg>
`;

/**
 * Modelo de Evento do GELA.
 * Estende ConteudoCard adicionando data, local e renderização específica de card editorial.
 */
export class Evento extends ConteudoCard {
  #data;
  #local;
  #textoBotao;

  /**
   * @param {Object} dados
   * @param {string} dados.data Data e horário do evento
   * @param {string} dados.local Localização do evento
   * @param {string} [dados.textoBotao='Ver mais informações'] Rótulo do botão de ação
   */
  constructor({ data, local, textoBotao = 'Ver mais informações', ...base }) {
    super(base);
    this.#data = String(data ?? '');
    this.#local = String(local ?? '');
    this.#textoBotao = String(textoBotao);
  }

  get data() {
    return this.#data;
  }

  get local() {
    return this.#local;
  }

  get textoBotao() {
    return this.#textoBotao;
  }

  /**
   * Renderiza o card de evento conforme o componente "Card editorial" do Figma.
   * @returns {HTMLElement}
   */
  renderizar() {
    const article = this.criarElemento('article', 'card evento-card');
    article.dataset.id = this.id;

    if (this.imagem) {
      const img = document.createElement('img');
      img.className = 'evento-card__media evento-card__media--img';
      img.src = this.imagem;
      img.alt = `Imagem ilustrativa do evento ${this.titulo}`;
      img.loading = 'lazy';
      article.appendChild(img);
    } else {
      const placeholder = this.criarElemento('div', 'evento-card__media');
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', `Espaço reservado para imagem do evento ${this.titulo}`);
      article.appendChild(placeholder);
    }

    const titulo = this.criarElemento('h3', 'evento-card__title', this.titulo);
    const badge = this.criarElemento('span', 'badge evento-card__badge', this.categoria);
    const descricao = this.criarElemento('p', 'evento-card__description', this.descricao);

    const metaList = this.criarElemento('ul', 'evento-card__meta');

    const itemData = this.criarElemento('li', 'evento-card__meta-item');
    itemData.innerHTML = `${ICONE_DATA_SVG}<span></span>`;
    itemData.querySelector('span').textContent = this.#data;

    const itemLocal = this.criarElemento('li', 'evento-card__meta-item');
    itemLocal.innerHTML = `${ICONE_LOCAL_SVG}<span></span>`;
    itemLocal.querySelector('span').textContent = this.#local;

    metaList.append(itemData, itemLocal);

    const cta = this.criarElemento('a', 'btn btn--primary evento-card__cta');
    cta.href = this.link;
    cta.textContent = `${this.#textoBotao} `;
    const seta = this.criarElemento('span', 'btn__arrow', '↗');
    seta.setAttribute('aria-hidden', 'true');
    cta.appendChild(seta);

    article.append(titulo, badge, descricao, metaList, cta);
    return article;
  }
}
