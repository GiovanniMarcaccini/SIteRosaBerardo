/**
 * lang.js — Sistema de tradução PT / EN / FR
 * Rosa Berardo Site
 *
 * Funciona sem dependências externas (vanilla JS puro).
 * Persiste a língua escolhida em localStorage.
 * Suporta conteúdo carregado dinamicamente via MutationObserver.
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     1. DICIONÁRIO DE TRADUÇÕES
     Chave = texto em português (trimado)
     Valor = { en, fr }
  ───────────────────────────────────────────── */
  var dict = {

    /* ── Navegação ── */
    'Home':               { en: 'Home',            fr: 'Accueil' },
    'A Cineasta':         { en: 'The Filmmaker',   fr: 'La Cinéaste' },
    'Filmografia':        { en: 'Filmography',     fr: 'Filmographie' },
    'Revistas':           { en: 'Magazines',       fr: 'Revues' },
    'Revista':            { en: 'Magazine',        fr: 'Revue' },
    'Imprensa':           { en: 'Press',           fr: 'Presse' },
    'Galeria':            { en: 'Gallery',         fr: 'Galerie' },
    'Contato':            { en: 'Contact',         fr: 'Contact' },
    'Blog':               { en: 'Blog',            fr: 'Blog' },
    'Menu':               { en: 'Menu',            fr: 'Menu' },
    'close':              { en: 'close',           fr: 'fermer' },

    /* ── Overlay / sidebar ── */
    'INFORMAÇÃO':         { en: 'INFORMATION',     fr: 'INFORMATION' },
    'CONTATO':            { en: 'CONTACT',         fr: 'CONTACT' },
    'SIGA-ME':            { en: 'FOLLOW ME',       fr: 'SUIVEZ-MOI' },
    'Siga-me:':           { en: 'Follow me:',      fr: 'Suivez-moi:' },
    'Follow me:':         { en: 'Follow me:',      fr: 'Suivez-moi:' },
    'Telefone:':          { en: 'Phone:',          fr: 'Téléphone:' },
    'Última atualização': { en: 'Last update',     fr: 'Dernière mise à jour' },

    /* ── Texto de bio (aparece em vários overlays) ── */
    'Rosa Berardo é cineasta, fotógrafa e professora. Seu trabalho explora temas sociais, memória e identidade através do audiovisual e da fotografia.': {
      en: 'Rosa Berardo is a filmmaker, photographer and professor. Her work explores social themes, memory and identity through audiovisual and photography.',
      fr: 'Rosa Berardo est cinéaste, photographe et professeure. Son travail explore des thèmes sociaux, la mémoire et l\'identité à travers l\'audiovisuel et la photographie.'
    },

    /* ── Página: Filmografia ── */
    'FILMOGRAFIA': { en: 'FILMOGRAPHY', fr: 'FILMOGRAPHIE' },
    'Uma coleção completa de histórias cinematográficas que exploram a condição humana através de narrativas íntimas e visuais marcantes.': {
      en: 'A complete collection of cinematic stories exploring the human condition through intimate narratives and striking visuals.',
      fr: 'Une collection complète d\'histoires cinématographiques explorant la condition humaine à travers des récits intimes et des visuels marquants.'
    },
    'ver filmografia':    { en: 'view filmography',  fr: 'voir filmographie' },
    'NOSSOS MELHORES TRABALHOS': { en: 'OUR BEST WORKS', fr: 'NOS MEILLEURES ŒUVRES' },
    'Uma seleção de filmes que representam a diversidade e a profundidade do trabalho cinematográfico de Rosa Berardo, explorando diferentes gêneros e narrativas.': {
      en: 'A selection of films representing the diversity and depth of Rosa Berardo\'s cinematic work, exploring different genres and narratives.',
      fr: 'Une sélection de films représentant la diversité et la profondeur du travail cinématographique de Rosa Berardo, explorant différents genres et récits.'
    },
    'Tipo:':              { en: 'Type:',            fr: 'Type :' },
    'Curta de Ficção':    { en: 'Fiction Short Film', fr: 'Court Métrage de Fiction' },
    'Documentário':       { en: 'Documentary',      fr: 'Documentaire' },
    'Animação':           { en: 'Animation',        fr: 'Animation' },
    'voltar ao início':   { en: 'back to home',     fr: 'retour à l\'accueil' },

    /* ── Página: Galeria ── */
    'GALERIA': { en: 'GALLERY', fr: 'GALERIE' },
    'Uma coleção visual que explora a beleza através da fotografia e do cinema, capturando momentos únicos e transformando histórias em arte.': {
      en: 'A visual collection that explores beauty through photography and cinema, capturing unique moments and transforming stories into art.',
      fr: 'Une collection visuelle qui explore la beauté à travers la photographie et le cinéma, capturant des moments uniques et transformant des histoires en art.'
    },
    'Explore a galeria completa de Rosa Berardo, uma coleção visual que captura momentos únicos através da fotografia e do cinema.': {
      en: 'Explore Rosa Berardo\'s complete gallery, a visual collection capturing unique moments through photography and cinema.',
      fr: 'Explorez la galerie complète de Rosa Berardo, une collection visuelle capturant des moments uniques à travers la photographie et le cinéma.'
    },
    'ANIMAIS':            { en: 'ANIMALS',          fr: 'ANIMAUX' },
    'Retratos únicos da vida selvagem': { en: 'Unique portraits of wildlife', fr: 'Portraits uniques de la faune sauvage' },
    'FINE ARTS & IMPRESSIONISMO': { en: 'FINE ARTS & IMPRESSIONISM', fr: 'BEAUX-ARTS & IMPRESSIONNISME' },
    'Arte e expressão visual': { en: 'Art and visual expression', fr: 'Art et expression visuelle' },
    'CANADÁ & MEIO AMBIENTE': { en: 'CANADA & ENVIRONMENT', fr: 'CANADA & ENVIRONNEMENT' },
    'Paisagens e consciência ambiental': { en: 'Landscapes and environmental awareness', fr: 'Paysages et conscience environnementale' },

    /* ── Página: Contato ── */
    'Entre em contato': { en: 'Get in touch', fr: 'Contactez-nous' },
    'Tem interesse em trabalhar junto? Tem alguma pergunta ou apenas quer dizer olá?': {
      en: 'Interested in working together? Have a question or just want to say hello?',
      fr: 'Intéressé(e) à travailler ensemble ? Une question ou juste envie de dire bonjour ?'
    },
    'Rosa Berardo está sempre aberta a conversas sobre projetos cinematográficos, colaborações artísticas e oportunidades de trabalho conjunto. Se você tem uma ideia, um projeto ou apenas quer trocar experiências sobre cinema e arte, entre em contato.': {
      en: 'Rosa Berardo is always open to conversations about film projects, artistic collaborations and joint work opportunities. If you have an idea, a project, or just want to exchange experiences about cinema and art, get in touch.',
      fr: 'Rosa Berardo est toujours ouverte aux conversations sur les projets cinématographiques, les collaborations artistiques et les opportunités de travail. Si vous avez une idée, un projet ou souhaitez simplement échanger sur le cinéma et l\'art, prenez contact.'
    },
    'Estamos localizados em Goiânia, mas trabalhamos com projetos de todo o Brasil e internacionalmente.': {
      en: 'We are located in Goiânia, but we work on projects from all over Brazil and internationally.',
      fr: 'Nous sommes situés à Goiânia, mais nous travaillons sur des projets de tout le Brésil et à l\'international.'
    },
    'endereço:':          { en: 'address:',         fr: 'adresse :' },
    'telefone:':          { en: 'phone:',           fr: 'téléphone :' },
    'email:':             { en: 'email:',           fr: 'e-mail :' },
    'Rosa Berardo ©2025. Todos os direitos reservados.': {
      en: 'Rosa Berardo ©2025. All rights reserved.',
      fr: 'Rosa Berardo ©2025. Tous droits réservés.'
    },

    /* ── Footer partial ── */
    'Todos os direitos reservados.': { en: 'All rights reserved.', fr: 'Tous droits réservés.' },

    /* ── A Cineasta / Galeria (conteúdo real, dez/2026) ── */
    'A CINEASTA': { en: 'THE FILMMAKER', fr: 'LA CINÉASTE' },
    'Cineasta, fotógrafa, jornalista, roteirista e produtora. Doutora em Cinema pela Sorbonne (França) e pós-doutora pela Université du Québec à Montréal (UQAM), é professora de cinema e fotografia na Faculdade de Artes Visuais da Universidade Federal de Goiás (FAV/UFG). Paulista radicada em Goiânia, dedica-se a imagens sobre cultura, identidade, alteridade, gênero e etnia.': { en: 'Filmmaker, photographer, journalist, screenwriter and producer. PhD in Cinema from the Sorbonne (France) and postdoctoral fellow at the Université du Québec à Montréal (UQAM), she teaches cinema and photography at the School of Visual Arts of the Federal University of Goiás (FAV/UFG). Born in São Paulo and based in Goiânia, she creates images about culture, identity, otherness, gender and ethnicity.', fr: 'Cinéaste, photographe, journaliste, scénariste et productrice. Docteure en cinéma de la Sorbonne (France) et postdoctorante à l\'Université du Québec à Montréal (UQAM), elle enseigne le cinéma et la photographie à la Faculté d\'Arts Visuels de l\'Université Fédérale de Goiás (FAV/UFG). Née à São Paulo et installée à Goiânia, elle crée des images sur la culture, l\'identité, l\'altérité, le genre et l\'ethnicité.' },
    'Trajetória': { en: 'Career', fr: 'Parcours' },
    'Com mais de 30 curtas-metragens entre ficção, animação e documentário, Rosa Berardo leva a cultura goiana e brasileira a festivais no Brasil e no exterior. Seu acervo fotográfico sobre o Xingu, iniciado em 1985, foi exposto na Bienal Internacional de Arte de Roma, e sua atuação acadêmica a levou à presidência da Associação Brasileira de Estudos Canadenses (ABECAN). Em 2025, recebeu o título de Cidadã Vilaboense.': { en: 'With more than 30 short films across fiction, animation and documentary, Rosa Berardo brings the culture of Goiás and Brazil to festivals at home and abroad. Her photographic archive of the Xingu, begun in 1985, was shown at the International Art Biennial of Rome, and her academic work led her to preside over the Brazilian Association for Canadian Studies (ABECAN). In 2025 she was named an honorary citizen of the City of Goiás.', fr: 'Avec plus de 30 courts métrages de fiction, d\'animation et documentaires, Rosa Berardo porte la culture de Goiás et du Brésil dans des festivals au Brésil et à l\'étranger. Son fonds photographique sur le Xingu, commencé en 1985, a été exposé à la Biennale internationale d\'art de Rome, et son parcours universitaire l\'a menée à la présidence de l\'Association brésilienne d\'études canadiennes (ABECAN). En 2025, elle a reçu le titre de citoyenne d\'honneur de la ville de Goiás.' },
    'Cinema': { en: 'Cinema', fr: 'Cinéma' },
    'documentário, ficção e animação': { en: 'documentary, fiction and animation', fr: 'documentaire, fiction et animation' },
    'Fotografia': { en: 'Photography', fr: 'Photographie' },
    'Xingu, fauna, paisagens e retratos': { en: 'Xingu, wildlife, landscapes and portraits', fr: 'Xingu, faune, paysages et portraits' },
    'Pesquisa e ensino': { en: 'Research and teaching', fr: 'Recherche et enseignement' },
    'FAV/UFG e estudos canadenses': { en: 'FAV/UFG and Canadian studies', fr: 'FAV/UFG et études canadiennes' },
    'ATUAÇÃO': { en: 'WORK', fr: 'ACTIVITÉS' },
    'Cinema, fotografia e universidade: três frentes de um mesmo olhar sobre a memória e a identidade brasileiras.': { en: 'Cinema, photography and the university: three sides of a single gaze on Brazilian memory and identity.', fr: 'Cinéma, photographie et université : trois facettes d\'un même regard sur la mémoire et l\'identité brésiliennes.' },
    'CINEMA': { en: 'CINEMA', fr: 'CINÉMA' },
    'FOTOGRAFIA': { en: 'PHOTOGRAPHY', fr: 'PHOTOGRAPHIE' },
    'PESQUISA E ENSINO': { en: 'RESEARCH AND TEACHING', fr: 'RECHERCHE ET ENSEIGNEMENT' },
    'Do acervo do Xingu, iniciado em 1985 durante uma reportagem, às séries recentes de fauna e paisagens do Brasil e do Canadá, a fotografia acompanha toda a trajetória de Rosa, com exposições no Brasil e no exterior.': { en: 'From the Xingu archive, begun in 1985 during a news assignment, to recent series of wildlife and landscapes in Brazil and Canada, photography runs through Rosa\'s whole career, with exhibitions in Brazil and abroad.', fr: 'Du fonds sur le Xingu, commencé en 1985 lors d\'un reportage, aux séries récentes sur la faune et les paysages du Brésil et du Canada, la photographie accompagne tout le parcours de Rosa, avec des expositions au Brésil et à l\'étranger.' },
    'Comenda da Ordem do Mérito Anhanguera.': { en: 'Order of Anhanguera Merit.', fr: 'Ordre du Mérite Anhanguera.' },
    'Título de Cidadã Vilaboense, concedido pela Câmara Municipal da Cidade de Goiás.': { en: 'Honorary citizenship of the City of Goiás, granted by its City Council.', fr: 'Titre de citoyenne d\'honneur de la ville de Goiás, décerné par son conseil municipal.' },
    'Cidade de Goiás': { en: 'City of Goiás', fr: 'Ville de Goiás' },
    'Asolo, Itália': { en: 'Asolo, Italy', fr: 'Asolo, Italie' },
    'Roma, Itália': { en: 'Rome, Italy', fr: 'Rome, Italie' },
    'Festival Internacional de Cinema e Vídeo Ambiental': { en: 'International Environmental Film and Video Festival', fr: 'Festival international du film et de la vidéo environnementaux' },
    'Retratos da vida selvagem no Brasil e no Canadá. “Fotografar a fauna é um desafio e ao mesmo tempo um privilégio.”': { en: 'Wildlife portraits from Brazil and Canada. “Photographing wildlife is both a challenge and a privilege.”', fr: 'Portraits de la faune au Brésil et au Canada. « Photographier la faune est à la fois un défi et un privilège. »' },
    'Arte e expressão visual: fotografias que dialogam com a pintura impressionista.': { en: 'Art and visual expression: photographs in dialogue with impressionist painting.', fr: 'Art et expression visuelle : des photographies en dialogue avec la peinture impressionniste.' },
    'Lagos, florestas e estações do Canadá, um olhar sobre a paisagem e a consciência ambiental.': { en: 'Canada\'s lakes, forests and seasons: a look at landscape and environmental awareness.', fr: 'Lacs, forêts et saisons du Canada : un regard sur le paysage et la conscience environnementale.' },
    'voltar aos álbuns': { en: 'back to albums', fr: 'retour aux albums' },

    /* ── Galeria: exposição Impressões Outonais ── */
    'IMPRESSÕES OUTONAIS': { en: 'AUTUMN IMPRESSIONS', fr: 'IMPRESSIONS D\'AUTOMNE' },
    'Impressões Outonais': { en: 'Autumn Impressions', fr: 'Impressions d\'automne' },
    'Exposição fotográfica · Museu de Arte de Goiânia, 2027': { en: 'Photography exhibition · Goiânia Museum of Art, 2027', fr: 'Exposition photographique · Musée d\'art de Goiânia, 2027' },
    'Exposição fotográfica · Museu de Arte de Goiânia · 2027': { en: 'Photography exhibition · Goiânia Museum of Art · 2027', fr: 'Exposition photographique · Musée d\'art de Goiânia · 2027' },
    'Apresentação': { en: 'Introduction', fr: 'Présentation' },
    '« As fotografias que compõem Impressões Outonais nascem no instante em que o outono canadense começa a se despedir. É um tempo de suspensão, quando a paisagem abandona lentamente o vigor do verão e se entrega à queda, ao silêncio e à transformação. Em pequenas áreas alagadas (marshes e swamps), folhas desprendidas encontram a água e passam a flutuar, repousar, dissolver-se.': { en: '« The photographs in Autumn Impressions are born at the moment the Canadian autumn begins to say goodbye. It is a time of suspension, when the landscape slowly lets go of summer\'s vigour and gives itself over to falling, to silence and to transformation. In small wetlands (marshes and swamps), fallen leaves meet the water and begin to float, rest and dissolve.', fr: '« Les photographies d\'Impressions d\'automne naissent à l\'instant où l\'automne canadien commence à faire ses adieux. C\'est un temps de suspension, où le paysage abandonne lentement la vigueur de l\'été pour s\'abandonner à la chute, au silence et à la transformation. Dans de petites zones humides (marais et marécages), les feuilles détachées rencontrent l\'eau et se mettent à flotter, à reposer, à se dissoudre.' },
    'A superfície líquida acolhe cores e reflexos, fragmentando o mundo visível. Galhos secos e desfolhados desenham linhas frágeis e abstratas, cruzando uma profusão de folhas que parece não ter fim. Os tons se multiplicam: verdes remanescentes, amarelos luminosos, laranjas intensos, vermelhos profundos, ferrugens terrosos. Uma paleta rica e vibrante, em constante mutação, onde cada imagem é atravessada pela luz do instante.': { en: 'The liquid surface gathers colours and reflections, breaking up the visible world. Dry, bare branches draw fragile, abstract lines across a profusion of leaves that seems endless. The tones multiply: lingering greens, luminous yellows, intense oranges, deep reds, earthy rusts. A rich, vibrant palette in constant change, where every image is crossed by the light of the moment.', fr: 'La surface liquide accueille couleurs et reflets, fragmentant le monde visible. Des branches sèches et dénudées dessinent des lignes fragiles et abstraites, traversant une profusion de feuilles qui semble sans fin. Les tons se multiplient : verts persistants, jaunes lumineux, oranges intenses, rouges profonds, rouilles terreuses. Une palette riche et vibrante, en mutation constante, où chaque image est traversée par la lumière de l\'instant.' },
    'A luminosidade e a variação cromática evocam o gesto dos pintores impressionistas. Assim como em Monet, Renoir e seus contemporâneos, o que se oferece ao olhar não é a paisagem como descrição, mas como sensação. A fotografia abandona a nitidez absoluta e se aproxima da impressão: manchas de cor, vibrações luminosas, formas que se insinuam mais do que se afirmam.': { en: 'The luminosity and chromatic variation recall the gesture of the Impressionist painters. As with Monet, Renoir and their contemporaries, what is offered to the eye is not the landscape as description but as sensation. Photography lets go of absolute sharpness and draws closer to impression: patches of colour, luminous vibrations, forms that suggest more than they assert.', fr: 'La luminosité et la variation chromatique évoquent le geste des peintres impressionnistes. Comme chez Monet, Renoir et leurs contemporains, ce qui s\'offre au regard n\'est pas le paysage comme description, mais comme sensation. La photographie renonce à la netteté absolue et se rapproche de l\'impression : taches de couleur, vibrations lumineuses, formes qui se suggèrent plus qu\'elles ne s\'affirment.' },
    'As fotografias assumem uma presença pictórica, impressionista, convidando o observador a um tempo de contemplação mais lento, quase silencioso, no qual a imagem se revela aos poucos. »': { en: 'The photographs take on a pictorial, impressionist presence, inviting the viewer into a slower, almost silent time of contemplation, in which the image reveals itself little by little. »', fr: 'Les photographies prennent une présence picturale, impressionniste, invitant le regard à un temps de contemplation plus lent, presque silencieux, où l\'image se révèle peu à peu. »' },
    'Local': { en: 'Venue', fr: 'Lieu' },
    'Curadoria': { en: 'Curator', fr: 'Commissariat' },
    'Obras': { en: 'Works', fr: 'Œuvres' },
    'Captação': { en: 'Photographed', fr: 'Prises de vue' },
    'Fomento': { en: 'Funding', fr: 'Financement' },
    'Museu de Arte de Goiânia': { en: 'Goiânia Museum of Art', fr: 'Musée d\'art de Goiânia' },
    '30 fotografias em papel Fine Art, 120 x 80 cm': { en: '30 photographs on Fine Art paper, 120 x 80 cm', fr: '30 photographies sur papier Fine Art, 120 x 80 cm' },
    'Outono canadense, setembro e outubro de 2025': { en: 'Canadian autumn, September and October 2025', fr: 'Automne canadien, septembre et octobre 2025' },
    'Programa Goyazes, Secult Goiás': { en: 'Goyazes Programme, Goiás State Department of Culture', fr: 'Programme Goyazes, Secrétariat à la Culture de Goiás' },
    'As fotografias da exposição serão publicadas aqui na abertura da mostra, no fim de janeiro.': { en: 'The exhibition photographs will be published here when the show opens, at the end of January.', fr: 'Les photographies de l\'exposition seront publiées ici à l\'ouverture, fin janvier.' },
    'Mensagem enviada! Obrigada pelo contato, responderei em breve.': { en: 'Message sent! Thank you for reaching out, I will reply soon.', fr: 'Message envoyé ! Merci pour votre message, je vous répondrai bientôt.' },
    'Animais': { en: 'Animals', fr: 'Animaux' },
    'Fine Arts': { en: 'Fine Arts', fr: 'Beaux-arts' },
    'Canadá': { en: 'Canada', fr: 'Canada' },
    'Ver a filmografia completa': { en: 'See the full filmography', fr: 'Voir la filmographie complète' },
    'siga no instagram': { en: 'follow on instagram', fr: 'suivre sur instagram' },
    'Desenvolvido por':             { en: 'Developed by',         fr: 'Développé par' },
    'Voltar ao topo':     { en: 'Back to top',      fr: 'Retour en haut' },

    /* ── Página: A Cineasta (wiso) ── */
    'WELCOME TO STUDIO':  { en: 'WELCOME TO STUDIO', fr: 'BIENVENUE AU STUDIO' },
    'Welcome to Rosa Berardo studio': { en: 'Welcome to Rosa Berardo studio', fr: 'Bienvenue au studio Rosa Berardo' },
    'We are fine-art, wedding & portrait film photographers from Oregon, with a special love for natural light,': {
      en: 'We are fine-art, wedding & portrait film photographers from Oregon, with a special love for natural light,',
      fr: 'Nous sommes photographes de film fine-art, mariage et portrait de l\'Oregon, avec un amour particulier pour la lumière naturelle,'
    },
    'Culture science':    { en: 'Culture & Science', fr: 'Culture et Science' },
    'EQUIPE DEDICADA':    { en: 'DEDICATED TEAM',   fr: 'ÉQUIPE DÉDIÉE' },
    'Uma equipe comprometida com a excelência em cada projeto, unindo criatividade, técnica e paixão pelo audiovisual.': {
      en: 'A team committed to excellence in every project, combining creativity, technique and passion for audiovisual.',
      fr: 'Une équipe engagée vers l\'excellence dans chaque projet, alliant créativité, technique et passion pour l\'audiovisuel.'
    },
    'SOMOS CRIATIVOS':    { en: 'WE ARE CREATIVE',  fr: 'NOUS SOMMES CRÉATIFS' },
    'Nossa abordagem criativa combina narrativas visuais impactantes com técnicas cinematográficas inovadoras. Cada projeto é uma oportunidade de contar histórias únicas que ressoam com o público e deixam uma marca duradoura.': {
      en: 'Our creative approach combines impactful visual narratives with innovative cinematographic techniques. Each project is an opportunity to tell unique stories that resonate with audiences and leave a lasting mark.',
      fr: 'Notre approche créative combine des récits visuels percutants et des techniques cinématographiques innovantes. Chaque projet est une opportunité de raconter des histoires uniques qui résonnent avec le public.'
    },
    'SOMOS MODERNOS':     { en: 'WE ARE MODERN',    fr: 'NOUS SOMMES MODERNES' },
    'Utilizamos as mais recentes tecnologias e tendências do audiovisual para criar conteúdo contemporâneo e relevante. Nossa equipe está sempre atualizada com as melhores práticas da indústria cinematográfica.': {
      en: 'We use the latest audiovisual technologies and trends to create contemporary and relevant content. Our team is always up to date with the best practices in the film industry.',
      fr: 'Nous utilisons les dernières technologies et tendances audiovisuelles pour créer un contenu contemporain et pertinent. Notre équipe est toujours à jour avec les meilleures pratiques de l\'industrie cinématographique.'
    },
    'TUDO PARA O PROJETO': { en: 'ALL FOR THE PROJECT', fr: 'TOUT POUR LE PROJET' },
    'Dedicamos nossa expertise completa a cada projeto, desde a concepção até a finalização. Nosso compromisso é entregar resultados que superem expectativas e reflitam a visão única de cada cliente.': {
      en: 'We dedicate our full expertise to every project, from conception to completion. Our commitment is to deliver results that exceed expectations and reflect each client\'s unique vision.',
      fr: 'Nous dédions toute notre expertise à chaque projet, de la conception à la finalisation. Notre engagement est de livrer des résultats qui dépassent les attentes et reflètent la vision unique de chaque client.'
    },
    'NOSSA EQUIPE':       { en: 'OUR TEAM',         fr: 'NOTRE ÉQUIPE' },
    'Profissionais talentosos e dedicados que transformam ideias em realidade através do poder do audiovisual.': {
      en: 'Talented and dedicated professionals who transform ideas into reality through the power of audiovisual.',
      fr: 'Des professionnels talentueux et dévoués qui transforment les idées en réalité grâce au pouvoir de l\'audiovisuel.'
    },
    'Cineasta e Diretora':     { en: 'Filmmaker and Director',   fr: 'Cinéaste et Réalisatrice' },
    'EQUIPE DE PRODUÇÃO':      { en: 'PRODUCTION TEAM',          fr: 'ÉQUIPE DE PRODUCTION' },
    'Produtores e Técnicos':   { en: 'Producers and Technicians', fr: 'Producteurs et Techniciens' },
    'EQUIPE CRIATIVA':         { en: 'CREATIVE TEAM',            fr: 'ÉQUIPE CRÉATIVE' },
    'Roteiristas e Editores':  { en: 'Screenwriters and Editors', fr: 'Scénaristes et Monteurs' },
    'loading...':              { en: 'loading...',               fr: 'chargement...' },
    'Cineasta premiada, com paixão por narrativas visuais e uma abordagem única na direção.': {
      en: 'Award-winning filmmaker with a passion for visual narratives and a unique approach to direction.',
      fr: 'Cinéaste primée, avec une passion pour les récits visuels et une approche unique de la réalisation.'
    },
    'Information':        { en: 'Information',      fr: 'Information' },
    'Subscribe':          { en: 'Subscribe',        fr: 'S\'abonner' },
    'No spam, we promise': { en: 'No spam, we promise', fr: 'Pas de spam, promis' },
    '© Rosa Berardo 2025. All Right Reserved.': {
      en: '© Rosa Berardo 2025. All Rights Reserved.',
      fr: '© Rosa Berardo 2025. Tous droits réservés.'
    },

    /* ── Página: Revistas ── */
    'REVISTAS':           { en: 'MAGAZINES',        fr: 'REVUES' },
    'Rosa Berardo na mídia - Publicações e coberturas': {
      en: 'Rosa Berardo in the media - Publications and coverage',
      fr: 'Rosa Berardo dans les médias - Publications et couvertures'
    },
    'ver revista':        { en: 'view magazine',    fr: 'voir la revue' },

    /* ── Página inicial (indexvn) ── */
    'Cineasta, fotógrafa e professora. Transformando histórias em arte visual.': {
      en: 'Filmmaker, photographer and professor. Transforming stories into visual art.',
      fr: 'Cinéaste, photographe et professeure. Transformer des histoires en art visuel.'
    },
    'Explore a filmografia completa de Rosa Berardo, uma cineasta premiada que transforma histórias em arte visual.': {
      en: 'Explore the complete filmography of Rosa Berardo, an award-winning filmmaker who transforms stories into visual art.',
      fr: 'Explorez la filmographie complète de Rosa Berardo, une cinéaste primée qui transforme des histoires en art visuel.'
    },
    'Uma coleção completa de histórias cinematográficas que exploram a condição humana.': {
      en: 'A complete collection of cinematic stories exploring the human condition.',
      fr: 'Une collection complète d\'histoires cinématographiques explorant la condition humaine.'
    },
    'cinema / fotografia':   { en: 'cinema / photography',     fr: 'cinéma / photographie' },
    'documentários / ficção': { en: 'documentaries / fiction',  fr: 'documentaires / fiction' },

    /* ── Placeholders de formulário ── */
    'Seu nome':     { en: 'Your name',     fr: 'Votre nom' },
    'Seu e-mail':   { en: 'Your email',    fr: 'Votre e-mail' },
    'Sua mensagem': { en: 'Your message',  fr: 'Votre message' },
    'Enviar':       { en: 'Send',          fr: 'Envoyer' },
    'Search...':    { en: 'Search...',     fr: 'Rechercher...' },
    'Enter your-email': { en: 'Enter your email', fr: 'Entrez votre e-mail' },
  };

  /* ─────────────────────────────────────────────
     2. ESTADO
  ───────────────────────────────────────────── */
  var STORAGE_KEY = 'rb_lang';
  var langs = ['pt', 'en', 'fr'];
  var labels = { pt: 'PT', en: 'EN', fr: 'FR' };
  var currentLang = localStorage.getItem(STORAGE_KEY) || 'pt';

  /* ─────────────────────────────────────────────
     3. MOTOR DE TRADUÇÃO
  ───────────────────────────────────────────── */

  /**
   * Dado um texto em qualquer língua, tenta encontrar o
   * equivalente em português (para usar como chave do dict).
   */
  function toPtKey(text) {
    // ignora quebras de linha/indentação do HTML (texto em várias linhas também é encontrado)
    var t = text.replace(/\s+/g, ' ').trim();
    if (!t) return null;

    // Chave direta (texto já é PT)
    if (dict[t]) return t;

    // Procurar se esse texto é uma tradução conhecida
    for (var key in dict) {
      var entry = dict[key];
      if (entry.en === t || entry.fr === t) return key;
    }
    return null;
  }

  /**
   * Retorna a tradução de um texto para o idioma `lang`.
   * Se lang === 'pt', retorna a chave PT (original).
   */
  function translate(text, lang) {
    var key = toPtKey(text);
    if (!key) return null;
    if (lang === 'pt') return key;
    var entry = dict[key];
    return (entry && entry[lang]) ? entry[lang] : null;
  }

  /**
   * Aplica tradução em todos os nós de texto do `root`.
   */
  function applyToTextNodes(root, lang) {
    var walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) {
      nodes.push(node);
    }
    nodes.forEach(function (n) {
      // Pula nós dentro do próprio botão de língua
      if (n.parentElement && n.parentElement.closest && n.parentElement.closest('#rb-lang-switcher')) return;
      var trimmed = n.nodeValue.trim();
      if (!trimmed) return;
      var result = translate(trimmed, lang);
      if (result !== null && result !== n.nodeValue.trim()) {
        // Preserva espaços e quebras de linha que existiam em volta
        n.nodeValue = n.nodeValue.replace(trimmed, result);
      }
    });
  }

  /**
   * Aplica tradução em atributos (placeholder, value de submit, aria-label).
   */
  function applyToAttributes(root, lang) {
    // Placeholders
    root.querySelectorAll('[placeholder]').forEach(function (el) {
      var result = translate(el.getAttribute('placeholder'), lang);
      if (result) el.setAttribute('placeholder', result);
    });
    // Botões submit
    root.querySelectorAll('input[type="submit"]').forEach(function (el) {
      var result = translate(el.value, lang);
      if (result) el.value = result;
    });
    // aria-label (aria-label="Voltar ao topo" etc.)
    root.querySelectorAll('[aria-label]').forEach(function (el) {
      // Pula o próprio botão de lang
      if (el.closest && el.closest('#rb-lang-switcher')) return;
      var result = translate(el.getAttribute('aria-label'), lang);
      if (result) el.setAttribute('aria-label', result);
    });
  }

  /**
   * Traduz a tag <title> da página.
   */
  var originalTitle = null;
  var pageTitles = {
    'Galeria - Rosa Berardo':      { en: 'Gallery - Rosa Berardo',      fr: 'Galerie - Rosa Berardo' },
    'Filmografia - Rosa Berardo':  { en: 'Filmography - Rosa Berardo',  fr: 'Filmographie - Rosa Berardo' },
    'Revistas - Rosa Berardo':     { en: 'Magazines - Rosa Berardo',    fr: 'Revues - Rosa Berardo' },
    'Rosa Berardo na Mídia - Imprensa': { en: 'Rosa Berardo in the Media - Press', fr: 'Rosa Berardo dans les Médias - Presse' },
    'Contato - Rosa Berardo':      { en: 'Contact - Rosa Berardo',      fr: 'Contact - Rosa Berardo' },
    'A Cineasta - Rosa Berardo':   { en: 'The Filmmaker - Rosa Berardo', fr: 'La Cinéaste - Rosa Berardo' },
    'Rosa Berardo':                { en: 'Rosa Berardo',                fr: 'Rosa Berardo' },
  };

  function applyTitle(lang) {
    if (!originalTitle) originalTitle = document.title;
    var entry = pageTitles[originalTitle];
    if (entry) {
      document.title = (lang === 'pt') ? originalTitle : (entry[lang] || originalTitle);
    }
  }

  /**
   * Função principal — traduz toda a página para `lang`.
   */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyToTextNodes(document.body, lang);
    applyToAttributes(document.body, lang);
    applyTitle(lang);
    updateButton();
  }

  /* ─────────────────────────────────────────────
     4. BOTÃO FLUTUANTE
  ───────────────────────────────────────────── */
  function createButton() {
    var style = document.createElement('style');
    style.textContent = [
      '#rb-lang-switcher {',
      '  position: fixed;',
      '  bottom: 24px;',
      '  left: 24px;',
      '  z-index: 99999;',
      '  font-family: "Lato", "Montserrat", sans-serif;',
      '  font-size: 12px;',
      '  letter-spacing: 0.08em;',
      '  user-select: none;',
      '}',
      '#rb-lang-trigger {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  background: rgba(20,20,20,0.88);',
      '  color: #fff;',
      '  border: 1px solid rgba(255,255,255,0.18);',
      '  border-radius: 4px;',
      '  padding: 7px 13px;',
      '  cursor: pointer;',
      '  backdrop-filter: blur(6px);',
      '  transition: background 0.2s;',
      '  white-space: nowrap;',
      '}',
      '#rb-lang-trigger:hover { background: rgba(40,40,40,0.95); }',
      '#rb-lang-trigger .rb-globe { font-size: 14px; }',
      '#rb-lang-trigger .rb-caret { font-size: 9px; opacity: 0.6; transition: transform 0.2s; }',
      '#rb-lang-switcher.open #rb-lang-trigger .rb-caret { transform: rotate(180deg); }',
      '#rb-lang-panel {',
      '  display: none;',
      '  flex-direction: column;',
      '  position: absolute;',
      '  bottom: calc(100% + 6px);',
      '  left: 0;',
      '  background: rgba(20,20,20,0.95);',
      '  border: 1px solid rgba(255,255,255,0.18);',
      '  border-radius: 4px;',
      '  overflow: hidden;',
      '  backdrop-filter: blur(6px);',
      '  min-width: 100%;',
      '}',
      '#rb-lang-switcher.open #rb-lang-panel { display: flex; }',
      '.rb-lang-opt {',
      '  padding: 8px 16px;',
      '  color: rgba(255,255,255,0.7);',
      '  cursor: pointer;',
      '  text-align: center;',
      '  transition: background 0.15s, color 0.15s;',
      '  letter-spacing: 0.1em;',
      '}',
      '.rb-lang-opt:hover { background: rgba(255,255,255,0.1); color: #fff; }',
      '.rb-lang-opt.active { color: #fff; font-weight: 700; background: rgba(255,255,255,0.07); }',
    ].join('\n');
    document.head.appendChild(style);

    var wrapper = document.createElement('div');
    wrapper.id = 'rb-lang-switcher';

    // Painel de opções
    var panel = document.createElement('div');
    panel.id = 'rb-lang-panel';
    langs.forEach(function (l) {
      var opt = document.createElement('div');
      opt.className = 'rb-lang-opt' + (l === currentLang ? ' active' : '');
      opt.setAttribute('data-lang', l);
      opt.textContent = labels[l];
      opt.addEventListener('click', function (e) {
        e.stopPropagation();
        applyLanguage(l);
        wrapper.classList.remove('open');
      });
      panel.appendChild(opt);
    });

    // Botão trigger
    var trigger = document.createElement('div');
    trigger.id = 'rb-lang-trigger';
    trigger.innerHTML = '<span class="rb-globe">🌐</span><span class="rb-current">' + labels[currentLang] + '</span><span class="rb-caret">▲</span>';
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      wrapper.classList.toggle('open');
    });

    wrapper.appendChild(panel);
    wrapper.appendChild(trigger);
    document.body.appendChild(wrapper);

    // Fechar ao clicar fora
    document.addEventListener('click', function () {
      wrapper.classList.remove('open');
    });
  }

  function updateButton() {
    var btn = document.querySelector('#rb-lang-trigger .rb-current');
    if (btn) btn.textContent = labels[currentLang];
    document.querySelectorAll('.rb-lang-opt').forEach(function (opt) {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === currentLang);
    });
  }

  /* ─────────────────────────────────────────────
     5. MUTATION OBSERVER (para partials dinâmicos)
  ───────────────────────────────────────────── */
  function watchDynamicContent() {
    var observer = new MutationObserver(function (mutations) {
      if (currentLang === 'pt') return; // Nada a fazer
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) { // Element
            applyToTextNodes(node, currentLang);
            applyToAttributes(node, currentLang);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ─────────────────────────────────────────────
     6. INIT
  ───────────────────────────────────────────── */
  function init() {
    createButton();
    watchDynamicContent();
    if (currentLang !== 'pt') {
      applyLanguage(currentLang);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
