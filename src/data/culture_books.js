// LettresPrépa Major — Culture Générale & 18 Études de Livres Majeurs (CPGE · X-ENS · Mines · Centrale · Oral)
// + 16 Questions Quiz Culture Générale + 18 Sujets du Simulateur de Khôlle / Oral CPGE

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CULTURE_BOOKS_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    books: [
      {
        id: 'bk1',
        author: 'Honoré de Balzac',
        title: 'Le Chef-d\'œuvre inconnu',
        year: '1831 (éd. définitive 1837)',
        category: 'XIXe siècle',
        genre: 'Nouvelle philosophique',
        color: '#E53935',
        tags: ['Atelier', 'Absolu', 'Folie créatrice', 'Peinture'],
        summary: 'Au XVIIe siècle, le vieux maître génial Frenhofer travaille secrètement depuis dix ans sur La Belle Noiseuse, toile censée surpasser la nature même. Il donne de brillantes leçons esthétiques à Porbus et au jeune Nicolas Poussin — puis accepte enfin de dévoiler son tableau. Horreur : sous dix ans de retouches obsessionnelles, la toile n\'est plus qu\'une « muraille de peinture » chaotique d\'où ne dépasse qu\'un unique « pied vivant » d\'une perfection miraculeuse. Face à l\'incompréhension de ses visiteurs, Frenhofer s\'effondre, brûle ses toiles et meurt.',
        thesis: 'L\'excès de lucidité et de désir d\'absolu retourne l\'acte créateur contre lui-même : vouloir abolir la frontière entre l\'art et la vie réelle détruit la lisibilité même de l\'œuvre.',
        quote: '« Vous êtes devant une femme et vous cherchez un tableau […] Il y a une femme là-dessous ! » — et devant le chaos : « Rien ! rien ! Et avoir travaillé dix ans ! »',
        bridges: 'Miroir direct de L\'Œuvre de Zola : Frenhofer est l\'ancêtre direct de Claude Lantier (même obsession de « faire vivant », même surcharge destructrice, même effondrement). Éclaire aussi Platon (Rép. X) sur l\'écart indépassable entre modèle et image.',
        hookExample: 'En accroche d\'introduction : « Dans Le Chef-d\'œuvre inconnu de Balzac, le vieux Frenhofer enfouit dix années de génie sous une "muraille de peinture" d\'où n\'émerge plus qu\'un pied vivant. Cet échec sublime interroge d\'emblée les arcanes de la création : pourquoi l\'exigence d\'absolu menace-t-elle parfois de dévorer l\'œuvre qu\'elle prétend enfanter ? »',
        trap: 'Ne jamais confondre Frenhofer avec Claude Lantier : Balzac (1831) précède Zola (1886) de plus d\'un demi-siècle et reste une référence extérieure d\'appoint (3 à 5 lignes max).'
      },
      {
        id: 'bk2',
        author: 'Aristote',
        title: 'La Poétique',
        year: 'Vers 335 av. J.-C.',
        category: 'Antiquité',
        genre: 'Traité philosophique',
        color: '#1CB0F6',
        tags: ['Mimèsis', 'Catharsis', 'Vraisemblable', 'Réponse à Platon'],
        summary: 'Premier grand traité d\'esthétique occidentale et réponse directe à la condamnation platonicienne de La République X. Aristote définit l\'homme comme l\'animal le plus porté à l\'imitation (mimèsis), qui est source de connaissance et de plaisir naturel. La poésie n\'est pas un mensonge inférieur mais est « plus philosophique que l\'histoire », car elle dit le général et le vraisemblable plutôt que le particulier accidentel. Quant à la tragédie, loin de corrompre l\'âme par la pitié et la terreur, elle les purifie par la catharsis.',
        thesis: 'L\'imitation créatrice (mimèsis) n\'est pas une copie dégradée mais une mise en forme intelligible du monde (muthos) qui éclaire et purge les passions humaines.',
        quote: '« La poésie est quelque chose de plus philosophique et de plus noble que l\'histoire : la poésie dit plutôt le général, l\'histoire le particulier. » (Ch. 9)',
        bridges: 'Réponse chirurgicale à l\'appel de Platon en République X (607d : défendre la poésie « en prose »). Réhabilite la technè poétique contre l\'Ion et justifie la valeur cognitive du roman zolien comme de la fiction woolfienne.',
        hookExample: 'En transition II → III ou ouverture : « Là où Platon voyait dans la tragédie un arrosage dangereux des passions (Rép. X, 606d), Aristote retourne l\'accusation dans la Poétique grâce à la catharsis : loin d\'affaiblir le spectateur, l\'art lui offre une intelligibilité maîtrisée de ses affects. »',
        trap: 'Ne jamais attribuer la catharsis à Platon ! C\'est le contre-pied exact d\'Aristote face à son maître.'
      },
      {
        id: 'bk3',
        author: 'Charles Baudelaire',
        title: 'Les Fleurs du Mal & Le Peintre de la vie moderne',
        year: '1857 / 1863',
        category: 'XIXe siècle',
        genre: 'Poésie & Critique d\'art',
        color: '#D81B60',
        tags: ['Alchimie', 'Modernité', 'Imagination', 'Spleen & Idéal'],
        summary: 'Dans Les Fleurs du Mal, Baudelaire transforme la laideur urbaine, l\'angoisse et la boue en beauté souveraine (« Tu m\'as donné ta boue et j\'en ai fait de l\'or »). Dans ses Salons et Le Peintre de la vie moderne (sur Constantin Guys), il définit la beauté comme double : un élément éternel et un élément relatif (la modernité transitoire). Il sacre l\'imagination comme « la reine des facultés » tout en exigeant une discipline prosodique impitoyable.',
        thesis: 'Créer, c\'est transmuter le réel banal ou douloureux par une alchimie formelle qui extrait l\'éternel du transitoire.',
        quote: '« La modernité, c\'est le transitoire, le fugitif, le contingent, la moitié de l\'art, dont l\'autre moitié est l\'éternel et l\'immuable. »',
        bridges: 'Dialogue splendide avec Zola (peindre la vie moderne des rues et des gares dans L\'Œuvre) et avec Woolf (transformer le flux fugitif d\'une rue londonienne en épiphanie littéraire).',
        hookExample: 'En accroche : « "Tu m\'as donné ta boue et j\'en ai fait de l\'or" : par cette formule d\'alchimiste, Baudelaire suggère que l\'arcane créateur ne consiste pas à fuir le réel impur mais à le métamorphoser par le travail du langage. »',
        trap: 'Ne réduis pas Baudelaire à un poète maudit négligent : il était obsédé par l\'architecture rigoureuse de son recueil et par le travail patient de la forme.'
      },
      {
        id: 'bk4',
        author: 'Gustave Flaubert',
        title: 'Madame Bovary & Correspondance (Lettres à Louise Colet)',
        year: '1851–1857',
        category: 'XIXe siècle',
        genre: 'Roman & Correspondance',
        color: '#E53935',
        tags: ['Affres du style', 'Gueuloir', 'Impersonnalité', 'Travail'],
        summary: 'À travers ses lettres à Louise Colet pendant la rédaction laborieuse de Madame Bovary, Flaubert dévoile sans fard les coulisses atroces de son cabinet de travail à Croisset : cinq jours pour une page, lecture à voix haute dans son « gueuloir » pour tester la musique de chaque phrase, rêve fou d\'écrire « un livre sur rien » qui tiendrait par la seule force interne de son style. Il théorise l\'impersonnalité absolue : « L\'auteur dans son œuvre doit être comme Dieu dans l\'univers, présent partout, et visible nulle part. »',
        thesis: 'Le chef-d\'œuvre n\'est pas un jaillissement inspiré mais le fruit ascétique des « affres du style » et de l\'effacement impersonnel de l\'ego.',
        quote: '« L\'artiste doit être dans son œuvre comme Dieu dans la création, invisible et tout-puissant ; qu\'on le sente partout, mais qu\'on ne le voie pas. » (Lettre à Mlle Leroyer de Chantepie, 1857)',
        bridges: 'Double lien majeur : 1) Avec Sandoz/Zola sur le labeur acharné de l\'écrivain qui sacrifie sa vie au bureau ; 2) Avec l\'« esprit incandescent » impersonnel de Virginia Woolf (effacer l\'ego blessé devant l\'œuvre).',
        hookExample: 'En développement ou ouverture : « L\'idéal woolfien d\'un esprit incandescent, affranchi de toute plainte personnelle, prolonge l\'exigence d\'impersonnalité formulée par Flaubert : un créateur présent partout par son style, mais visible nulle part par son ego. »',
        trap: 'N\'oppose pas artificiellement Flaubert et Zola : Zola admirait profondément Flaubert (son maître réaliste), même s\'il lui ajoutait l\'ambition scientifique naturaliste.'
      },
      {
        id: 'bk5',
        author: 'Marcel Proust',
        title: 'Le Temps retrouvé (À la recherche du temps perdu)',
        year: '1927',
        category: 'XXe siècle',
        genre: 'Roman & Essai esthétique',
        color: '#CE82FF',
        tags: ['Mémoire involontaire', 'Vraie vie', 'Contre Sainte-Beuve', 'Vocation'],
        summary: 'Dernier tome de La Recherche, où le Narrateur — longtemps persuadé de manquer de talent — connaît une série de réminiscences (les pavés inégaux de la cour de Guermantes, le bruit d\'une cuillère, la serviette empesée) qui lui révèlent enfin sa vocation d\'écrivain. L\'art seul arrache l\'instant à l\'oubli du temps. Dans Contre Sainte-Beuve, Proust démontre aussi qu\'« un livre est le produit d\'un autre moi que celui que nous manifestons dans nos habitudes ».',
        thesis: 'La création est le véritable déchiffrement de la vie : elle révèle l\'essence cachée du monde que l\'habitude quotidienne rend invisible.',
        quote: '« La vraie vie, la vie enfin découverte et éclaircie, la seule vie par conséquent pleinement vécue, c\'est la littérature. »',
        bridges: 'Contre-pied absolu de Platon (Rép. X) : l\'art n\'est plus une copie mensongère éloignée de la vérité, mais l\'instrument suprême de vérité ! Et contre l\'obsession biographique, dialogue magnifique avec Woolf (l\'esprit créateur transcende le moi social).',
        hookExample: 'En ouverture de conclusion : « Si Platon reléguait l\'artiste au troisième rang de la vérité, le XXe siècle renverse radicalement ce verdict : avec Proust, dans Le Temps retrouvé, la création devient l\'accès privilégié à "la vraie vie, enfin découverte et éclaircie". »',
        trap: 'Ne résume pas Proust à la seule madeleine ! Cite précisément Le Temps retrouvé et la distinction entre « moi social » et « moi profond » (Contre Sainte-Beuve).'
      },
      {
        id: 'bk6',
        author: 'Emmanuel Kant',
        title: 'Critique de la faculté de juger (§ 46–50)',
        year: '1790',
        category: 'Philosophie & Essais',
        genre: 'Philosophie critique',
        color: '#FF9600',
        tags: ['Génie', 'Règles de l\'art', 'Originalité', 'Talent naturel'],
        summary: 'Dans la troisième Critique, Kant offre la définition philosophique la plus célèbre du génie : « Le génie est le talent (don naturel) qui donne ses règles à l\'art. » L\'originalité du génie est exemplaire — elle ne se réduit pas à l\'application mécanique de recettes apprises, et le créateur lui-même ne peut pas décrire scientifiquement comment il a trouvé ses idées. Pourtant, Kant précise aussitôt que le génie sans le goût et sans discipline scolaire ne produit que des « absurdités originales ».',
        thesis: 'L\'arcane créateur unit un don naturel irréductible aux règles préexistantes (le génie) et une discipline formelle maîtrisée (le goût).',
        quote: '« Les beaux-arts sont nécessairement des arts du génie. […] Le génie est la disposition innée de l\'esprit par laquelle la nature donne ses règles à l\'art. » (§ 46)',
        bridges: 'Synthèse philosophique royale entre Platon (l\'Ion : le créateur ne peut pas enseigner sa recette par simple méthode) et Zola/Woolf (le génie brut sans discipline ni goût échoue, tel Claude Lantier dans ses moments de délire).',
        hookExample: 'En cœur de dissertation (X-ENS / Mines) : « Kant éclaire dans la Critique de la faculté de juger cette énigme déjà posée par l\'Ion : si le poète ne peut dicter sa règle comme un artisan, ce n\'est pas qu\'il soit nul, mais parce que le génie invente la règle en créant l\'œuvre. »',
        trap: 'Ne fais pas de Kant un défenseur du délire irrationnel : au § 47–50, il rappelle que le génie a besoin d\'école, de travail et du « goût » pour discipliner son imagination.'
      },
      {
        id: 'bk7',
        author: 'Friedrich Nietzsche',
        title: 'Humain, trop humain (§ 155–163) & La Naissance de la tragédie',
        year: '1872 / 1878',
        category: 'Philosophie & Essais',
        genre: 'Philosophie esthétique',
        color: '#B71C1C',
        tags: ['Démystification du génie', 'Artisanat', 'Apollinien/Dionysiaque'],
        summary: 'Dans La Naissance de la tragédie (1872), Nietzsche pense l\'art comme tension féconde entre l\'ivresse dionysiaque (pulsion, chaos) et la mesure apollinienne (forme, lumière). Plus tard, dans Humain, trop humain (1878), il démolit férocement le « culte du génie » : croire au miracle inspiré arrange la vanité du public (qui se sent ainsi dispensé de rivaliser !). En réalité, tout grand créateur — Beethoven, Goethe — procède comme un artisan acharné qui trie, rature et rejette cent esquisses médiocres.',
        thesis: 'Le « mystère divin du génie » est une superstition flatteuse qui masque le labeur impitoyable, la sélection et la discipline de l\'artisan.',
        quote: '« Ne parlez pas de dons, de talents innés ! […] Ils eurent tous cette sérieuse conscience d\'artisan qui commence par apprendre à former parfaitement les parties avant d\'oser un grand ensemble. » (Humain, trop humain, § 163)',
        bridges: 'Arme absolue pour confronter l\'Ion (démystification de l\'inspiration miraculeuse) et L\'Œuvre (justification de Sandoz contre la mythologie fatale du génie chez Claude !).',
        hookExample: 'En transition dialectique : « Comme le démasquera Nietzsche dans Humain, trop humain, la croyance au miracle inspiré profite surtout à la paresse du spectateur : elle cache les milliers de ratures d\'un travail d\'artisan, précisément ce que Sandoz défend face aux mirages de Claude. »',
        trap: 'Distingue bien le premier Nietzsche (La Naissance de la tragédie, 1872) et le Nietzsche démystificateur d\'Humain, trop humain (1878).'
      },
      {
        id: 'bk8',
        author: 'Paul Valéry',
        title: 'Variété & Introduction à la méthode de Léonard de Vinci',
        year: '1895 / 1924',
        category: 'XXe siècle',
        genre: 'Essais poétiques',
        color: '#D81B60',
        tags: ['Lucidité', 'Premier vers', 'Travail', 'Anti-transe'],
        summary: 'Poète et théoricien rigoureux, Valéry refuse frontalement le folklore de la transe poétique hérité de Platon et des romantiques. Si les dieux offrent parfois gratuitement un « premier vers », toute la dignité de l\'artiste consiste à forger patiemment le second grâce à son intelligence critique. Il compare le créateur à un ingénieur ou à Léonard de Vinci, affirmant que « l\'enthousiasme n\'est pas un état d\'âme d\'écrivain ».',
        thesis: 'La création authentique est une conquête de la lucidité et du métier, jamais une abdication de la raison.',
        quote: '« Les dieux, gracieusement, nous donnent pour rien tel premier vers ; mais c\'est à nous de façonner le second […] L\'enthousiasme n\'est pas un état d\'âme d\'écrivain. »',
        bridges: 'Contre-exemple idéal face à Platon (Ion) : Valéry prouve qu\'un grand poète revendique précisément la technè et la conscience claire contre l\'état ekphrôn ! Rejoint Sandoz (« Allons travailler »).',
        hookExample: 'En accroche ou réfutation : « Contre le poète "hors de sa raison" décrit par Socrate dans l\'Ion, Paul Valéry tranche sans appel : "l\'enthousiasme n\'est pas un état d\'âme d\'écrivain". »',
        trap: 'Ne fais pas croire que Valéry nie toute trouvaille spontanée : il reconnaît le don du « premier vers », mais affirme que le chef-d\'œuvre commence au second.'
      },
      {
        id: 'bk9',
        author: 'Oscar Wilde',
        title: 'Le Portrait de Dorian Gray & La Décadence du mensonge',
        year: '1890–1891',
        category: 'XIXe siècle',
        genre: 'Roman & Dialogue esthétique',
        color: '#CE82FF',
        tags: ['Art pour l\'art', 'Miroir inversé', 'Beauté & Morale'],
        summary: 'Le peintre Basil Hallward met tant de son âme dans le portrait du beau Dorian Gray qu\'il craint d\'avoir livré son secret le plus intime. Dorian fait le vœu faustien de rester éternellement jeune tandis que le tableau portera la marque de ses vices et du temps. En préface, Wilde proclame l\'autonomie absolue de l\'art (« Il n\'existe pas de livre moral ou immoral ») et renverse Platon dans La Décadence du mensonge : « La vie imite l\'art bien plus que l\'art n\'imite la vie. »',
        thesis: 'L\'œuvre échappe à son créateur, révèle la vérité cachée mieux que le réel apparent et revendique une autonomie radicale face à la morale bourgeoise.',
        quote: '« La vie imite l\'art bien plus que l\'art n\'imite la vie. » / « Tout art est parfaitement inutile. »',
        bridges: 'Double renversement génial : 1) Inverse la mimèsis platonicienne (c\'est la vie qui copie l\'art !) ; 2) Dialogue avec Zola (le tableau vivant qui absorbe la vie réelle et devient une idole mortelle, comme la Femme peinte de Claude).',
        hookExample: 'En ouverture : « À la crainte platonicienne d\'une imitation trompeuse, Oscar Wilde oppose un paradoxe vertigineux : "la vie imite l\'art bien plus que l\'art n\'imite la vie" — signe que les formes créées façonnent notre perception même du réel. »',
        trap: 'La formule « Tout art est parfaitement inutile » ne signifie pas que l\'art ne vaut rien, mais qu\'il n\'est pas un outil utilitaire ou moralisateur (réponse directe à la demande d\'« utilité » de Platon en Rép. X, 607d !).'
      },
      {
        id: 'bk10',
        author: 'Mary Shelley',
        title: 'Frankenstein ou le Prométhée moderne',
        year: '1818',
        category: 'XIXe siècle',
        genre: 'Roman gothique & philosophique',
        color: '#E53935',
        tags: ['Hybris', 'Démiurge', 'Créature rebelle', 'Responsabilité'],
        summary: 'Écrit par une jeune femme de dix-neuf ans, ce mythe moderne raconte comment le savant Victor Frankenstein s\'enferme dans son laboratoire pour enfanter un être vivant à partir de matière morte, rivalisant avec Dieu. Mais horrifié par la laideur de sa créature dès l\'instant où elle ouvre les yeux, il l\'abandonne : rejetée par les hommes, la créature devient monstrueuse et détruit son créateur.',
        thesis: 'Créer dans la solitude mégalomane et refuser la responsabilité envers son œuvre retourne le rêve démiurgique en tragédie.',
        quote: '« Tu es mon créateur, mais je suis ton maître : obéis ! »',
        bridges: 'Double pont extraordinaire : 1) Avec Claude Lantier (Zola : « Faire des hommes, la seule façon d\'être Dieu ! », même solitude obsessionnelle et même écrasement par la créature) ; 2) Avec Virginia Woolf (prouesse d\'une femme créatrice de 19 ans forgeant un mythe universel malgré les préjugés de son époque).',
        hookExample: 'En accroche d\'introduction : « Lorsque la créature de Mary Shelley lance à Victor Frankenstein : "Tu es mon créateur, mais je suis ton maître", elle met à nu le vertige secret de toute création : l\'œuvre enfantée peut échapper à son auteur jusqu\'à le dévorer. »',
        trap: 'Ne jamais appeler le monstre « Frankenstein » ! Frankenstein est le nom du CRÉATEUR (Victor Frankenstein), pas de la créature sans nom.'
      },
      {
        id: 'bk11',
        author: 'Pierre Bourdieu',
        title: 'Les Règles de l\'art',
        year: '1992',
        category: 'Philosophie & Essais',
        genre: 'Sociologie de la littérature',
        color: '#1CB0F6',
        tags: ['Champ littéraire', 'Autonomie', 'Capital', 'Illusion charismatique'],
        summary: 'En analysant L\'Éducation sentimentale de Flaubert et le XIXe siècle français (Baudelaire, Zola, Manet), le sociologue Pierre Bourdieu montre comment s\'est constitué un « champ littéraire et artistique » autonome, pris entre deux pôles : le pôle commercial à succès immédiat et le pôle de l\'avant-garde pure (qui gagne en prestige symbolique ce qu\'il perd en argent). Il déconstruit l\'« idéologie charismatique » du créateur incréé pour mettre au jour les conditions sociales et économiques de toute création.',
        thesis: 'Le « créateur pur » hors du monde social est une illusion : toute œuvre naît dans un champ structuré par des luttes de légitimité, des institutions et des capitaux.',
        quote: '« L\'idéologie charismatique du créateur incréé dissimule les conditions sociales de possibilité de l\'œuvre. »',
        bridges: 'Clé sociologique parfaite pour relier Zola (l\'opposition Fagerolles/Naudet [pôle commercial] vs Claude [pôle avant-garde] dans L\'Œuvre) et Virginia Woolf (l\'exclusion des femmes hors du champ universitaire et éditorial dans Un lieu à soi) !',
        hookExample: 'En analyse transversale : « Ce que Pierre Bourdieu nommera dans Les Règles de l\'art la tension entre capital économique et capital symbolique se lit déjà à livre ouvert chez Zola, dans l\'opposition entre le spéculateur Naudet et le puriste sacrifié Claude Lantier. »',
        trap: 'Ne transforme pas la copie en cours de sociologie pure : utilise Bourdieu en quelques lignes pour éclairer Zola et Woolf.'
      },
      {
        id: 'bk12',
        author: 'Simone de Beauvoir',
        title: 'Le Deuxième Sexe',
        year: '1949',
        category: 'Philosophie & Essais',
        genre: 'Essai philosophique',
        color: '#CE82FF',
        tags: ['Immanence vs Transcendance', 'Émancipation', 'Filiation Woolf'],
        summary: 'Prolongeant explicitement les intuitions de Virginia Woolf vingt ans après Un lieu à soi, Simone de Beauvoir analyse la condition historique de la femme, assignée à l\'immanence (tâches répétitives du foyer) tandis que l\'homme accède à la transcendance (projets, art, histoire). Elle consacre de superbes pages aux créatrices, montrant que pour créer librement il faut d\'abord conquérir son autonomie matérielle et cesser d\'être enfermée dans le rôle de « l\'Autre » ou de la muse passive.',
        thesis: 'On ne naît pas créateur ou muse par nature : la liberté créatrice suppose d\'arracher les femmes à l\'immanence domestique vers la transcendance du projet.',
        quote: '« On ne naît pas femme : on le devient. […] Pour créer, il faut d\'abord se poser en sujet libre. »',
        bridges: 'Prolongement naturel d\'Un lieu à soi de Woolf (Judith Shakespeare, les 500 £, la critique de la femme-miroir) et éclairage critique sur Christine dans L\'Œuvre de Zola (enfermée dans le rôle de modèle/muse face à Claude).',
        hookExample: 'En ouverture de conclusion : « Vingt ans après l\'appel final d\'Un lieu à soi, Simone de Beauvoir confirme dans Le Deuxième Sexe que l\'accès à la transcendance créatrice demeure indissociable de l\'émancipation concrète des femmes. »',
        trap: 'Ne confonds pas l\'esthétique nuancée et ironique de Woolf (esprit androgyne) avec l\'existentialisme systématique de Beauvoir : montre bien la filiation sans les amalgamer.'
      },
      {
        id: 'bk13',
        author: 'Roland Barthes',
        title: 'La Mort de l\'auteur (in Le Bruissement de la langue)',
        year: '1968',
        category: 'XXe siècle',
        genre: 'Critique littéraire',
        color: '#0099E5',
        tags: ['Auteur', 'Lecteur', 'Intertextualité', 'Écriture'],
        summary: 'Dans cet essai bref et retentissant, Roland Barthes s\'attaque à la figure sacralisée de l\'« Auteur-Dieu » qui détiendrait seul le sens secret et unique de son œuvre. Un texte n\'est pas le message privé d\'une biographie, mais « un tissu de citations » issu de mille foyers culturels. C\'est le lecteur — lieu où se rassemblent tous les fils du texte — qui accomplit véritablement la création : « la naissance du lecteur doit se payer de la mort de l\'Auteur ».',
        thesis: 'L\'arcane du sens ne repose plus dans la seule intention biographique du créateur, mais dans la co-création active du lecteur.',
        quote: '« Un texte est fait d\'écritures multiples […] la naissance du lecteur doit se payer de la mort de l\'Auteur. »',
        bridges: 'Renversement vertigineux de toute la tradition : là où Ion faisait du poète un simple canal du dieu et où Claude se rêvait Auteur-Dieu, Barthes déplace l\'arcane créateur vers la réception (à confronter avec la foule aveugle de Zola et les lectrices solidaires de Woolf !).',
        hookExample: 'En ouverture : « L\'énigme de l\'origine créatrice ne cesse de se déplacer : si Platon la situe dans le dieu et Zola dans la lutte solitaire du peintre, Roland Barthes proclamera au XXe siècle que "la naissance du lecteur doit se payer de la mort de l\'Auteur". »',
        trap: '« Mort de l\'auteur » ne signifie pas que personne n\'a écrit le livre, mais que la biographie de l\'auteur ne verrouille pas l\'interprétation de l\'œuvre.'
      },
      {
        id: 'bk14',
        author: 'Walter Benjamin',
        title: 'L\'Œuvre d\'art à l\'époque de sa reproductibilité technique',
        year: '1935–1936',
        category: 'Philosophie & Essais',
        genre: 'Philosophie esthétique & politique',
        color: '#FF9600',
        tags: ['Aura', 'Technique', 'Photographie', 'Démocratisation'],
        summary: 'À l\'ère de la photographie et du cinéma, Walter Benjamin observe la mutation historique de la création : la reproduction mécanique détruit l\'« aura » de l\'œuvre — son « ici et maintenant » unique et quasi sacré, hérité du rituel religieux. Cette perte d\'aura n\'est pas seulement une nostalgie : elle arrache l\'art au culte élitiste pour lui ouvrir une fonction démocratique et politique inédite.',
        thesis: 'Les techniques modernes brisent l\'aura sacrée et solitaire de l\'œuvre unique, transformant radicalement le rapport entre création, technique et public.',
        quote: '« Ce qui dépérit à l\'époque de la reproductibilité technique de l\'œuvre d\'art, c\'est son aura. »',
        bridges: 'Formidable pont contemporain : éclaire le passage du sacré antique (Ion) à l\'art industriel et marchand chez Zola (le marché de Naudet), et permet une ouverture brillante sur l\'IA et la création numérique aujourd\'hui !',
        hookExample: 'En ouverture de conclusion : « À l\'heure des algorithmes génératifs, la perte de l\'"aura" diagnostiquée par Walter Benjamin dès 1935 réactualise l\'interrogation platonicienne : que reste-t-il des arcanes humains de la création lorsque la technique reproduit à l\'infini ? »',
        trap: 'N\'interprète pas Benjamin comme un simple technophobe nostalgique : son analyse est dialectique (perte de l\'aura cultuelle MAIS émancipation démocratique possible).'
      },
      {
        id: 'bk15',
        author: 'Ovide',
        title: 'Les Métamorphoses (Pygmalion, Dédale, Orphée, Arachné)',
        year: 'Vers 8 ap. J.-C.',
        category: 'Antiquité',
        genre: 'Épopée mythologique',
        color: '#1CB0F6',
        tags: ['Pygmalion', 'Orphée', 'Arachné', 'Mythes de la création'],
        summary: 'Véritable encyclopédie mythologique des arcanes de la création : Pygmalion sculpte une statue d\'ivoire si parfaite qu\'il en tombe amoureux et que Vénus lui donne vie ; Dédale invente le labyrinthe et des ailes qui causent la chute d\'Icare ; Orphée charme les Enfers par sa lyre mais perd Eurydice en se retournant ; Arachné défie Athéna par sa tapisserie parfaite et est changée en araignée pour son orgueil.',
        thesis: 'Les mythes fondateurs montrent l\'ambivalence éternelle du geste créateur : désir d\'animer la matière (Pygmalion), puissance magique fragile (Orphée) et châtiment de l\'hybris (Arachné, Icare).',
        quote: '« L\'art est si grand qu\'il se dissimule lui-même » (Ars adeo latet arte sua — Livre X, Pygmalion).',
        bridges: 'Pygmalion est le miroir inversé exact de Claude Lantier chez Zola : là où la statue de Pygmalion s\'anime par grâce divine, la Femme peinte de Claude reste une idole de peinture qui tue la femme réelle (Christine) !',
        hookExample: 'En accroche d\'introduction : « Dans Les Métamorphoses d\'Ovide, le sculpteur Pygmalion voit sa statue d\'ivoire s\'éveiller à la vie ; huit siècles plus tard, Claude Lantier dans L\'Œuvre de Zola rejoue ce mythe à rebours, sacrifiant la femme de chair à une toile inachevée. »',
        trap: 'Cite précisément l\'épisode (Pygmalion, livre X ; Arachné, livre VI) sans mélanger les mythes !'
      },
      {
        id: 'bk16',
        author: 'Rainer Maria Rilke',
        title: 'Lettres à un jeune poète',
        year: '1903–1908 (pub. 1929)',
        category: 'XXe siècle',
        genre: 'Correspondance poétique',
        color: '#D81B60',
        tags: ['Nécessité intérieure', 'Solitude', 'Patience', 'Vocation'],
        summary: 'Dans dix lettres lumineuses adressées à un jeune officier qui lui demande si ses poèmes sont bons, Rilke l\'invite à cesser de quêter l\'approbation extérieure et à s\'interroger dans le silence le plus profond de la nuit : « Dois-je écrire ? » Si la réponse est un « il le faut » vital — si l\'on mourrait d\'être privé d\'écrire —, alors toute l\'existence doit être bâtie dans la patience et la solitude féconde autour de cette nécessité.',
        thesis: 'Une œuvre véritable naît d\'une nécessité intérieure irrépressible et d\'une patience mûrie dans la solitude, loin de la vanité mondaine.',
        quote: '« Une œuvre d\'art est bonne quand elle est née d\'une nécessité. […] Demandez-vous dans l\'heure la plus silencieuse de votre nuit : dois-je écrire ? » (Lettre 1)',
        bridges: 'Éclaire la différence entre la vanité mondaine d\'Ion ou de Fagerolles (qui créent pour les applaudissements) et la vocation vitale, tragique chez Claude ou persévérante chez Sandoz et Jane Austen (Woolf).',
        hookExample: 'En accroche ou transition : « "Une œuvre d\'art est bonne quand elle est née d\'une nécessité", écrivait Rilke au jeune Kappus en 1903 : c\'est précisément cette nécessité intérieure qui sépare l\'authentique créateur de l\'habile opportuniste comme Fagerolles. »',
        trap: 'Ne réduis pas la solitude rilkéenne à un isolement misanthrope : elle est recueillement fertile, proche de la chambre fermée à clé de Woolf (publiée la même année 1929 !).'
      },
      {
        id: 'bk17',
        author: 'Victor Hugo',
        title: 'Préface de Cromwell & Fonction du poète (Les Rayons et les Ombres)',
        year: '1827 / 1840',
        category: 'XIXe siècle',
        genre: 'Manifeste romantique & Poésie',
        color: '#E53935',
        tags: ['Poète-mage', 'Grotesque & Sublime', 'Liberté', 'Cité'],
        summary: 'Dans la Préface de Cromwell (1827), Hugo fait exploser les règles classiques au nom de la vérité totale de la nature, mêlant le grotesque et le sublime. Dans Fonction du poète (1840), il répond au bannissement platonicien en érigeant le poète en « mage », phare et guide moral des peuples qui « dans les jours impies, prépare des jours meilleurs ».',
        thesis: 'Loin d\'être un imitateur nuisible à chasser de la Cité, le créateur romantique est un éclaireur civique dont la liberté formelle révèle le réel dans toute sa richesse.',
        quote: '« Peuples ! écoutez le poète ! / Écoutez le rêveur sacré ! / Dans votre nuit, sans lui complète, / Lui seul a le front éclairé. »',
        bridges: 'Contre-modèle flamboyant à Platon (La République X bannit le poète de la Cité ; Hugo lui confie la Cité !) et héritage romantique dont Zola s\'efforce de se guérir dans L\'Œuvre (la génération « romantique » malade d\'absolu).',
        hookExample: 'En mise en perspective : « Là où Platon écarte Homère du gouvernement de la Cité idéale, le romantisme de Victor Hugo sacralise au contraire le "rêveur sacré" comme guide des peuples — double excès que Zola et Woolf ramènent à une mesure terrestre. »',
        trap: 'N\'oublie pas que dans L\'Œuvre (Ch. XII), Sandoz critique justement l\'empoisonnement romantique de sa génération !'
      },
      {
        id: 'bk18',
        author: 'Stefan Zweig',
        title: 'Le Mystère de la création artistique',
        year: '1938',
        category: 'XXe siècle',
        genre: 'Conférence & Essai',
        color: '#B71C1C',
        tags: ['Brouillons', 'Ratures', 'Manuscrits', 'Laboratoire secret'],
        summary: 'Grand collectionneur de manuscrits autographes (Beethoven, Balzac, Mozart, Goethe), Stefan Zweig scrute les ratures, corrections et cahiers d\'esquisses pour percer les coulisses concrètes du chef-d\'œuvre. Il montre que l\'œuvre achevée dissimule son combat : en lisant les carnets tourmentés de Beethoven — pleins de biffures rageuses —, on découvre que l\'arcane créateur est un chantier dramatique de métamorphoses successives.',
        thesis: 'Le manuscrit raturé est la fenêtre la plus fidèle sur les arcanes de la création : il révèle la sueur, les impasses et la patience cachées derrière l\'évidence finale du chef-d\'œuvre.',
        quote: '« Rien ne nous rapproche davantage du mystère de la création que d\'observer l\'artiste au travail, à travers les hésitations et les ratures de son manuscrit. »',
        bridges: 'Résonance directe avec le titre même du thème 2026-2027 (« Les arcanes de la création ») ! Dialogue avec l\'atelier encombré d\'esquisses de Claude/Sandoz chez Zola et les feuillets cachés sous le buvard de Jane Austen chez Woolf.',
        hookExample: 'En accroche d\'introduction : « Dans sa conférence sur Le Mystère de la création artistique, Stefan Zweig observe que les ratures fiévreuses d\'un manuscrit de Beethoven nous renseignent mieux sur le génie que la partition imprimée : l\'œuvre finie efface toujours les arcanes de sa genèse. »',
        trap: 'Zweig n\'oppose pas Mozart (facilité apparente) et Beethoven (combat) de façon simpliste : il montre que chaque créateur possède son propre atelier secret.'
      }
    ],

    // -------------------------------------------------------------------------
    // QUIZ CULTURE GÉNÉRALE (16 QUESTIONS JOUABLES DANS LE LECTEUR DUOLINGO)
    // -------------------------------------------------------------------------
    cultureQuiz: [
      {
        type: 'mcq',
        prompt: 'Dans Le Chef-d\'œuvre inconnu de Balzac (1831), quel détail miraculeux subsiste seul dans la « muraille de peinture » de Frenhofer ?',
        options: ['Un œil bleu', 'Un pied nu vivant', 'Une main tenant une fleur', 'Un sourire intact'],
        answer: 1,
        explain: 'Seul « un pied délicieux, un pied vivant » sort du chaos de couleurs : preuve tragique du génie de Frenhofer noyé dans l\'excès de retouches.'
      },
      {
        type: 'mcq',
        prompt: 'Comment Aristote répond-il dans la Poétique à l\'accusation platonicienne selon laquelle la tragédie corrompt les passions ?',
        options: ['Il interdit aussi le théâtre', 'Par la catharsis : la tragédie purifie la terreur et la pitié au lieu de nous y asservir', 'En disant que seul le rire est bon', 'En niant que l\'homme aime imiter'],
        answer: 1,
        explain: 'Aristote réhabilite la mimèsis (source de connaissance) et la tragédie grâce à la catharsis (purgation des passions).'
      },
      {
        type: 'mcq',
        prompt: 'Quelle formule célèbre d\'Emmanuel Kant (Critique de la faculté de juger, § 46) définit le génie ?',
        options: ['« Le génie est une longue patience »', '« Le génie est le talent qui donne ses règles à l\'art »', '« Le génie est un dieu caché »', '« Le génie n\'existe pas »'],
        answer: 1,
        explain: 'Chez Kant, par le génie « la nature donne ses règles à l\'art », tout en ayant besoin du goût et de la discipline pour éviter les absurdités originales.'
      },
      {
        type: 'mcq',
        prompt: 'Dans Humain, trop humain (§ 163), pourquoi Nietzsche attaque-t-il le culte romantique du « génie inspiré » ?',
        options: ['Parce qu\'il préfère la censure platonicienne', 'Parce que croire au miracle dispense la vanité du public de rivaliser et cache le labeur impitoyable d\'artisan des grands créateurs', 'Parce qu\'il déteste la musique de Beethoven', 'Parce que seul Dieu crée'],
        answer: 1,
        explain: 'Nietzsche démystifie le miracle pour réhabiliter la « sérieuse conscience d\'artisan » (ratures, essais, sélection) — en écho direct avec Sandoz !'
      },
      {
        type: 'mcq',
        prompt: 'Quel poète et essayiste déclare : « Les dieux, gracieusement, nous donnent pour rien tel premier vers ; mais c\'est à nous de façonner le second » ?',
        options: ['Victor Hugo', 'Paul Valéry', 'Charles Baudelaire', 'Rainer Maria Rilke'],
        answer: 1,
        explain: 'Paul Valéry (Variété) affirme aussi que « l\'enthousiasme n\'est pas un état d\'âme d\'écrivain », contre le Platon de l\'Ion.'
      },
      {
        type: 'mcq',
        prompt: 'Quel est le paradoxe célèbre d\'Oscar Wilde (La Décadence du mensonge) qui renverse la théorie platonicienne de la mimèsis ?',
        options: ['« L\'art est le reflet du troisième rang »', '« La vie imite l\'art bien plus que l\'art n\'imite la vie »', '« L\'art doit servir la politique »', '« Le beau est l\'utile »'],
        answer: 1,
        explain: 'Wilde inverse Platon : ce sont les œuvres qui nous apprennent à voir les brouillards de Londres ou nos propres passions !'
      },
      {
        type: 'mcq',
        prompt: 'Chez Gustave Flaubert (Correspondance), à quoi compare-t-il la présence idéale de l\'auteur dans son œuvre ?',
        options: ['À un rhapsode criant sur une estrade', 'À Dieu dans l\'univers : présent partout, et visible nulle part', 'À un journaliste militant', 'À un miroir brisé'],
        answer: 1,
        explain: 'Idéal d\'impersonnalité absolue, qui dialogue magnifiquement avec l\'« esprit incandescent » de Virginia Woolf.'
      },
      {
        type: 'mcq',
        prompt: 'Dans Le Temps retrouvé, quelle affirmation radicale Marcel Proust oppose-t-il implicitement au mépris platonicien de la fiction ?',
        options: ['La littérature est un divertissement mineur', '« La vraie vie, la vie enfin découverte et éclaircie […] c\'est la littérature »', 'L\'art ment toujours trois fois', 'Seule la science atteint le réel'],
        answer: 1,
        explain: 'Pour Proust, loin d\'éloigner du vrai, la création révèle l\'essence de la vie que l\'habitude nous masque.'
      },
      {
        type: 'mcq',
        prompt: 'Quel mythe des Métamorphoses d\'Ovide constitue l\'exact miroir inversé de la tragédie de Claude Lantier dans L\'Œuvre ?',
        options: ['Narcisse', 'Pygmalion (dont la statue d\'ivoire s\'éveille à la vie, alors que la toile de Claude tue la femme vivante)', 'Midas', 'Sisyphe'],
        answer: 1,
        explain: 'Chez Ovide, l\'art devient vie (Galatée s\'anime) ; chez Zola, la Femme peinte vampire dévore Christine et accule Claude au suicide.'
      },
      {
        type: 'mcq',
        prompt: 'Quel concept Walter Benjamin (1935) voit-il dépérir à l\'époque de la reproductibilité technique (photographie, cinéma) ?',
        options: ['La catharsis', 'L\'aura (l\'unicité singulière et quasi sacrée de l\'œuvre)', 'La technè', 'L\'androgynie'],
        answer: 1,
        explain: 'La reproductibilité technique brise l\'aura rituelle unique, ouvrant une mutation démocratique et industrielle de l\'art.'
      },
      {
        type: 'mcq',
        prompt: 'Dans Les Règles de l\'art (1992), quel sociologue analyse l\'autonomisation du « champ littéraire et artistique » face au marché ?',
        options: ['Roland Barthes', 'Pierre Bourdieu', 'Michel Foucault', 'Émile Durkheim'],
        answer: 1,
        explain: 'Bourdieu éclaire brillamment les luttes entre pôle commercial (Naudet/Fagerolles) et avant-garde (Claude) chez Zola.'
      },
      {
        type: 'mcq',
        prompt: 'Quelle formule célèbre conclut l\'essai de Roland Barthes (1968) contre la tyrannie biographique de l\'Auteur-Dieu ?',
        options: ['« Il faut tuer les critiques »', '« La naissance du lecteur doit se payer de la mort de l\'Auteur »', '« L\'auteur est un dieu caché »', '« L\'œuvre s\'explique par la vie de l\'écrivain »'],
        answer: 1,
        explain: 'Barthes déplace l\'arcane du sens de l\'intention biographique unique vers la lecture plurielle du texte.'
      },
      {
        type: 'mcq',
        prompt: 'Dans Frankenstein (1818) de Mary Shelley, quelle erreur factuelle faut-il absolument éviter en copie ?',
        options: ['Citer le sous-titre Le Prométhée moderne', 'Appeler la créature « Frankenstein » (Frankenstein est le nom du savant créateur Victor !)', 'Dire que Mary Shelley avait 19 ans', 'Rapprocher l\'hybris de Victor de celle de Claude'],
        answer: 1,
        explain: 'Piège classique de culture générale : Victor Frankenstein est le créateur, la créature n\'a pas de nom.'
      },
      {
        type: 'mcq',
        prompt: 'Quelle question essentielle Rainer Maria Rilke conseille-t-il au jeune poète de se poser dans le silence de la nuit ?',
        options: ['« Mon livre va-t-il se vendre ? »', '« Dois-je écrire ? » (l\'œuvre authentique naît d\'une nécessité intérieure irrépressible)', '« Ai-je suivi les règles classiques ? »', '« Qui puis-je imiter ? »'],
        answer: 1,
        explain: 'La nécessité vitale intérieure distingue l\'artiste authentique du courtisan du succès.'
      },
      {
        type: 'mcq',
        prompt: 'Comment Charles Baudelaire définit-il la « modernité » dans Le Peintre de la vie moderne (1863) ?',
        options: ['Le rejet complet de toute beauté éternelle', '« Le transitoire, le fugitif, le contingent », moitié de l\'art inséparable de l\'éternel et de l\'immuable', 'L\'imitation stricte des statues grecques', 'La photographie industrielle'],
        answer: 1,
        explain: 'Double polarité baudelairienne : extraire la beauté éternelle au cœur même du présent fugitif.'
      },
      {
        type: 'mcq',
        prompt: 'Quel écrivain autrichien scrute les manuscrits et ratures de Beethoven et Balzac dans Le Mystère de la création artistique (1938) ?',
        options: ['Franz Kafka', 'Stefan Zweig', 'Thomas Mann', 'Robert Musil'],
        answer: 1,
        explain: 'Stefan Zweig montre que les brouillons raturés constituent le véritable laboratoire secret des arcanes créateurs.'
      }
    ],

    // -------------------------------------------------------------------------
    // SIMULATEUR DE KHÔLLE / ORAL CPGE (18 SUJETS VARIÉS AVEC PISTES DE PLAN)
    // -------------------------------------------------------------------------
    kholleSubjects: [
      { id: 'kh1', type: 'Sujet de réflexion', bank: 'X-ENS / Oral', prompt: '« Créer, est-ce révéler un secret ou fabriquer une illusion ? »', guide: ['I. L\'art comme illusion trompeuse et miroir d\'apparences (Platon Rép. X ; le spectacle vénal d\'Ion ; la peinture mondaine de Fagerolles).', 'II. L\'œuvre comme dévoilement d\'une vérité plus profonde que l\'apparence (le combat acharné de Claude ; l\'archive cachée des vies obscures chez Woolf ; Proust).', 'III. La création véritable assume la fiction comme médiation lucide pour rendre visible l\'invisible (Sandoz, Mary Carmichael, Aristote).'] },
      { id: 'kh2', type: 'Citation à discuter', bank: 'Centrale / Oral', prompt: '« L\'enthousiasme n\'est pas un état d\'âme d\'écrivain. » (Paul Valéry) — Qu\'en pensez-vous à la lumière du programme ?', guide: ['I. L\'illusion dangereuse de l\'enthousiasme passif : la perte de raison (Ion) et l\'exaltation stérile qui mène à la paralysie (Claude).', 'II. La nécessité de la discipline, de la lucidité et du métier (Sandoz « Allons travailler », l\'artisan de Rép. X, l\'esprit incandescent sans colère de Woolf).', 'III. Pourtant, la technique sans élan ni flamme ne fait qu\'un habile copiste (Fagerolles) : la grande création unit impulsion initiale et maîtrise consciente.'] },
      { id: 'kh3', type: 'Sujet de réflexion', bank: 'Mines-Ponts / Oral', prompt: 'Le créateur peut-il se passer de la solitude ?', guide: ['I. La solitude comme sanctuaire indispensable (la chambre fermée à clé de Woolf, le recueillement de l\'atelier loin de la foule hilare du Salon chez Zola).', 'II. Les périls mortels de l\'isolement absolu (la folie solitaire de Claude face à sa toile, l\'absence de dialogue rationnel d\'Ion).', 'III. La création féconde articule retrait personnel et communauté invisible (« pensée en commun » chez Woolf, les jeudis de la bande chez Zola, le dialogue philosophique chez Platon).'] },
      { id: 'kh4', type: 'Extrait d\'œuvre', bank: 'Khôlle MPSI', prompt: 'Commenter : « Moi, quand il s\'agit de cette sacrée peinture, j\'égorgerais père et mère. » (Zola, L\'Œuvre, Ch. I)', guide: ['Situer : lendemain matin de la nuit d\'orage, face à Christine encore troublée.', 'Analyser la violence hyperbolique (« égorgerais ») et l\'adjectif ambivalent « sacrée » (à la fois maudite et religieuse).', 'Mettre en perspective : fanatisme créateur qui sacrifie la vie (Jacques, Christine) vs l\'éthique équilibrée de Sandoz et la critique woolfienne de l\'égoïsme artistique.'] },
      { id: 'kh5', type: 'Extrait d\'œuvre', bank: 'Khôlle MPSI', prompt: 'Commenter : « J\'oserais deviner qu\'Anonyme, qui a écrit tant de poèmes sans les signer, était souvent une femme. » (Woolf, Un lieu à soi, Ch. III)', guide: ['Situer : juste après la tragédie de Judith Shakespeare et le constat du silence des archives.', 'Analyser l\'ironie prudente (« J\'oserais deviner ») et la personnification d\'« Anonyme ».', 'Élargir : l\'effacement social de l\'auteur (Woolf) comparé à l\'effacement métaphysique de l\'auteur humain devant le dieu (Platon, Ion) et au créateur pillé (Claude).'] },
      { id: 'kh6', type: 'Extrait d\'œuvre', bank: 'Khôlle MPSI', prompt: 'Commenter : « On doit plus d\'égards à la vérité qu\'à un homme. » (Platon, La République X, 595c)', guide: ['Situer : ouverture du livre X, aveu de la tendresse d\'enfance de Socrate pour Homère.', 'Montrer la noblesse dramatique du conflit : amour esthétique vs exigence philosophique.', 'Confronter à Zola (fidélité douloureuse de Sandoz qui reconnaît la fêlure de Claude) et à Woolf (refus de la complaisance envers les œuvres médiocres).'] },
      { id: 'kh7', type: 'Sujet de réflexion', bank: 'X-ENS / Oral', prompt: 'L\'argent est-il l\'ennemi ou la condition des arcanes de la création ?', guide: ['I. L\'argent corrupteur : le rire vénal d\'Ion (535e), la spéculation boursière de Naudet et la prostitution esthétique de Fagerolles (Zola).', 'II. L\'argent libérateur : les 500 £ de la tante Mary Beton et l\'exemple d\'Aphra Behn chez Woolf (condition de la liberté d\'esprit).', 'III. L\'argent doit rester un moyen d\'indépendance, jamais la finalité de l\'œuvre (distinction entre sécurité matérielle et vénalité).'] },
      { id: 'kh8', type: 'Sujet de réflexion', bank: 'Centrale / Oral', prompt: 'Un créateur comprend-il ce qu\'il crée ?', guide: ['I. L\'opacité de l\'acte créateur : le poète hors de sa raison (Ion), la paralysie inexplicable de Claude (Zola), l\'intuition mystérieuse de l\'épiphanie (Woolf).', 'II. L\'exigence de lucidité critique : le savoir de l\'usager/philosophe (Platon), l\'architecture consciente de Sandoz et la critique lucide des formes par Woolf (Ch. IV–V).', 'III. L\'œuvre excède toujours en partie la conscience de son auteur : c\'est précisément cet excès fécond qui la rend vivante pour d\'autres générations.'] },
      { id: 'kh9', type: 'Citation à discuter', bank: 'Mines-Ponts / Oral', prompt: '« Les chefs-d\'œuvre ne naissent pas seuls et solitaires ; ils sont le résultat de longues années de pensée en commun. » (Virginia Woolf)', guide: ['I. Critique du mythe du génie isolé ex nihilo (contre l\'orgueil de Claude, contre le don divin tombé du ciel sur Tynnichos dans l\'Ion).', 'II. Le rôle décisif de la tradition, des précurseurs obscurs (« penser à travers nos mères ») et de l\'émulation collective (la bande chez Sandoz).', 'III. Articulation finale : le collectif prépare le terrain, mais l\'incandescence singulière du créateur demeure irremplaçable pour franchir le pas.'] },
      { id: 'kh10', type: 'Sujet de réflexion', bank: 'CCINP / Oral', prompt: 'L\'échec fait-il partie intégrante de la création ?', guide: ['I. L\'échec comme révélateur tragique des limites (Claude broyé, Mahoudeau devant sa statue effondrée, Judith étouffée, Ion réfuté).', 'II. L\'échec comme étape nécessaire de l\'apprentissage et du renouvellement des formes (les brouillons de Zweig, les « soubresauts » de Mary Carmichael, le doute de Sandoz).', 'III. Savoir survivre à l\'imperfection (« Allons travailler ») sépare la création vivante de la folie destructrice.'] },
      { id: 'kh11', type: 'Sujet de réflexion', bank: 'X-ENS / Oral', prompt: 'La création a-t-elle besoin de détruire pour inventer ?', guide: ['I. Rompre avec les modèles morts : Claude contre les « sauces bitumineuses » de l\'École, Mary Carmichael brisant la « phrase masculine », Platon récusant l\'autorité d\'Homère.', 'II. Le piège de la destruction qui se retourne contre l\'œuvre même (Claude grattant sans cesse sa toile ; Frenhofer brûlant ses tableaux).', 'III. La création la plus féconde hérite pour transformer (Woolf s\'appuyant sur Austen et Behn ; Sandoz bâtissant patiemment une nouvelle tradition).'] },
      { id: 'kh12', type: 'Sujet de réflexion', bank: 'Mines-Ponts / Oral', prompt: 'Peut-on enseigner à créer ?', guide: ['I. Ce qui échappe à l\'école : l\'étincelle divine (Ion), l\'originalité du génie (Kant), l\'audace personnelle qui ne se réduit pas aux recettes académiques (l\'École des Beaux-Arts dans L\'Œuvre).', 'II. Ce qui s\'apprend indispensablement : la technè (Platon), l\'instruction refusée à Judith (Woolf), le métier quotidien de Sandoz.', 'III. L\'éducation ne fabrique pas mécaniquement le génie, mais sans elle (bibliothèques, maîtres, savoir-faire) le génie reste muet.'] },
      { id: 'kh13', type: 'Extrait d\'œuvre', bank: 'Khôlle MPSI', prompt: 'Commenter : « La joie n\'était pas d\'être arrivé là-haut, mais de monter. » (Zola, L\'Œuvre, Ch. VII — Bongrand)', guide: ['Situer : aveu du vieux maître consacré (membre de l\'Institut) devant Claude et Sandoz.', 'Analyser l\'antithèse statique/dynamique (« arrivé » vs « monter ») : la création vaut par le mouvement de conquête, non par la gloire figée.', 'Confronter à la peur du déclin de Bongrand, à l\'orgueil déjà figé d\'Ion couronné, et à l\'élan vers l\'avenir chez Woolf (Ch. VI).'] },
      { id: 'kh14', type: 'Sujet de réflexion', bank: 'Centrale / Oral', prompt: 'La création est-elle un jeu sérieux ou une souffrance nécessaire ?', guide: ['I. Le « jeu » décrié par Platon (paidia en Rép. X, 602b) et la légèreté gracieuse du poète ailé (Ion) ou de l\'ironie joueuse de Woolf.', 'II. Le mythe moderne de la douleur créatrice : l\'enfantement sanglant et la « lutte contre l\'Ange » chez Zola.', 'III. Dépasser le dolorisme romantique : la création exige effort et rigueur sans pour autant sanctifier la souffrance (l\'esprit libre et incandescent de Woolf).'] },
      { id: 'kh15', type: 'Sujet de réflexion', bank: 'X-ENS / Oral', prompt: 'Faut-il s\'oublier soi-même pour créer ?', guide: ['I. Deux formes d\'oubli de soi : la dépossession involontaire (ekphrôn dans l\'Ion) et l\'oubli libérateur de son ego sexué (l\'androgynie et l\'incandescence chez Woolf ; Flaubert).', 'II. L\'engagement entier du sujet : le tempérament singulier chez Zola (« un coin de la création vu à travers un tempérament »), la voix personnelle.', 'III. S\'oublier comme ego mesquin ou vaniteux (Ion, Pr Von X) pour atteindre une présence universelle dans la forme.'] },
      { id: 'kh16', type: 'Sujet d\'actualité CPGE', bank: 'Oral Centrale / X', prompt: 'Les intelligences artificielles génératives abolissent-elles ou déplacent-elles les arcanes de la création ?', guide: ['I. L\'IA comme « miroir tournant » platonicien ultime (Rép. X, 596d) : produire instantanément des apparences sans compréhension ni expérience vécue.', 'II. Mais la création humaine n\'a jamais été coupée des outils et médiations techniques (technè, imprimerie, photographie chez Benjamin).', 'III. L\'arcane humain se déplace vers l\'intention, la responsabilité critique, le vécu corporel (Woolf) et le sens donné par une communauté vivante.'] },
      { id: 'kh17', type: 'Extrait d\'œuvre', bank: 'Khôlle MPSI', prompt: 'Commenter : « Il est fatal pour quiconque écrit de penser à son sexe. » (Woolf, Un lieu à soi, Ch. VI)', guide: ['Situer : juste après la scène du taxi et la citation de Coleridge sur l\'esprit androgyne.', 'Analyser le paradoxe apparent au terme d\'un essai consacré aux femmes écrivains !', 'Résoudre le paradoxe : le combat féministe porte sur les CONDITIONS matérielles afin que l\'œuvre, elle, accède à la liberté universelle sans crispation idéologique.'] },
      { id: 'kh18', type: 'Sujet de réflexion', bank: 'CCINP / Oral', prompt: 'Le public est-il le juge légitime de l\'œuvre d\'art ?', guide: ['I. L\'aveuglement de la foule : les 20 000 spectateurs manipulés par Ion, la foule ignorante flattée par l\'imitateur (Rép. X, 602b), le rire cruel du Salon des Refusés (Zola).', 'II. Pourtant, sans réception (le regard lucide de Bongrand, les lectrices solidaires de Woolf, la « naissance du lecteur » chez Barthes), l\'œuvre s\'asphyxie dans la folie solitaire.', 'III. Distinguer le goût conformiste immédiat (la mode de Fagerolles) du jugement patient des pairs et de la postérité.'] }
    ]
  };
});
