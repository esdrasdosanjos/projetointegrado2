import { Evento } from '../models/Evento.js';
import { Realizacao } from '../models/Realizacao.js';
import { Parceiro } from '../models/Parceiro.js';
import { Referencia } from '../models/Referencia.js';
import { Pesquisador } from '../models/Pesquisador.js';

/**
 * Fonte Única de Dados do GELA (extraída diretamente dos frames do Figma).
 * Compartilhada entre a Home (index.html) e as páginas internas
 * (sobre.html, portfolio.html, portfolio-item.html, eventos.html, acervo.html,
 * acervo-item.html, pesquisadores.html, parcerias.html, contribuir.html, acessibilidade.html)
 * para evitar duplicação e manter consistência.
 */

export const eventosGela = [
  new Evento({
    id: 'evento-corpo-imagem-tecnologia',
    titulo: 'Corpo, imagem e tecnologia',
    categoria: 'Encontro',
    descricao:
      'Leitura coletiva seguida de conversa aberta sobre corpo, imagem e mediações tecnológicas no Sertão Central.',
    data: 'Data a confirmar',
    local: 'LICCA · ICA/UFC Quixadá',
    link: 'eventos.html#evento-corpo-imagem-tecnologia',
    imagem: 'assets/images/evento-corpo-imagem.png'
  }),
  new Evento({
    id: 'evento-oficina-letramento',
    titulo: 'Oficina de Letramento',
    categoria: 'Oficina',
    descricao:
      'Atividade prática de leitura crítica, produção textual e experimentação colaborativa em grupo.',
    data: 'Data a confirmar',
    local: 'Sala de Estudos · UFC Quixadá',
    link: 'eventos.html#evento-oficina-letramento',
    imagem: 'assets/images/evento-oficina-letramento.png'
  }),
  new Evento({
    id: 'evento-como-acessar-coisas',
    titulo: 'Como acessar as coisas',
    categoria: 'Webinar',
    descricao:
      'Encontro online sobre acessibilidade digital, acervos abertos e compartilhamento de referências.',
    data: 'Data a confirmar',
    local: 'Transmissão online',
    link: 'eventos.html#evento-como-acessar-coisas',
    imagem: 'assets/images/evento-como-acessar.png'
  })
];

export const realizacoesGela = [
  new Realizacao({
    id: 'macunaima',
    titulo: 'Exibição do filme Macunaíma',
    categoria: 'Exibição',
    descricao: 'Sessão comentada sobre corpo, identidade, modernismo e cinema brasileiro.',
    ano: '2025',
    dataTexto: '1º semestre de 2025',
    local: 'LICCA · ICA/UFC Quixadá',
    autoria: 'GELA · LICCA',
    destaque: true,
    link: 'portfolio-item.html?id=macunaima',
    imagem: 'assets/images/macunaima-capa.png'
  }),
  new Realizacao({
    id: 'parabelum',
    titulo: 'Leitura de Parabélum',
    categoria: 'Leitura',
    descricao: 'Leitura coletiva sobre tecnologia, conflito e imaginação política.',
    ano: '2025',
    dataTexto: '1º semestre de 2025',
    local: 'Sala de Estudos · UFC Quixadá',
    autoria: 'GELA · LICCA',
    destaque: true,
    link: 'portfolio-item.html?id=parabelum',
    imagem: 'assets/images/parabelum-capa.png'
  }),
  new Realizacao({
    id: 'caderno-experimentacoes',
    titulo: 'Caderno de experimentações',
    categoria: 'Oficina',
    descricao: 'Prática para relacionar referências do grupo a registros do território.',
    ano: '2024',
    dataTexto: '2º semestre de 2024',
    local: 'Sertão Central · Quixadá',
    autoria: 'GELA · LICCA',
    destaque: false,
    link: 'portfolio-item.html?id=caderno-experimentacoes',
    imagem: 'assets/images/caderno-experimentacoes.png'
  })
];

