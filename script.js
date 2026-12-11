
var itens = [
  {
    etiqueta: "Exibição",
    titulo: "Exibição do filme Macunaíma",
    descricao: "Sessão comentada sobre corpo, identidade, modernismo e cinema brasileiro.",
    link: "projeto-macunaima.html"
  },
  {
    etiqueta: "Leitura",
    titulo: "Leitura de Parabélum",
    descricao: "Leitura coletiva sobre tecnologia, conflito e imaginação política.",
    link: "#"
  },
  {
    etiqueta: "Oficina",
    titulo: "Caderno de experimentações",
    descricao: "Prática para relacionar referências do grupo a registros do território.",
    link: "#"
  }
];

// 0 = primeiro, 1 = segundo, 2 = terceiro
var ordens = [
  [0, 1, 2], // Mais antigos
  [2, 1, 0], // Mais recentes
  [2, 1, 0], // Em destaque
  [0, 1, 2]  // Atualizado
];

// HTML do objeto
function montarItem(item) {
  return '<article class="item-linha">' +
    '<div class="imagem-item"></div> <div class="conteudo-item">' +
    '<div class="marcador"><div class="ponto"></div><span class="data">Data</span></div>' +
    '<div class="registro">' +
    '<span class="etiqueta">' + item.etiqueta + '</span>' +
    '<h3 class="titulo-item">' + item.titulo + '</h3>' +
    '<p class="descricao-item">' + item.descricao + '</p>' +
    '</div></div>' +
    '<a class="botao-azul" href="' + item.link + '"><b>Ver detalhes</b> <b class="seta">→</b></a>' +
    '</article>';
}

// listana ordem escolhida
function reordenarItens(indiceOrdem) {
  var ordem = ordens[indiceOrdem];
  var html = "";
  for (var i = 0; i < ordem.length; i++) {
    html = html + montarItem(itens[ordem[i]]);
  }
  document.getElementById("linha-do-tempo").innerHTML = html;
 
}

function abrirFecharMenu() {
  var menu = document.getElementById("menu-ordenacao");
  if (menu.style.display == "none") {
    menu.style.display = "flex";
  } else {
    menu.style.display = "none";
  }
}

function escolherOrdem(indiceOrdem, nome) {
  document.getElementById("texto-chip").innerHTML = nome;
  document.getElementById("chip-filtro").style.display = "flex";
  document.getElementById("menu-ordenacao").style.display = "none";
  reordenarItens(indiceOrdem);
}

function limparFiltro() {
  document.getElementById("chip-filtro").style.display = "none";
  reordenarItens(0);
}

// Ao abrir a página inicial, mostra os itens na ordem "Mais antigos"
if (document.getElementById("linha-do-tempo")) {
  reordenarItens(0);
}
