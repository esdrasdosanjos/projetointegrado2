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