export const projetosDetalhesGela = {
  macunaima: {
    id: 'macunaima',
    eyebrowTopo: 'Portfólio',
    titulo: 'Exibição do filme Macunaíma',
    subtituloSecao: 'Cinema brasileiro, corpo e identidade',
    eyebrowSecao: 'Sobre a atividade',
    descricaoCompleta:
      'Sessão comentada de Macunaíma para discutir modernismo, performance, corpo e tecnologias da imagem no cinema brasileiro. A atividade reuniu estudantes e pesquisadores em torno da leitura crítica da obra e do debate aberto no LICCA.',
    tags: ['Exibição', 'LICCA · ICA/UFC Quixadá', '2025'],
    galeria: [
      {
        src: 'assets/images/macunaima-registro-1.png',
        alt: 'Participantes do GELA reunidos em roda de conversa após a exibição comentada de Macunaíma.'
      },
      {
        src: 'assets/images/macunaima-registro-2.png',
        alt: 'Momento de debate coletivo sobre cinema brasileiro, corpo e modernismo na sessão do GELA.'
      },
      {
        src: 'assets/images/macunaima-registro-3.png',
        alt: 'Enquadramento fotográfico de registro audiovisual durante a atividade de exibição de Macunaíma.'
      }
    ],
    referenciasRelacionadas: ['benjamin-reprodutibilidade', 'macunaima-filme']
  },
  parabelum: {
    id: 'parabelum',
    eyebrowTopo: 'Portfólio',
    titulo: 'Leitura de Parabélum',
    subtituloSecao: 'Tecnologia, conflito e imaginação política',
    eyebrowSecao: 'Sobre a atividade',
    descricaoCompleta:
      'Ciclo de leitura coletiva dedicado à relação entre dispositivos técnicos, narrativa e conflitos contemporâneos, articulando referências bibliográficas do acervo do GELA com debates em grupo.',
    tags: ['Leitura', 'Sala de Estudos · UFC Quixadá', '2025'],
    galeria: [
      {
        src: 'assets/images/parabelum-capa.png',
        alt: 'Registro ilustrativo da sessão de leitura coletiva de Parabélum no GELA.'
      },
      {
        src: 'assets/images/macunaima-registro-1.png',
        alt: 'Estudantes e docentes durante leitura guiada e partilha de anotações no encontro.'
      },
      {
        src: 'assets/images/macunaima-registro-2.png',
        alt: 'Espaço de discussão do grupo sobre tecnologia, território e imaginação política.'
      }
    ],
    referenciasRelacionadas: ['manifesto-ciborgue', 'benjamin-reprodutibilidade']
  },
  'caderno-experimentacoes': {
    id: 'caderno-experimentacoes',
    eyebrowTopo: 'Portfólio',
    titulo: 'Caderno de experimentações',
    subtituloSecao: 'Arte, ciência e registros do território',
    eyebrowSecao: 'Sobre a atividade',
    descricaoCompleta:
      'Oficina prática de experimentação estética e documental que articula as leituras do grupo com observações do Sertão Central, resultando em cadernos visuais e anotações de campo compartilhadas.',
    tags: ['Oficina', 'Sertão Central · Quixadá', '2024'],
    galeria: [
      {
        src: 'assets/images/caderno-experimentacoes.png',
        alt: 'Página e composição visual do Caderno de experimentações desenvolvido pelo GELA.'
      },
      {
        src: 'assets/images/macunaima-registro-1.png',
        alt: 'Produção colaborativa de registros e troca de impressões durante a oficina.'
      },
      {
        src: 'assets/images/macunaima-registro-2.png',
        alt: 'Apresentação coletiva dos processos experimentais desenvolvidos pelos participantes.'
      }
    ],
    referenciasRelacionadas: ['arte-territorio-interior', 'benjamin-reprodutibilidade']
  }
};

