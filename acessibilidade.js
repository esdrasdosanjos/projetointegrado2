/* ==========================================================================
   GELA — Interações globais de todas as páginas (arquivo único)
   - Alto contraste
   - Aumentar / diminuir fonte (usa a variável --font-scale do global.css)
   - VLibras (o widget é criado por este arquivo: não precisa copiar HTML)
   - Menu mobile

   Em CADA página, use apenas:
   <script src="acessibilidade.js"></script>
   (e apague os <script> de contraste.js e do vlibras-plugin.js)
   ========================================================================== */

(function () {
    "use strict";

    /* ---------------------------------------------------------------
       Utilitário: encontra um botão pelo id; se a página não tiver o id,
       procura pelo texto do botão dentro da barra de acessibilidade.
       --------------------------------------------------------------- */
    function acharBotao(id, textoInicial) {
        const porId = document.getElementById(id);
        if (porId) return porId;

        const botoes = document.querySelectorAll(".a11y-bar__btn");
        return Array.from(botoes).find((b) =>
            b.textContent.trim().toLowerCase().startsWith(textoInicial.toLowerCase())
        ) || null;
    }


    /* ---------------------------------------------------------------
       1. ALTO CONTRASTE
       --------------------------------------------------------------- */
    function iniciarContraste() {

        const CHAVE = "gela-alto-contraste";
        const botao = acharBotao("botao-contraste", "Alto contraste")
            || acharBotao("botao-contraste", "Desativar contraste");

        if (!botao) return;

        aplicar(localStorage.getItem(CHAVE) === "ativo");

        botao.addEventListener("click", () => {
            const novoEstado = !document.body.classList.contains("alto-contraste");
            aplicar(novoEstado);
            localStorage.setItem(CHAVE, novoEstado ? "ativo" : "inativo");
        });

        function aplicar(ativo) {
            document.body.classList.toggle("alto-contraste", ativo);
            botao.setAttribute("aria-pressed", String(ativo));
            botao.textContent = ativo ? "Desativar contraste" : "Alto contraste";
        }
    }


    /* ---------------------------------------------------------------
       2. TAMANHO DA FONTE
       --------------------------------------------------------------- */
    function iniciarFonte() {

        const CHAVE = "gela-font-scale";
        const ESCALA_MIN = 0.875;   // 14px
        const ESCALA_MAX = 1.5;     // 24px
        const PASSO = 0.125;        // 2px por clique

        const botaoDiminuir = acharBotao("botao-diminuir-fonte", "A-");
        const botaoAumentar = acharBotao("botao-aumentar-fonte", "A+");

        let escala = parseFloat(localStorage.getItem(CHAVE));
        if (isNaN(escala) || escala < ESCALA_MIN || escala > ESCALA_MAX) escala = 1;

        aplicar(escala);

        if (botaoDiminuir) botaoDiminuir.addEventListener("click", () => aplicar(escala - PASSO));
        if (botaoAumentar) botaoAumentar.addEventListener("click", () => aplicar(escala + PASSO));

        function aplicar(nova) {
            escala = Math.round(Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, nova)) * 1000) / 1000;

            document.documentElement.style.setProperty("--font-scale", escala);
            localStorage.setItem(CHAVE, String(escala));

            if (botaoDiminuir) botaoDiminuir.disabled = escala <= ESCALA_MIN;
            if (botaoAumentar) botaoAumentar.disabled = escala >= ESCALA_MAX;
        }
    }


    /* ---------------------------------------------------------------
       3. VLIBRAS
       Cria o HTML do widget e carrega o script oficial sozinho,
       então funciona em qualquer página que inclua este arquivo.
       --------------------------------------------------------------- */
    function iniciarVLibras() {

        // 3.1 Cria a estrutura do widget, se a página ainda não tiver
        if (!document.querySelector("[vw]")) {
            const widget = document.createElement("div");
            widget.setAttribute("vw", "");
            widget.className = "enabled";
            widget.innerHTML =
                '<div vw-access-button class="active"></div>' +
                '<div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';
            document.body.appendChild(widget);
        }

        // 3.2 Carrega o script oficial uma única vez
        const iniciarWidget = () => {
            try {
                if (!window.__gelaVLibras) {
                    new window.VLibras.Widget("https://vlibras.gov.br/app");
                    window.__gelaVLibras = true;
                }
            } catch (erro) {
                console.warn("Não foi possível iniciar o VLibras:", erro);
            }
        };

        if (window.VLibras) {
            iniciarWidget();
        } else if (!document.querySelector('script[src*="vlibras-plugin"]')) {
            const script = document.createElement("script");
            script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
            script.onload = iniciarWidget;
            script.onerror = () => console.warn("VLibras não carregou (verifique a conexão).");
            document.body.appendChild(script);
        }

        // 3.3 Botão "VLibras" da barra abre o tradutor
        const botao = document.getElementById("botao-vlibras")
            || document.querySelector(".a11y-bar__btn--vlibras")
            || acharBotao("botao-vlibras", "VLibras");

        if (botao) {
            botao.addEventListener("click", () => {
                const botaoPlugin = document.querySelector("[vw-access-button]");
                if (botaoPlugin) {
                    botaoPlugin.click();
                } else {
                    console.warn("O VLibras ainda está carregando. Tente novamente em instantes.");
                }
            });
        }
    }


    /* ---------------------------------------------------------------
       4. MENU MOBILE
       --------------------------------------------------------------- */
    function iniciarMenu() {

        const botao = document.querySelector(".site-header__menu-btn");
        const menu = document.querySelector(".site-nav");

        if (!botao || !menu) return;

        botao.setAttribute("aria-expanded", "false");

        botao.addEventListener("click", () => {
            const aberto = menu.classList.toggle("is-open");
            botao.setAttribute("aria-expanded", String(aberto));
        });

        document.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape" && menu.classList.contains("is-open")) {
                menu.classList.remove("is-open");
                botao.setAttribute("aria-expanded", "false");
                botao.focus();
            }
        });
    }


    /* ---------------------------------------------------------------
       INICIALIZAÇÃO
       Cada módulo roda isolado: se um falhar, os outros continuam.
       --------------------------------------------------------------- */
    document.addEventListener("DOMContentLoaded", () => {
        [iniciarContraste, iniciarFonte, iniciarVLibras, iniciarMenu].forEach((modulo) => {
            try {
                modulo();
            } catch (erro) {
                console.error("Erro em " + modulo.name + ":", erro);
            }
        });
    });

})();



