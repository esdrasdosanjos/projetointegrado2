import { ConteudoCard } from './ConteudoCard.js';

/**
 * Modelo de Apoio ou Parceria institucional do GELA.
 * Estende ConteudoCard com suporte a vínculo externo acessível e área de logotipo.
 */
export class Parceiro extends ConteudoCard {
  #sigla;
  #textoLink;
  #externo;

  /**
   * @param {Object} dados
   * @param {string} [dados.sigla=''] Sigla ou nome curto da instituição
   * @param {string} [dados.textoLink='Visitar site'] Texto do link de saída
   * @param {boolean} [dados.externo=true] Indica se o link abre em nova aba
   */
  constructor({ sigla = '', textoLink = 'Visitar site', externo = true, ...base }) {
    super(base);
    this.#sigla = String(sigla);
    this.#textoLink = String(textoLink);
    this.#externo = Boolean(externo);
  }

  get sigla() {
    return this.#sigla;
  }

  get textoLink() {
    return this.#textoLink;
  }

  get externo() {
    return this.#externo;
  }

  /**
   * Renderiza o cartão de apoio/parceria conforme o Figma.
   * @returns {HTMLElement}
   */
  renderizar() {
    const article = this.criarElemento('article', 'card parceiro-card');
    article.dataset.id = this.id;

    if (this.imagem) {
      const img = document.createElement('img');
      img.className = 'parceiro-card__logo-box parceiro-card__logo-box--img';
      img.src = this.imagem;
      img.alt = `Logotipo institucional de ${this.titulo}`;
      img.loading = 'lazy';
      article.appendChild(img);
    } else {
      const logoBox = this.criarElemento('div', 'parceiro-card__logo-box');
      logoBox.setAttribute('role', 'img');
      logoBox.setAttribute('aria-label', `Espaço reservado para logotipo de ${this.titulo}`);
      article.appendChild(logoBox);
    }

    const badge = this.criarElemento('span', 'badge parceiro-card__badge', this.categoria);
    const info = this.criarElemento('div', 'parceiro-card__info');
    const titulo = this.criarElemento('h3', 'parceiro-card__title', this.titulo);
    const descricao = this.criarElemento('p', 'parceiro-card__description', this.descricao);

    const link = this.criarElemento('a', 'parceiro-card__link');
    link.href = this.link;
    if (this.#externo && /^https?:\/\//i.test(this.link)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.textContent = `${this.#textoLink} `;

    const seta = this.criarElemento('span', '', '↗');
    seta.setAttribute('aria-hidden', 'true');
    link.appendChild(seta);

    if (this.#externo) {
      const sr = this.criarElemento('span', 'sr-only', ` — ${this.titulo} (abre em nova aba)`);
      link.appendChild(sr);
    }

    info.append(titulo, descricao, link);
    article.append(badge, info);
    return article;
  }
}