export const parceirosGela = [
  new Parceiro({
    id: 'parceiro-prefeitura-quixada',
    titulo: 'Prefeitura de Quixadá',
    sigla: 'PMQ',
    categoria: 'Apoio',
    descricao: 'Apoio da Prefeitura municipal de Quixadá para recursos de pesquisa.',
    link: 'https://www.quixada.ce.gov.br/',
    imagem: 'assets/images/parceiro-prefeitura-quixada.png'
  }),
  new Parceiro({
    id: 'parceiro-ufc-quixada',
    titulo: 'UFC Quixadá',
    sigla: 'UFC',
    categoria: 'Parceria',
    descricao: 'Disponibilidade de espaço para os encontros acadêmicos.',
    link: 'https://www.quixada.ufc.br/',
    imagem: 'assets/images/parceiro-ufc-quixada.png'
  }),
  new Parceiro({
    id: 'parceiro-licca-ufc',
    titulo: 'Licca - UFC',
    sigla: 'LICCA',
    categoria: 'Apoio',
    descricao: 'Financiamento para pesquisas de alta complexidade tecnológica.',
    link: 'parcerias.html#licca',
    externo: false,
    imagem: 'assets/images/parceiro-licca-ufc.png'
  })
];

export const parceriasInstitucionaisGela = [
  {
    id: 'licca',
    titulo: 'Laboratório de Investigação em Corpo, Comunicação e Arte',
    descricao: 'Laboratório ao qual o GELA está vinculado.',
    imagem: 'assets/images/parceiro-licca-ufc.png',
    alt: 'Campus e espaço acadêmico vinculado ao LICCA',
    link: 'https://www.quixada.ufc.br/',
    rotuloLink: 'Visitar site'
  },
  {
    id: 'ica',
    titulo: 'Instituto de Cultura e Arte',
    descricao: 'Integra o vínculo institucional do LICCA e do GELA.',
    imagem: 'assets/images/parceiro-licca-ufc.png',
    alt: 'Fachada institucional vinculada ao Instituto de Cultura e Arte da UFC',
    link: 'https://ica.ufc.br/',
    rotuloLink: 'Visitar site'
  },
  {
    id: 'ufc',
    titulo: 'Universidade Federal do Ceará',
    descricao: 'Vínculo universitário do projeto de extensão, no contexto da UFC Quixadá.',
    imagem: 'assets/images/parceiro-ufc-quixada.png',
    alt: 'Campus da Universidade Federal do Ceará em Quixadá',
    link: 'https://www.quixada.ufc.br/',
    rotuloLink: 'Visitar site'
  }
];

