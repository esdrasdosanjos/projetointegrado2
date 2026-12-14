import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { projetosDetalhesGela, acervoGela } from './data/dadosGela.js';

/**
 * Controlador da página de detalhe de realização do Portfólio (portfolio-item.html).
 * Carrega a atividade a partir do parâmetro ?id=... e exibe galeria e referências relacionadas.
 */
class AppPortfolioItem {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('portfolio');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'macunaima';
    const projeto = projetosDetalhesGela[id] || projetosDetalhesGela.macunaima;

    document.title = `${projeto.titulo} — Portfólio GELA`;

    const elTitulo = document.querySelector('#projeto-titulo');
    const elEyebrow = document.querySelector('#projeto-eyebrow');
    const elSubtitulo = document.querySelector('#projeto-subtitulo');
    const elDescricao = document.querySelector('#projeto-descricao');
    const elTags = document.querySelector('#projeto-tags');
    const elGaleria = document.querySelector('#projeto-galeria');
    const elReferencias = document.querySelector('#projeto-referencias');

    if (elTitulo) elTitulo.textContent = projeto.titulo;
    if (elEyebrow) elEyebrow.textContent = projeto.eyebrowSecao;
    if (elSubtitulo) elSubtitulo.textContent = projeto.subtituloSecao;
    if (elDescricao) elDescricao.textContent = projeto.descricaoCompleta;

    if (elTags) {
      elTags.innerHTML = '';
      for (const tag of projeto.tags) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = tag;
        elTags.appendChild(badge);
      }
    }

    if (elGaleria) {
      elGaleria.innerHTML = '';
      for (const foto of projeto.galeria) {
        const figure = document.createElement('figure');
        figure.className = 'galeria-card';

        const img = document.createElement('img');
        img.className = 'galeria-card__img';
        img.src = foto.src;
        img.alt = foto.alt;
        img.loading = 'lazy';

        const caption = document.createElement('figcaption');
        caption.className = 'galeria-card__caption';
        caption.textContent = foto.alt;

        figure.append(img, caption);
        elGaleria.appendChild(figure);
      }
    }

    if (elReferencias) {
      elReferencias.innerHTML = '';
      const relacionadas = acervoGela.filter((ref) =>
        projeto.referenciasRelacionadas.includes(ref.id)
      );
      for (const ref of relacionadas) {
        elReferencias.appendChild(ref.renderizar());
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppPortfolioItem();
  app.iniciar();
});
