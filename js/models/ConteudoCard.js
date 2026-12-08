/**
 * Classe base abstrata para conteúdos exibidos em cartões ou listas editoriais do GELA.
 * Implementa encapsulamento com campos privados (#) e contrato polimórfico via renderizar().
 */
export class ConteudoCard {
  #id;
  #titulo;
  #categoria;
  #descricao;
  #link;
  #imagem;

  /**
   * @param {Object} dados
   * @param {string} dados.id Identificador único do item
   * @param {string} dados.titulo Título principal exibido no cartão
   * @param {string} dados.categoria Rótulo categórico exibido na etiqueta (badge)
   * @param {string} dados.descricao Texto resumo do conteúdo
   * @param {string} [dados.link='#'] URL de destino da ação principal
   * @param {string|null} [dados.imagem=null] Caminho opcional da imagem ilustrativa
   */
  constructor({ id, titulo, categoria, descricao, link = '#', imagem = null }) {
    if (new.target === ConteudoCard) {
      throw new TypeError('ConteudoCard é uma classe abstrata e não pode ser instanciada diretamente.');
    }

    this.#id = String(id ?? '');
    this.#titulo = String(titulo ?? '');
    this.#categoria = String(categoria ?? '');
    this.#descricao = String(descricao ?? '');
    this.#link = String(link ?? '#');
    this.#imagem = imagem ? String(imagem) : null;
  }

  get id() {
    return this.#id;
  }

  get titulo() {
    return this.#titulo;
  }

  get categoria() {
    return this.#categoria;
  }

  get descricao() {
    return this.#descricao;
  }

  get link() {
    return this.#link;
  }

  get imagem() {
    return this.#imagem;
  }

  /**
   * Método polimórfico obrigatório nas subclasses.
   * @returns {HTMLElement} Elemento DOM pronto para inserção no documento
   */
  renderizar() {
    throw new Error('Subclasses de ConteudoCard devem implementar o método renderizar().');
  }

  /**
   * Cria um elemento auxiliar com classe e texto seguro (sem interpolação HTML direta).
   * @param {string} tag
   * @param {string} [className]
   * @param {string} [text]
   * @returns {HTMLElement}
   */
  criarElemento(tag, className = '', text = '') {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }
}
