import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { acervoGela } from './data/dadosGela.js';

const ICONE_COPIAR_SVG = `
  <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4H10.82C10.4 2.84 9.3 2 8 2C6.7 2 5.6 2.84 5.18 4H3C1.9 4 1 4.9 1 6V17C1 18.1 1.9 19 3 19H13C14.1 19 15 18.1 15 17V6C15 4.9 14.1 4 13 4ZM8 4C8.55 4 9 4.45 9 5C9 5.55 8.55 6 8 6C7.45 6 7 5.55 7 5C7 4.45 7.45 4 8 4ZM13 17H3V6H4V8H12V6H13V17Z" fill="currentColor"/>
  </svg>
`;

/**
 * Controlador da página de Detalhe da Referência (acervo-item.html).
 * Preenche ficha técnica, resumo, nota curatorial, citação ABNT copiável e leitor PDF embutido.
 */
class AppAcervoItem {
  #layout;
  #a11yManager;
  #timeoutCopia = null;

  constructor() {
    this.#layout = new LayoutComponent('acervo');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'benjamin-reprodutibilidade';
    const ref = acervoGela.find((item) => item.id === id) || acervoGela[0];

    this.#preencherPagina(ref);
  }

  #preencherPagina(ref) {
    document.title = `${ref.titulo} — Acervo GELA`;

    const elTitulo = document.querySelector('#ref-titulo');
    const elTipoPaginas = document.querySelector('#ref-tipo-paginas');
    const elSubtitulo = document.querySelector('#ref-subtitulo');
    const elCapa = document.querySelector('#ref-capa');
    const elFichaTexto = document.querySelector('#ref-ficha-texto');
    const elAutor = document.querySelector('#ref-autor');
    const elAno = document.querySelector('#ref-ano');
    const elArea = document.querySelector('#ref-area');
    const elTags = document.querySelector('#ref-tags');
    const elBtnLer = document.querySelector('#btn-ler-completo');
    const elResumo = document.querySelector('#ref-resumo');
    const elNota = document.querySelector('#ref-nota');
    const elAbnt = document.querySelector('#texto-abnt');
    const elIframe = document.querySelector('#iframe-pdf');
    const elFallbackLink = document.querySelector('#pdf-fallback-link');
    const elRelacionadas = document.querySelector('#ref-relacionadas');

    if (elTitulo) elTitulo.textContent = ref.titulo;
    if (elTipoPaginas) {
      elTipoPaginas.textContent = ref.paginas ? `${ref.categoria} · ${ref.paginas}` : ref.categoria;
    }
    if (elSubtitulo) elSubtitulo.textContent = ref.subtitulo;

    if (elCapa) {
      elCapa.src = ref.imagem || 'assets/images/livro-benjamin-capa.png';
      elCapa.alt = `Capa ou imagem ilustrativa da obra ${ref.titulo}`;
    }

    if (elFichaTexto) elFichaTexto.textContent = ref.fichaTecnica;
    if (elAutor) elAutor.textContent = ref.autor || 'A confirmar';
    if (elAno) elAno.textContent = ref.ano || 'A confirmar';
    if (elArea) elArea.textContent = ref.area || 'Geral';
    if (elTags) elTags.textContent = ref.tags.join(', ') || ref.temas;

    if (elBtnLer && ref.linkDriveView) {
      elBtnLer.href = ref.linkDriveView;
    }

    if (elResumo) elResumo.textContent = ref.resumo;

    if (elNota) {
      elNota.innerHTML = '';
      for (const paragrafo of ref.notaCuratorial) {
        const p = document.createElement('p');
        p.className = 'referencia-ensaio__texto';
        p.textContent = paragrafo;
        elNota.appendChild(p);
      }
    }

    if (elAbnt) elAbnt.textContent = ref.abnt;

    if (elIframe && ref.linkDrivePreview) {
      elIframe.src = ref.linkDrivePreview;
      elIframe.title = `Leitor do documento: ${ref.titulo}`;
    }

    if (elFallbackLink && ref.linkDriveView) {
      elFallbackLink.href = ref.linkDriveView;
    }

    this.#configurarCopiarAbnt(ref.abnt);

    if (elRelacionadas) {
      elRelacionadas.innerHTML = '';
      const relacionadas = acervoGela.filter((item) => ref.relacionados.includes(item.id));
      for (const item of relacionadas) {
        elRelacionadas.appendChild(item.renderizar());
      }
    }
  }

  #configurarCopiarAbnt(abntTexto) {
    const btnCopiar = document.querySelector('#btn-copiar-abnt');
    const liveStatus = document.querySelector('#abnt-live');
    if (!btnCopiar) return;

    const restaurarRotulo = () => {
      btnCopiar.innerHTML = `<span>Copiar Referência ABNT</span> ${ICONE_COPIAR_SVG}`;
    };

    restaurarRotulo();

    btnCopiar.addEventListener('click', async () => {
      const texto = document.querySelector('#texto-abnt')?.textContent?.trim() || abntTexto;
      let copiado = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(texto);
          copiado = true;
        } catch {
          copiado = false;
        }
      }

      if (!copiado) {
        const areaTemp = document.createElement('textarea');
        areaTemp.value = texto;
        areaTemp.setAttribute('readonly', '');
        areaTemp.style.position = 'fixed';
        areaTemp.style.opacity = '0';
        document.body.appendChild(areaTemp);
        areaTemp.select();
        try {
          copiado = document.execCommand('copy');
        } catch {
          copiado = false;
        }
        document.body.removeChild(areaTemp);
      }

      if (copiado) {
        btnCopiar.textContent = 'Referência copiada ✓';
        if (liveStatus) {
          liveStatus.textContent = 'Referência bibliográfica no padrão ABNT copiada para a área de transferência.';
        }
        clearTimeout(this.#timeoutCopia);
        this.#timeoutCopia = window.setTimeout(() => {
          restaurarRotulo();
          if (liveStatus) liveStatus.textContent = '';
        }, 2000);
      } else if (liveStatus) {
        liveStatus.textContent = 'Não foi possível copiar automaticamente. Selecione o texto da seção Como citar (ABNT).';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppAcervoItem();
  app.iniciar();
});