/* ==========================================================================
   GELA — Acervo: busca e filtros interativos
   - Palavra-chave (título, autor, ano, área, tipo e tags), sem diferenciar
     maiúsculas/minúsculas nem acentos
   - Filtros por Área, Ano de publicação e Autor (combinam entre si)
   - Opções dos selects geradas automaticamente a partir dos cards
   - Tags de filtros ativos (clique no × remove), "Limpar filtros",
     contador "Exibindo X de Y" e mensagem de "Nenhum resultado"

   Para adicionar uma referência nova, basta copiar um <article class="referencia-card">
   e preencher os atributos data-*. Os filtros se atualizam sozinhos.
   ========================================================================== */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {

        const formulario = document.getElementById("form-filtros");
        const campoBusca = document.getElementById("palavra-chave");
        const selectArea = document.getElementById("area");
        const selectAno = document.getElementById("ano");
        const selectAutor = document.getElementById("autor");

        const listaResultados = document.getElementById("resultados");
        const quantidade = document.getElementById("quantidade");
        const total = document.getElementById("total");
        const listaTags = document.getElementById("filtros-ativos");
        const botaoLimpar = document.getElementById("limpar-filtros");
        const botaoFiltros = document.querySelector(".botao-filtros");
        const estadoSemResultado = document.getElementById("estado-sem-resultado");
        const estadoVazio = document.getElementById("estado-vazio");
        const botaoLimparEstado = document.getElementById("limpar-filtros-estado");

        if (!formulario || !listaResultados) return;

        const cards = Array.from(listaResultados.querySelectorAll(".referencia-card"));


        /* -----------------------------------------------------------
           Utilitários
           ----------------------------------------------------------- */

        // Tira acentos e deixa minúsculo: "Macunaíma" -> "macunaima"
        function normalizar(texto) {
            return (texto || "")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .trim();
        }

        // Texto onde a palavra-chave será procurada (calculado uma vez por card)
        function montarTextoBusca(card) {
            const d = card.dataset;
            const subtitulo = card.querySelector("p");

            return normalizar([
                d.titulo,
                d.autor,
                d.ano,
                d.area,
                d.tipo,
                d.tags,
                subtitulo ? subtitulo.textContent : ""
            ].join(" "));
        }

        cards.forEach((card) => {
            card.dataset.busca = montarTextoBusca(card);
        });


        /* -----------------------------------------------------------
           Opções dos selects geradas a partir dos cards
           ----------------------------------------------------------- */
        function preencherSelect(select, atributo, ordenar) {

            if (!select) return;

            const valores = Array.from(new Set(
                cards.map((card) => card.dataset[atributo]).filter(Boolean)
            )).sort(ordenar);

            // Mantém a primeira opção ("Todas as áreas", etc.) e recria o resto
            while (select.options.length > 1) {
                select.remove(1);
            }

            valores.forEach((valor) => {
                select.add(new Option(valor, valor));
            });
        }

        const ordemAlfabetica = (a, b) => a.localeCompare(b, "pt-BR");
        const ordemAnoDecrescente = (a, b) => Number(b) - Number(a);

        preencherSelect(selectArea, "area", ordemAlfabetica);
        preencherSelect(selectAno, "ano", ordemAnoDecrescente);
        preencherSelect(selectAutor, "autor", ordemAlfabetica);

        if (total) total.textContent = cards.length;


        /* -----------------------------------------------------------
           Filtragem
           ----------------------------------------------------------- */
        function lerFiltros() {
            return {
                busca: normalizar(campoBusca ? campoBusca.value : ""),
                area: selectArea ? selectArea.value : "",
                ano: selectAno ? selectAno.value : "",
                autor: selectAutor ? selectAutor.value : ""
            };
        }

        function cardCorresponde(card, filtros) {

            if (filtros.area && card.dataset.area !== filtros.area) return false;
            if (filtros.ano && card.dataset.ano !== filtros.ano) return false;
            if (filtros.autor && card.dataset.autor !== filtros.autor) return false;

            // Todas as palavras digitadas precisam aparecer no card
            if (filtros.busca) {
                const termos = filtros.busca.split(/\s+/);
                return termos.every((termo) => card.dataset.busca.includes(termo));
            }

            return true;
        }

        function filtrar() {

            const filtros = lerFiltros();
            let visiveis = 0;

            cards.forEach((card) => {
                const mostrar = cardCorresponde(card, filtros);
                card.hidden = !mostrar;
                if (mostrar) visiveis++;
            });

            if (quantidade) quantidade.textContent = visiveis;

            atualizarTags(filtros);
            atualizarEstados(visiveis);
        }


        /* -----------------------------------------------------------
           Tags dos filtros ativos
           ----------------------------------------------------------- */
        function atualizarTags(filtros) {

            if (!listaTags) return;

            const ativos = [];

            if (campoBusca && campoBusca.value.trim()) {
                ativos.push({ rotulo: "Busca: " + campoBusca.value.trim(), limpar: () => { campoBusca.value = ""; } });
            }
            if (filtros.area) {
                ativos.push({ rotulo: "Área: " + filtros.area, limpar: () => { selectArea.value = ""; } });
            }
            if (filtros.ano) {
                ativos.push({ rotulo: "Ano: " + filtros.ano, limpar: () => { selectAno.value = ""; } });
            }
            if (filtros.autor) {
                ativos.push({ rotulo: "Autor: " + filtros.autor, limpar: () => { selectAutor.value = ""; } });
            }

            listaTags.innerHTML = "";

            ativos.forEach((filtro) => {

                const tag = document.createElement("button");
                tag.type = "button";
                tag.className = "tag-selecionada";
                tag.setAttribute("aria-label", "Remover filtro " + filtro.rotulo);

                const texto = document.createTextNode(filtro.rotulo + " ");
                const x = document.createElement("span");
                x.setAttribute("aria-hidden", "true");
                x.textContent = "×";

                tag.append(texto, x);

                tag.addEventListener("click", () => {
                    filtro.limpar();
                    filtrar();
                });

                listaTags.appendChild(tag);
            });

            if (botaoLimpar) botaoLimpar.hidden = ativos.length === 0;
        }


        /* -----------------------------------------------------------
           Estados: acervo vazio / nenhum resultado
           ----------------------------------------------------------- */
        function atualizarEstados(visiveis) {

            const acervoVazio = cards.length === 0;

            if (estadoVazio) estadoVazio.hidden = !acervoVazio;
            if (estadoSemResultado) estadoSemResultado.hidden = acervoVazio || visiveis > 0;
        }


        /* -----------------------------------------------------------
           Limpar tudo
           ----------------------------------------------------------- */
        function limparFiltros() {
            formulario.reset();
            filtrar();
            if (campoBusca) campoBusca.focus();
        }

        if (botaoLimpar) botaoLimpar.addEventListener("click", limparFiltros);
        if (botaoLimparEstado) botaoLimparEstado.addEventListener("click", limparFiltros);


        /* -----------------------------------------------------------
           Eventos
           ----------------------------------------------------------- */

        // Filtra enquanto digita (e também ao limpar o "x" do campo de busca)
        if (campoBusca) {
            campoBusca.addEventListener("input", filtrar);
            campoBusca.addEventListener("search", filtrar);
        }

        [selectArea, selectAno, selectAutor].forEach((select) => {
            if (select) select.addEventListener("change", filtrar);
        });

        // Enter no campo de busca não recarrega a página
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
            filtrar();
        });

        // Botão "Filtros": mostra / esconde o formulário (útil no celular)
        if (botaoFiltros) {
            botaoFiltros.setAttribute("aria-expanded", "true");
            botaoFiltros.setAttribute("aria-controls", "form-filtros");

            botaoFiltros.addEventListener("click", () => {
                const escondido = formulario.hidden = !formulario.hidden;
                botaoFiltros.setAttribute("aria-expanded", String(!escondido));
            });
        }

        // Estado inicial
        filtrar();

    });

})();
