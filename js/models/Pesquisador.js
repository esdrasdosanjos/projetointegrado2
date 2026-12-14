import { ConteudoCard } from './ConteudoCard.js';

/**
 * Modelo de Pesquisador(a) integrante do GELA.
 * Estende ConteudoCard com papel acadêmico, moldura visual orgânica e link externo para o Currículo Lattes.
 */
export class Pesquisador extends ConteudoCard {
  #apelido;
  #lattesUrl;
  #variante;
  #imagemPosicao;

  /**
   * @param {Object} dados
   * @param {string} [dados.apelido=''] Nome curto exibido na etiqueta visual do retrato
   * @param {string} [dados.lattesUrl='https://lattes.cnpq.br/'] Link externo do Currículo Lattes
   * @param {'laranja'|'verde'} [dados.variante='laranja'] Paleta da moldura orgânica
   * @param {string} [dados.imagemPosicao='center top'] Ajuste de enquadramento da fotografia
   */
  constructor({
    apelido = '',
    lattesUrl = 'https://lattes.cnpq.br/',
    variante = 'laranja',
    imagemPosicao = 'center top',
    ...base
  }) {
    super(base);
    this.#apelido = String(apelido || base.titulo || '');
    this.#lattesUrl = String(lattesUrl);
    this.#variante = variante === 'verde' ? 'verde' : 'laranja';
    this.#imagemPosicao = String(imagemPosicao);
  }

  get apelido() {
    return this.#apelido;
  }

  get lattesUrl() {
    return this.#lattesUrl;
  }

  get variante() {
    return this.#variante;
  }

  /**
   * Renderiza o cartão de pesquisador conforme os protótipos de Sobre e Pesquisadores.
   * @returns {HTMLElement}
   */
  renderizar() {
    const card = this.criarElemento('article', `card pesquisador-card pesquisador-card--${this.#variante}`);
    card.dataset.id = this.id;

    const media = this.criarElemento('div', 'pesquisador-card__media');
    const blob = this.criarElemento('div', 'pesquisador-card__blob');
    blob.setAttribute('aria-hidden', 'true');

    if (this.imagem) {
      const img = document.createElement('img');
      img.className = 'pesquisador-card__photo';
      img.src = this.imagem;
      img.alt = `Retrato de ${this.titulo}, ${this.categoria.toLowerCase()} do GELA`;
      img.loading = 'lazy';
      img.style.objectPosition = this.#imagemPosicao;
      media.append(blob, img);
    } else {
      const avatarFallback = this.criarElemento('div', 'pesquisador-card__placeholder');
      avatarFallback.setAttribute('role', 'img');
      avatarFallback.setAttribute('aria-label', `Espaço reservado para retrato de ${this.titulo}`);
      media.append(blob, avatarFallback);
    }

    const badgeRotulo = this.criarElemento('span', 'pesquisador-card__name-tag', this.#apelido);
    badgeRotulo.setAttribute('aria-hidden', 'true');
    media.appendChild(badgeRotulo);

    const info = this.criarElemento('div', 'pesquisador-card__info');
    const role = this.criarElemento('p', 'pesquisador-card__role', this.categoria);
    const nome = this.criarElemento('h3', 'pesquisador-card__name', this.titulo);
    const desc = this.criarElemento('p', 'pesquisador-card__bio', this.descricao);

    const cta = this.criarElemento('a', 'btn btn--primary pesquisador-card__cta');
    cta.href = this.#lattesUrl;
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.textContent = 'Ver currículo Lattes ';

    const seta = this.criarElemento('span', 'btn__arrow', '↗');
    seta.setAttribute('aria-hidden', 'true');
    const sr = this.criarElemento('span', 'sr-only', ` de ${this.titulo} (abre em nova aba)`);
    cta.append(seta, sr);

    info.append(role, nome, desc, cta);
    card.append(media, info);
    return card;
  }
}
