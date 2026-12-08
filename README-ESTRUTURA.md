# Arquitetura do Site Institucional — GELA (LICCA / UFC Quixadá)

Este guia descreve a estrutura base do projeto para que todos os integrantes da equipe possam desenvolver suas páginas em paralelo **sem conflitos de Git**, mantendo fidelidade ao protótipo do Figma, padrões de acessibilidade (WCAG 2.2 AA / IHC) e arquitetura JavaScript Orientada a Objetos (ES Modules).

---

## 1. Estrutura de Pastas

```text
/
├── index.html                  # Página inicial (Home)
├── acessibilidade.html         # Declaração e recursos de acessibilidade
├── contribuir.html             # Orientações de como contribuir com o GELA
├── 404.html                    # Página de erro 404
├── README-ESTRUTURA.md         # Este guia
├── css/
│   ├── global.css              # Reset, :root (tokens Figma), Alto Contraste, utilitários, barra a11y, navbar e rodapé
│   ├── home.css                # Estilos exclusivos de index.html
│   └── paginas-apoio.css       # Estilos exclusivos de acessibilidade.html, contribuir.html e 404.html
└── js/
    ├── main.js                 # Controlador da Home (classe AppHome)
    ├── pagina-interna.js       # Controlador reutilizável para páginas internas (classe AppPaginaInterna)
    ├── components/
    │   ├── AcessibilidadeManager.js  # Controle de fonte (A-/A+), Alto Contraste, VLibras e localStorage
    │   └── LayoutComponent.js        # Injeção dinâmica da barra de acessibilidade, <header> e <footer>
    ├── data/
    │   └── dadosGela.js        # Fonte única de dados (eventos, realizações, parcerias)
    └── models/
        ├── ConteudoCard.js     # Classe base abstrata com contrato polimórfico renderizar()
        ├── Evento.js           # Subclasse de ConteudoCard para eventos
        ├── Realizacao.js       # Subclasse de ConteudoCard para portfólio/realizações
        └── Parceiro.js         # Subclasse de ConteudoCard para apoios e parcerias
```

### Regra de Ouro para Evitar Conflitos de Git
- **Crie um arquivo CSS próprio** para a sua página (ex.: `css/sobre.css`, `css/eventos.css`, `css/acervo.css`) em vez de adicionar estilos específicos em `css/global.css`.
- **Use sempre os tokens de `:root`** definidos em `css/global.css` (`--surface-page`, `--surface-card`, `--text-primary`, `--action-primary`, `--space-24`, `--radius-card`, etc.). Assim, o modo **Alto Contraste** e o ajuste de **fonte (A− / A+)** funcionarão automaticamente na sua página.
- Se precisar adicionar novos registros de eventos, realizações ou parcerias, atualize `js/data/dadosGela.js` de forma coordenada com a equipe.

---

## 2. Como Criar uma Nova Página HTML

Para criar uma página interna (por exemplo `sobre.html`, `eventos.html`, `portfolio.html`, `acervo.html`, `pesquisadores.html`, `parcerias.html` ou `contato.html`), copie o modelo abaixo e ajuste apenas o título, o CSS específico da página e o atributo `data-pagina` no `<body>`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Eventos — GELA | Grupo de Estudos do LICCA</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/global.css">
  <!-- Crie e importe o CSS exclusivo da sua página abaixo -->
  <link rel="stylesheet" href="css/eventos.css">
</head>
<body data-pagina="eventos">
  <!-- Ponto de montagem opcional; se omitido, LayoutComponent injeta antes do <main> -->
  <div id="gela-topo"></div>

  <main id="conteudo-principal" tabindex="-1">
    <!-- Conteúdo semântico da sua página (<section>, <article>, etc.) -->
  </main>

  <div id="gela-rodape"></div>

  <!-- Inicializa automaticamente barra de acessibilidade, cabeçalho e rodapé -->
  <script type="module" src="js/pagina-interna.js"></script>
</body>
</html>
```

### Valores aceitos para `data-pagina` no `<body>`
Esse atributo define qual link do menu recebe `aria-current="page"` e o destaque visual ativo:

| Arquivo HTML | Valor de `data-pagina` |
| --- | --- |
| `index.html` | `inicio` |
| `sobre.html` | `sobre` |
| `portfolio.html` | `portfolio` |
| `eventos.html` | `eventos` |
| `acervo.html` | `acervo` |
| `pesquisadores.html` | `pesquisadores` |
| `parcerias.html` | `parcerias` |
| `contato.html` | `contato` |
| `acessibilidade.html` | `acessibilidade` |
| `contribuir.html` | `contribuir` |
| `404.html` | `404` |

---

## 3. Como Importar os Dados Compartilhados (JS ES6+)

Se a sua página precisar de lógica própria (por exemplo, filtros em `eventos.html`, `portfolio.html` ou `parcerias.html`), crie um script específico (ex.: `js/eventos.js`) usando `type="module"` e importe `AppPaginaInterna` e os dados de `dadosGela.js`:

```javascript
import { AppPaginaInterna } from './pagina-interna.js';
import { eventosGela } from './data/dadosGela.js';

const app = new AppPaginaInterna('eventos');
app.iniciar();

const container = document.getElementById('lista-eventos-pagina');
if (container) {
  eventosGela.forEach((evento) => {
    container.appendChild(evento.renderizar());
  });
}
```

> **Importante:** Como o projeto usa módulos ES6 (`type="module"`), abra o site por meio de um servidor local (ex.: extensão **Live Server** do VS Code ou `python -m http.server 8080`) para evitar bloqueio de CORS pelo navegador no protocolo `file://`.

---

## 4. Checklist Rápido de Acessibilidade (IHC / WCAG 2.2 AA)

- Utilize apenas um `<h1>` por página e mantenha hierarquia lógica de títulos (`<h1>` → `<h2>` → `<h3>`).
- Garanta que o conteúdo principal esteja dentro de `<main id="conteudo-principal" tabindex="-1">` para que o link **"Ir para o conteúdo ↘"** funcione corretamente.
- Preserve o foco visível (`:focus-visible`) e alvos clicáveis com altura mínima de `44px` (`--size-target-min`) ou `48px` (`--size-target`).
- Use `alt` descritivo em imagens informativas e `aria-hidden="true"` em ícones/grafismos puramente decorativos.
