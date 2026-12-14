import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { acervoGela } from './data/dadosGela.js';

/**
 * Controlador do Observatório de Referências / Acervo (acervo.html).
 * Implementa busca textual, filtro por categoria, área, ano, autor e ordenação em JS puro.
 */
class AppAcervo {
  #layout;
  #a11yManager;
  #estado = {
    tipo: 'todos',
    busca: '',
    area: 'todas',
    ano: 'todos',
    autor: 'todos',
    ordem: 'recentes'
  };

  constructor() {
    this.#layout = new LayoutComponent('acervo');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    this.#vincularEventos();
    this.#atualizarListagem();
  }

  #vincularEventos() {
    const botoesTipo = document.querySelectorAll('.acervo-pill[data-tipo]');
    for (const botao of botoesTipo) {
      botao.addEventListener('click', () => {
        this.#estado.tipo = botao.dataset.tipo || 'todos';
        for (const outro of botoesTipo) {
          outro.setAttribute('aria-pressed', String(outro === botao));
        }
        this.#atualizarListagem();
      });
    }

    const inputBusca = document.querySelector('#filtro-busca');
    inputBusca?.addEventListener('input', () => {
      this.#estado.busca = inputBusca.value.trim();
      this.#atualizarListagem();
    });

    const selectArea = document.querySelector('#filtro-area');
    selectArea?.addEventListener('change', () => {
      this.#estado.area = selectArea.value;
      this.#atualizarListagem();
    });

    const selectAno = document.querySelector('#filtro-ano');
    selectAno?.addEventListener('change', () => {
      this.#estado.ano = selectAno.value;
      this.#atualizarListagem();
    });

    const selectAutor = document.querySelector('#filtro-autor');
    selectAutor?.addEventListener('change', () => {
      this.#estado.autor = selectAutor.value;
      this.#atualizarListagem();
    });

    const selectOrdem = document.querySelector('#filtro-ordem');
    selectOrdem?.addEventListener('change', () => {
      this.#estado.ordem = selectOrdem.value;
      this.#atualizarListagem();
    });

    document.querySelector('#btn-limpar-vazio')?.addEventListener('click', () => {
      this.#limparTodosFiltros();
    });
  }

  #limparTodosFiltros() {
    this.#estado = {
      tipo: 'todos',
      busca: '',
      area: 'todas',
      ano: 'todos',
      autor: 'todos',
      ordem: 'recentes'
    };

    const inputBusca = document.querySelector('#filtro-busca');
    const selectArea = document.querySelector('#filtro-area');
    const selectAno = document.querySelector('#filtro-ano');
    const selectAutor = document.querySelector('#filtro-autor');
    const selectOrdem = document.querySelector('#filtro-ordem');

    if (inputBusca) inputBusca.value = '';
    if (selectArea) selectArea.value = 'todas';
    if (selectAno) selectAno.value = 'todos';
    if (selectAutor) selectAutor.value = 'todos';
    if (selectOrdem) selectOrdem.value = 'recentes';

    for (const botao of document.querySelectorAll('.acervo-pill[data-tipo]')) {
      botao.setAttribute('aria-pressed', String(botao.dataset.tipo === 'todos'));
    }

    this.#atualizarListagem();
  }

  #filtrarItens() {
    const termo = this.#estado.busca.toLowerCase();

    const filtrados = acervoGela.filter((item) => {
      if (this.#estado.tipo !== 'todos' && item.categoria !== this.#estado.tipo) {
        return false;
      }
      if (this.#estado.area !== 'todas' && item.area !== this.#estado.area) {
        return false;
      }
      if (this.#estado.ano !== 'todos' && item.ano !== this.#estado.ano) {
        return false;
      }
      if (this.#estado.autor !== 'todos' && item.autor !== this.#estado.autor) {
        return false;
      }
      if (termo) {
        const alvo = [
          item.titulo,
          item.autor,
          item.ano,
          item.area,
          item.temas,
          item.categoria,
          item.descricao,
          ...item.tags
        ]
          .join(' ')
          .toLowerCase();
        if (!alvo.includes(termo)) return false;
      }
      return true;
    });

    switch (this.#estado.ordem) {
      case 'antigos':
        return filtrados.sort((a, b) => Number(a.ano) - Number(b.ano));
      case 'az':
        return filtrados.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
      case 'destaque':
        return filtrados.sort((a, b) => Number(b.destaque) - Number(a.destaque));
      case 'recentes':
      default:
        return filtrados.sort((a, b) => Number(b.ano) - Number(a.ano));
    }
  }

  #renderizarChipsAtivos() {
    const chipsWrap = document.querySelector('#acervo-chips');
    if (!chipsWrap) return;

    chipsWrap.innerHTML = '';

    const definicoes = [
      { chave: 'tipo', ativo: this.#estado.tipo !== 'todos', texto: `Tipo: ${this.#estado.tipo}` },
      { chave: 'busca', ativo: Boolean(this.#estado.busca), texto: `Busca: "${this.#estado.busca}"` },
      { chave: 'area', ativo: this.#estado.area !== 'todas', texto: `Área: ${this.#estado.area}` },
      { chave: 'ano', ativo: this.#estado.ano !== 'todos', texto: `Ano: ${this.#estado.ano}` },
      { chave: 'autor', ativo: this.#estado.autor !== 'todos', texto: `Autor: ${this.#estado.autor}` }
    ];

    let temFiltro = false;
    for (const def of definicoes) {
      if (!def.ativo) continue;
      temFiltro = true;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'filtro-chip-ativo';
      chip.setAttribute('aria-label', `Remover filtro ${def.texto}`);
      chip.textContent = `${def.texto} `;
      const fechar = document.createElement('span');
      fechar.setAttribute('aria-hidden', 'true');
      fechar.textContent = '×';
      chip.appendChild(fechar);

      chip.addEventListener('click', () => {
        if (def.chave === 'tipo') {
          this.#estado.tipo = 'todos';
          for (const botao of document.querySelectorAll('.acervo-pill[data-tipo]')) {
            botao.setAttribute('aria-pressed', String(botao.dataset.tipo === 'todos'));
          }
        } else if (def.chave === 'busca') {
          this.#estado.busca = '';
          const input = document.querySelector('#filtro-busca');
          if (input) input.value = '';
        } else if (def.chave === 'area') {
          this.#estado.area = 'todas';
          const sel = document.querySelector('#filtro-area');
          if (sel) sel.value = 'todas';
        } else if (def.chave === 'ano') {
          this.#estado.ano = 'todos';
          const sel = document.querySelector('#filtro-ano');
          if (sel) sel.value = 'todos';
        } else if (def.chave === 'autor') {
          this.#estado.autor = 'todos';
          const sel = document.querySelector('#filtro-autor');
          if (sel) sel.value = 'todos';
        }
        this.#atualizarListagem();
      });

      chipsWrap.appendChild(chip);
    }

    if (temFiltro) {
      const btnLimparTudo = document.createElement('button');
      btnLimparTudo.type = 'button';
      btnLimparTudo.className = 'acervo-limpar-btn';
      btnLimparTudo.textContent = 'Limpar todos os filtros';
      btnLimparTudo.addEventListener('click', () => this.#limparTodosFiltros());
      chipsWrap.appendChild(btnLimparTudo);
    }
  }

  #atualizarListagem() {
    const lista = document.querySelector('#lista-acervo');
    const vazio = document.querySelector('#acervo-vazio');
    const contador = document.querySelector('#acervo-contador');

    this.#renderizarChipsAtivos();
    const resultados = this.#filtrarItens();

    if (contador) {
      contador.textContent = `Exibindo ${resultados.length} de ${acervoGela.length} referências`;
    }

    if (!lista || !vazio) return;

    if (resultados.length === 0) {
      lista.innerHTML = '';
      lista.hidden = true;
      vazio.hidden = false;
      return;
    }

    vazio.hidden = true;
    lista.hidden = false;

    const fragmento = document.createDocumentFragment();
    for (const item of resultados) {
      fragmento.appendChild(item.renderizar());
    }
    lista.replaceChildren(fragmento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppAcervo();
  app.iniciar();
});
