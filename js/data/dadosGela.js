import { Evento } from '../models/Evento.js';
import { Realizacao } from '../models/Realizacao.js';
import { Parceiro } from '../models/Parceiro.js';

/**
 * Fonte Única de Dados do GELA (extraída diretamente dos frames do Figma).
 * Compartilhada entre a Home (index.html) e as páginas internas dos integrantes
 * (eventos.html, portfolio.html, parcerias.html) para evitar duplicação.
 */

export const eventosGela = [
  new Evento({
    id: 'evento-corpo-imagem-tecnologia',
    titulo: 'Corpo, imagem e tecnologia',
    categoria: 'Encontro',
    descricao: 'Leitura coletiva seguida de conversa aberta sobre corpo, imagem e mediações tecnológicas.',
    data: 'Data a confirmar',
    local: 'LICCA · ICA/UFC Quixadá',
    link: 'eventos.html#evento-corpo-imagem-tecnologia',
    imagem: null
  }),
  new Evento({
    id: 'evento-oficina-letramento',
    titulo: 'Oficina de Letramento',
    categoria: 'Oficina',
    descricao: 'Atividade prática de leitura crítica, produção textual e experimentação colaborativa em grupo.',
    data: 'Data a confirmar',
    local: 'Sala de Estudos · UFC Quixadá',
    link: 'eventos.html#evento-oficina-letramento',
    imagem: null
  }),
  new Evento({
    id: 'evento-como-acessar-coisas',
    titulo: 'Como acessar as coisas',
    categoria: 'Webinar',
    descricao: 'Encontro online sobre acessibilidade digital, acervos abertos e compartilhamento de referências.',
    data: 'Data a confirmar',
    local: 'Transmissão online',
    link: 'eventos.html#evento-como-acessar-coisas',
    imagem: null
  })
];

export const realizacoesGela = [
  new Realizacao({
    id: 'realizacao-macunaima',
    titulo: 'Exibição do Filme Macunaíma',
    categoria: 'Filme',
    descricao: 'Sessão comentada sobre corpo, identidade, modernismo e cinema brasileiro.',
    ano: '2025',
    autoria: 'GELA · LICCA',
    link: 'portfolio.html#realizacao-macunaima',
    imagem: null
  }),
  new Realizacao({
    id: 'realizacao-parabelum',
    titulo: 'Leitura de Parabélum',
    categoria: 'Leitura',
    descricao: 'Sessão comentada sobre corpo, identidade, modernismo e cinema brasileiro.',
    ano: '2025',
    autoria: 'GELA · LICCA',
    link: 'portfolio.html#realizacao-parabelum',
    imagem: null
  })
];

export const parceirosGela = [
  new Parceiro({
    id: 'parceiro-prefeitura-quixada',
    titulo: 'Prefeitura de Quixadá',
    sigla: 'PMQ',
    categoria: 'Apoio',
    descricao: 'Apoio da Prefeitura municipal de Quixadá para recursos de pesquisa.',
    link: 'https://www.quixada.ce.gov.br/',
    imagem: null
  }),
  new Parceiro({
    id: 'parceiro-ufc-quixada',
    titulo: 'UFC Quixadá',
    sigla: 'UFC',
    categoria: 'Parceria',
    descricao: 'Disponibilidade de Espaço para os encontros acadêmicos.',
    link: 'https://www.quixada.ufc.br/',
    imagem: null
  }),
  new Parceiro({
    id: 'parceiro-licca-ufc',
    titulo: 'Licca - UFC',
    sigla: 'LICCA',
    categoria: 'Apoio',
    descricao: 'Financiamento para pesquisas de alta complexidade tecnológica.',
    link: 'parcerias.html#parceiro-licca-ufc',
    externo: false,
    imagem: null
  })
];

export const recursosAcessibilidade = [
  'Ir para o conteúdo',
  'Foco visível e ordem lógica de teclado',
  'Contraste mínimo de 4,5:1',
  'Alvos com pelo menos 44px',
  'Alt text em imagens informativas',
  'Texto, contraste, movimento e VLibras'
];

export const formasContribuicao = [
  {
    id: 'sugestao',
    rotulo: 'SUGESTÃO',
    descricao: 'Sugerir pautas, encontros ou melhorias para o site.',
    href: 'contato.html?tipo=sugestao'
  },
  {
    id: 'elogio',
    rotulo: 'ELOGIO',
    descricao: 'Compartilhar retorno positivo sobre atividades do grupo.',
    href: 'contato.html?tipo=elogio'
  },
  {
    id: 'referencia',
    rotulo: 'REFERÊNCIA',
    descricao: 'Indicar livro, artigo, filme ou podcast para o acervo.',
    href: 'contato.html?tipo=referencia'
  },
  {
    id: 'parceria',
    rotulo: 'PARCERIA',
    descricao: 'Propor colaboração institucional, oficina ou pesquisa.',
    href: 'contato.html?tipo=parceria'
  }
];
