import { ConteudoCard } from './ConteudoCard.js';

/**
 * Modelo de Referência catalográfica do Acervo / Observatório do GELA.
 * Estende ConteudoCard com metadados bibliográficos, curadoria e suporte a leitura embarcada.
 */
export class Referencia extends ConteudoCard {
  #autor;
  #ano;
  #area;
  #temas;
  #paginas;
  #subtitulo;
  #fichaTecnica;
  #tags;
  #resumo;
  #notaCuratorial;
  #abnt;
  #linkDriveView;
  #linkDrivePreview;
  #relacionados;
  #destaque;

  constructor({
    autor = '',
    ano = '',
    area = '',
    temas = '',
    paginas = '',
    subtitulo = '',
    fichaTecnica = '',
    tags = [],
    resumo = '',
    notaCuratorial = [],
    abnt = '',
    linkDriveView = '',
    linkDrivePreview = '',
    relacionados = [],
    destaque = false,
    ...base
  }) {
    super(base);
    this.#autor = String(autor);
    this.#ano = String(ano);
    this.#area = String(area);
    this.#temas = String(temas);
    this.#paginas = String(paginas);
    this.#subtitulo = String(subtitulo || base.descricao || '');
    this.#fichaTecnica = String(fichaTecnica);
    this.#tags = Array.isArray(tags) ? tags.map(String) : [];
    this.#resumo = String(resumo);
    this.#notaCuratorial = Array.isArray(notaCuratorial)
      ? notaCuratorial.map(String)
      : notaCuratorial
        ? [String(notaCuratorial)]
        : [];
    this.#abnt = String(abnt);
    this.#linkDriveView = String(linkDriveView);
    this.#linkDrivePreview = String(linkDrivePreview);
    this.#relacionados = Array.isArray(relacionados) ? relacionados.map(String) : [];
    this.#destaque = Boolean(destaque);
  }

  get autor() {
    return this.#autor;
  }

  get ano() {
    return this.#ano;
  }

  get area() {
    return this.#area;
  }

  get temas() {
    return this.#temas;
  }

  get paginas() {
    return this.#paginas;
  }

  get subtitulo() {
    return this.#subtitulo;
  }

  get fichaTecnica() {
    return this.#fichaTecnica;
  }

  get tags() {
    return [...this.#tags];
  }

  get resumo() {
    return this.#resumo;
  }

  get notaCuratorial() {
    return [...this.#notaCuratorial];
  }

  get abnt() {
    return this.#abnt;
  }

  get linkDriveView() {
    return this.#linkDriveView;
  }

  get linkDrivePreview() {
    return this.#linkDrivePreview;
  }

  get relacionados() {
    return [...this.#relacionados];
  }

  get destaque() {
    return this.#destaque;
  }

  /**
   * Renderiza o cartão bibliográfico exibido em acervo.html e em referências relacionadas.
   * @returns {HTMLElement}
   */
  renderizar() {
    const card = this.criarElemento('article', 'card referencia-card');
    card.dataset.id = this.id;

    const header = this.criarElemento('div', 'referencia-card__top');
    const badge = this.criarElemento('span', 'badge referencia-card__badge', this.categoria);
    const autorAnoTexto =
      this.#autor && this.#ano
        ? `${this.#autor} · ${this.#ano}`
        : this.#autor || this.#ano || 'Autoria e ano a confirmar';
    const metaInfo = this.criarElemento('span', 'referencia-card__meta-info', autorAnoTexto);
    header.append(badge, metaInfo);

    const titulo = this.criarElemento('h3', 'referencia-card__title', this.titulo);
    const subtitulo = this.criarElemento(
      'p',
      'referencia-card__temas',
      this.#temas || this.descricao
    );

    const cta = this.criarElemento('a', 'btn btn--primary referencia-card__cta');
    cta.href = this.link || `acervo-item.html?id=${encodeURIComponent(this.id)}`;
    cta.textContent = 'Acessar referência ';
    const seta = this.criarElemento('span', 'btn__arrow', '→');
    seta.setAttribute('aria-hidden', 'true');
    cta.appendChild(seta);

    card.append(header, titulo, subtitulo, cta);
    return card;
  }
}