export const acervoGela = [
  new Referencia({
    id: 'benjamin-reprodutibilidade',
    titulo: 'A obra de arte na era de sua reprodutibilidade técnica',
    categoria: 'Artigo',
    descricao:
      'O que a reprodução técnica faz com a obra de arte, com a aura e com a política da imagem.',
    autor: 'Walter Benjamin',
    ano: '1936',
    area: 'Imagem',
    temas: 'Imagem · técnica · filosofia da arte',
    paginas: '18 páginas',
    subtitulo:
      'O que a reprodução técnica faz com a obra de arte, com a aura e com a política da imagem.',
    fichaTecnica:
      'Edição brasileira em Magia e técnica, arte e política (Brasiliense, 1985), com tradução de Sergio Paulo Rouanet. Liberado para leitura, download e citação.',
    tags: ['reprodutibilidade', 'aura', 'fotografia', 'cinema'],
    resumo:
      'Benjamin parte de uma constatação simples: a fotografia, o cinema e a imprensa permitem reproduzir uma obra de arte em qualquer lugar, quantas vezes for preciso. Com isso, a obra perde o seu aqui e agora — a aura que a prendia a um lugar, a um ritual, a uma autoridade. O ensaio acompanha o que sobra quando essa autoridade se desfaz e termina com um alerta político: uma sociedade que só reproduz imagens corre o risco de estetizar a própria política. O texto foi escrito entre 1935 e 1936, entre o fascismo alemão e o cinema soviético, e por isso fala ao mesmo tempo de arte e de propaganda. É por isso também que ele continua sendo o ponto de partida mais usado quando se discute imagem técnica, autoria e memória.',
    notaCuratorial: [
      'Voltamos a este ensaio a cada nova turma porque ele muda de sentido conforme o suporte em que é lido. Há dez anos parecia um texto otimista sobre a democratização da imagem: qualquer pessoa poderia fotografar, imprimir, circular. Lido hoje, com o acervo digital e o algoritmo no meio, o diagnóstico se complica — a aura não desapareceu, ela migrou para o arquivo, para a curadoria e para a legenda que diz de onde a imagem veio.',
      'É essa migração que o grupo investiga: o que acontece com a experiência estética quando a circulação importa mais do que o original. A pergunta atravessa os nossos três eixos de leitura e organiza boa parte do que está neste acervo.'
    ],
    abnt:
      'BENJAMIN, Walter. A obra de arte na era de sua reprodutibilidade técnica. In: Magia e técnica, arte e política: ensaios sobre literatura e história da cultura. Tradução de Sergio Paulo Rouanet. São Paulo: Brasiliense, 1985. p. 165-196. (Obras escolhidas, v. 1).',
    linkDriveView:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/view?usp=sharing',
    linkDrivePreview:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/preview',
    relacionados: ['macunaima-filme', 'manifesto-ciborgue', 'arte-territorio-interior'],
    imagem: 'assets/images/livro-benjamin-capa.png',
    link: 'acervo-item.html?id=benjamin-reprodutibilidade',
    destaque: true
  }),
  new Referencia({
    id: 'macunaima-filme',
    titulo: 'Macunaíma',
    categoria: 'Filme',
    descricao: 'Cinema · corpo · modernismo brasileiro.',
    autor: 'Joaquim Pedro de Andrade',
    ano: '1969',
    area: 'Cinema',
    temas: 'Cinema · corpo',
    paginas: '110 min',
    subtitulo:
      'Adaptação cinematográfica de 1969 que tensiona corpo, identidade nacional e alegoria modernista no Brasil.',
    fichaTecnica:
      'Longa-metragem brasileiro dirigido por Joaquim Pedro de Andrade a partir do romance de Mário de Andrade. Exibido em sessão comentada pelo GELA.',
    tags: ['cinema brasileiro', 'corpo', 'modernismo', 'tropicalismo'],
    resumo:
      'O filme acompanha a trajetória de Macunaíma do interior amazônico à metrópole paulistana, operando uma crítica ácida aos impasses culturais e políticos do Brasil moderno. No GELA, a obra é discutida a partir das performances corporais e das escolhas de montagem.',
    notaCuratorial: [
      'A sessão comentada de Macunaíma inaugura a linha de encontros dedicados ao cinema brasileiro no LICCA, conectando corpo, linguagem popular e história das imagens.',
      'A obra dialoga diretamente com a crítica à perda da aura e com o uso da paródia como procedimento estético.'
    ],
    abnt:
      'MACUNAÍMA. Direção: Joaquim Pedro de Andrade. Produção: Filmes do Serro; Condor Filmes. Brasil: Difilm, 1969. 1 bobina cinematográfica (110 min), son., color., 35 mm.',
    linkDriveView:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/view?usp=sharing',
    linkDrivePreview:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/preview',
    relacionados: ['benjamin-reprodutibilidade', 'manifesto-ciborgue', 'arte-territorio-interior'],
    imagem: 'assets/images/macunaima-capa.png',
    link: 'acervo-item.html?id=macunaima-filme',
    destaque: true
  }),
  new Referencia({
    id: 'manifesto-ciborgue',
    titulo: 'Manifesto ciborgue',
    categoria: 'Texto',
    descricao: 'Tecnologia · gênero · ciência e política.',
    autor: 'Donna Haraway',
    ano: '1985',
    area: 'Tecnologia',
    temas: 'Tecnologia · gênero',
    paginas: '36 páginas',
    subtitulo:
      'Ciência, tecnologia e feminismo-socialista no final do século XX: fronteiras entre organismo e máquina.',
    fichaTecnica:
      'Ensaio originalmente publicado em 1985 e reunido em Antropologia do Ciborgue (Autêntica, 2000), organizado por Tomaz Tadeu.',
    tags: ['ciborgue', 'tecnologia', 'gênero', 'epistemologia'],
    resumo:
      'Haraway propõe a figura do ciborgue como metáfora política e epistêmica para pensar alianças entre corpo, técnica e conhecimento situado, recusando dualismos rígidos entre natureza e cultura.',
    notaCuratorial: [
      'Texto central nos encontros do GELA para discutir como infraestruturas digitais e artefatos tecnológicos moldam subjetividades e práticas artísticas.',
      'Complementa o debate sobre imagem técnica iniciado com Walter Benjamin.'
    ],
    abnt:
      'HARAWAY, Donna. Manifesto ciborgue: ciência, tecnologia e feminismo-socialista no final do século XX. In: TADEU, Tomaz (org.). Antropologia do ciborgue: as vertigens do pós-humano. Belo Horizonte: Autêntica, 2000. p. 37-129.',
    linkDriveView:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/view?usp=sharing',
    linkDrivePreview:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/preview',
    relacionados: ['benjamin-reprodutibilidade', 'macunaima-filme', 'arte-territorio-interior'],
    imagem: 'assets/images/livro-benjamin-capa.png',
    link: 'acervo-item.html?id=manifesto-ciborgue',
    destaque: false
  }),
  new Referencia({
    id: 'arte-territorio-interior',
    titulo: 'Arte e território no interior',
    categoria: 'Podcast',
    descricao: 'Conversa aberta sobre produção cultural, extensão e Sertão Central.',
    autor: 'Rochelle Silveira',
    ano: '2025',
    area: 'Imagem',
    temas: 'Território · extensão · Sertão Central',
    paginas: '42 min',
    subtitulo:
      'Episódio de conversa sobre processos criativos, extensão universitária e redes culturais fora dos grandes centros.',
    fichaTecnica:
      'Gravação produzida no âmbito das atividades do GELA e do LICCA na UFC Campus de Quixadá.',
    tags: ['sertao central', 'extensão', 'cultura', 'quixadá'],
    resumo:
      'O episódio reúne relatos de pesquisa e experimentação artística no Sertão Central cearense, problematizando circulação de acervos, acesso a equipamentos culturais e produção universitária.',
    notaCuratorial: [
      'Registro sonoro que aproxima o debate teórico do grupo das dinâmicas territoriais de Quixadá e região.',
      'Aberto à escuta e ao compartilhamento por estudantes e educadores.'
    ],
    abnt:
      'SILVEIRA, Rochelle; VILNEI, João. Arte e território no interior. Quixadá: GELA; LICCA/UFC Quixadá, 2025. Podcast (42 min).',
    linkDriveView:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/view?usp=sharing',
    linkDrivePreview:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/preview',
    relacionados: ['benjamin-reprodutibilidade', 'macunaima-filme', 'manifesto-ciborgue'],
    imagem: 'assets/images/caderno-experimentacoes.png',
    link: 'acervo-item.html?id=arte-territorio-interior',
    destaque: false
  }),
  new Referencia({
    id: 'corpo-rede-extensao',
    titulo: 'Corpo em rede: anotações de oficina no LICCA',
    categoria: 'Livro',
    descricao: 'Tecnologia · corpo · práticas colaborativas em extensão.',
    autor: 'João Vilnei',
    ano: '2024',
    area: 'Tecnologia',
    temas: 'Tecnologia · corpo · extensão',
    paginas: '96 páginas',
    subtitulo:
      'Caderno coletivo com ensaios curtos e exercícios desenvolvidos nas oficinas do grupo.',
    fichaTecnica:
      'Publicação experimental organizada pelos coordenadores e estudantes do LICCA — ICA/UFC Quixadá.',
    tags: ['oficina', 'tecnologia', 'corpo', 'caderno'],
    resumo:
      'Reúne percursos metodológicos entre encontros coletivos, leituras compartilhadas e experimentações artísticas no sertão cearense.',
    notaCuratorial: [
      'Síntese didática para novos integrantes conhecerem a metodologia cíclica do GELA.'
    ],
    abnt:
      'VILNEI, João; SILVEIRA, Rochelle (org.). Corpo em rede: anotações de oficina no LICCA. Quixadá: UFC Quixadá, 2024. 96 p.',
    linkDriveView:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/view?usp=sharing',
    linkDrivePreview:
      'https://drive.google.com/file/d/1WGg83NFd_8j2SQWPGeG2rzbp53BxlkVg/preview',
    relacionados: ['benjamin-reprodutibilidade', 'manifesto-ciborgue'],
    imagem: 'assets/images/caderno-experimentacoes.png',
    link: 'acervo-item.html?id=corpo-rede-extensao',
    destaque: true
  })
];

