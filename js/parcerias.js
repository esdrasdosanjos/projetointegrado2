import { LayoutComponent } from './components/LayoutComponent.js';
import { AcessibilidadeManager } from './components/AcessibilidadeManager.js';
import { parceriasInstitucionaisGela } from './data/dadosGela.js';

/**
 * Controlador da página de Apoios e Parcerias (parcerias.html).
 * Renderiza a lista editorial das instituições vinculadas ao GELA.
 */
class AppParcerias {
  #layout;
  #a11yManager;

  constructor() {
    this.#layout = new LayoutComponent('parcerias');
    this.#a11yManager = new AcessibilidadeManager();
  }

  iniciar() {
    const { topoContainer } = this.#layout.renderizar();
    this.#a11yManager.vincularControles(topoContainer);

    const container = document.querySelector('#lista-institucional');
    if (!container) return;

    const fragmento = document.createDocumentFragment();
    for (const inst of parceriasInstitucionaisGela) {
      const article = document.createElement('article');
      article.className = 'parceria-item';
      article.id = inst.id;

      const info = document.createElement('div');
      info.className = 'parceria-item__info';

      const media = document.createElement('div');
      media.className = 'parceria-item__media';
      const img = document.createElement('img');
      img.className = 'parceria-item__img';
      img.src = inst.imagem;
      img.alt = inst.alt;
      img.loading = 'lazy';
      media.appendChild(img);

      const texto = document.createElement('div');
      texto.className = 'parceria-item__texto';
      const h3 = document.createElement('h3');
      h3.className = 'parceria-item__titulo';
      h3.textContent = inst.titulo;
      const p = document.createElement('p');
      p.className = 'parceria-item__desc';
      p.textContent = inst.descricao;
      texto.append(h3, p);

      info.append(media, texto);

      const cta = document.createElement('a');
      cta.className = 'btn btn--primary parceria-item__cta';
      cta.href = inst.link;
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
      cta.textContent = `${inst.rotuloLink} `;

      const seta = document.createElement('span');
      seta.setAttribute('aria-hidden', 'true');
      seta.textContent = '↗';

      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = ` — ${inst.titulo} (abre em nova aba)`;

      cta.append(seta, sr);
      article.append(info, cta);
      fragmento.appendChild(article);
    }

    container.replaceChildren(fragmento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new AppParcerias();
  app.iniciar();
});