export const pesquisadoresGela = [
  new Pesquisador({
    id: 'rochelle-silveira',
    titulo: 'Rochelle Silveira',
    apelido: 'Rochelle',
    categoria: 'PROFESSORA · COORDENAÇÃO',
    descricao:
      'Coordenação do GELA (LICCA · ICA/UFC Quixadá). Pesquisa corpo, imagem, experimentação estética e práticas extensionistas.',
    imagem: 'assets/images/pesquisador-rochelle.png',
    variante: 'laranja',
    imagemPosicao: 'center 12%',
    lattesUrl: 'http://lattes.cnpq.br/'
  }),
  new Pesquisador({
    id: 'joao-vilnei',
    titulo: 'João Vilnei',
    apelido: 'Vilnei',
    categoria: 'PROFESSOR · VICE-COORDENAÇÃO',
    descricao:
      'Vice-coordenação do GELA (LICCA · ICA/UFC Quixadá). Atua na interseção entre comunicação, arte, ciência e tecnologia.',
    imagem: 'assets/images/pesquisador-vilnei.png',
    variante: 'verde',
    imagemPosicao: 'center 14%',
    lattesUrl: 'http://lattes.cnpq.br/'
  }),
  new Pesquisador({
    id: 'estudante-cicrano',
    titulo: 'Cicrano',
    apelido: 'Cicrano',
    categoria: 'ESTUDANTE',
    descricao:
      'Estudante participante do GELA. Colabora na curadoria do acervo digital, mediações tecnológicas e registros de encontros.',
    imagem: null,
    variante: 'verde',
    lattesUrl: 'http://lattes.cnpq.br/'
  }),
  new Pesquisador({
    id: 'estudante-fulana',
    titulo: 'Fulana',
    apelido: 'Fulana',
    categoria: 'ESTUDANTE',
    descricao:
      'Estudante participante do GELA. Atua nas oficinas de letramento crítico, experimentação artística e acessibilidade web.',
    imagem: null,
    variante: 'laranja',
    lattesUrl: 'http://lattes.cnpq.br/'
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

export const linkRelatarBarreira =
  'https://docs.google.com/forms/d/e/1FAIpQLSeiFZ6nHqOHgpMTaaoNcBOjaDE76hmZrThOqy6Oy2JsH_lR3g/viewform';

export const formasContribuicao = [
  {
    id: 'sugestao',
    rotulo: 'SUGESTÃO',
    descricao: 'Sugerir pautas, encontros ou melhorias para o site.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSfevhh28H6dpUlw80oU_iC_R63T_OfeLxpeGZo2Bt0l93iCCw/viewform'
  },
  {
    id: 'elogio',
    rotulo: 'ELOGIO',
    descricao: 'Compartilhar retorno positivo sobre atividades do grupo.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSclNi46WASWT1i2J2uDYYyg_ubG8oACap8XuQVbi_AoAs1HGQ/viewform'
  },
  {
    id: 'referencia',
    rotulo: 'REFERÊNCIA',
    descricao: 'Indicar livro, artigo, filme ou podcast para o acervo.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSemY1UeeCNnj73la8BzOHLQCVZPKQi-cENVYZPbEjMeWzSoew/viewform'
  },
  {
    id: 'parceria',
    rotulo: 'PARCERIA',
    descricao: 'Propor colaboração institucional, oficina ou pesquisa.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe5xYjvqZjQ9eXnqcd1T7-AsZIkNy5SQpXkH1K2WIAqGvDg4w/viewform'
  }
];
