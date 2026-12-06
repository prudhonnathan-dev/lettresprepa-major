// LettresPrépa Major — 10 Exercices de Résumé de Texte CPGE (« Les arcanes de la création »)
// 5 sujets format CCINP (100 mots ±10% [90-110]) + 5 sujets format Centrale-Supélec (200 mots ±10% [180-220])
// Chaque texte inclut : source intégrale argumentative, structure logique, mots-clés, pièges et corrigé calibré exact.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RESUMES_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // 1. CCINP (100 mots ±10%) — Le mythe paresseux de l'inspiration
    // =========================================================================
    {
      id: 'res1',
      concours: 'CCINP',
      difficulty: 'Accessible',
      targetWords: 100,
      tolerancePct: 10,
      recommendedMin: 45,
      title: 'Contre la religion paresseuse de l\'inspiration',
      themeAxis: 'Inspiration vs Travail',
      authorLabel: 'Texte d\'entraînement type CCINP (registre philosophique)',
      enonciation: '3e personne / « nous » inclusif — Ne jamais écrire « l\'auteur affirme que ».',
      sourceText: `Nous aimons croire que les chefs-d'œuvre descendent tout armés d'un ciel mystérieux. Cette croyance flatte secrètement notre paresse. Si le génie relève d'une grâce inexplicable, d'un éclair qui frappe quelques élus sans qu'ils y soient pour rien, alors personne ne saurait nous reprocher de ne pas créer à notre tour. Diviniser l'artiste, c'est se dispenser de l'imiter ; transformer le talent en miracle, c'est s'offrir l'excuse la plus noble qui soit pour rester spectateur.

Pourtant, quiconque pénètre véritablement dans un atelier découvre un spectacle infiniment moins romanesque et bien plus exigeant. Derrière la grâce apparente d'un vers, d'une sonate ou d'une toile achevée, s'entassent des carnets raturés, des esquisses abandonnées, des repentirs douloureux et des années d'exercices ingrats. L'œuvre finie efface volontairement ses propres échafaudages. Parce que le lecteur ou le visiteur ne voit jamais les chutes d'atelier, il prend pour une aisance miraculeuse ce qui fut en réalité une conquête lente sur la résistance de la matière.

Faut-il pour autant réduire la création à une simple recette mécanique, comparable à la fabrication d'un objet industriel ? Ce serait tomber dans l'erreur inverse. Le travail le plus acharné, s'il demeure routinier et docile, ne produit que des copies froides et académiques. Ce que l'on appelle maladroitement l'inspiration n'est pas une voix venue d'ailleurs : c'est l'instant imprévisible où une longue fréquentation d'un métier, soudainement libérée par l'attention, fait jaillir une forme que la volonté seule n'aurait pas calculée.

Ainsi, le secret de la création ne se loge ni dans le miracle pur ni dans l'application servile. Il réside dans cette patience active qui prépare sans garantie l'arrivée de l'imprévu. L'artiste ne commande pas l'étincelle, mais il entretient chaque jour le foyer où elle pourra prendre feu. Renoncer au mythe du don tombé du ciel ne désenchante donc pas l'art : cela lui rend sa dignité proprement humaine, faite de risque, de persévérance et de lucidité.`,
      plan: [
        '§1 : Pourquoi nous chérissons le mythe du génie miraculeux (alibi de notre paresse).',
        '§2 : La réalité cachée de l\'atelier (ratures, exercices, effacement des échafaudages).',
        '§3 : Nuance décisive — le travail routinier ne suffit pas non plus ; redéfinition de l\'inspiration comme fruit imprévu du métier.',
        '§4 : Synthèse — la création unit patience active et accueil de l\'imprévu, rendant à l\'art sa dignité humaine.'
      ],
      keyIdeas: [
        { label: 'Le mythe du miracle sert d\'alibi à la paresse du public', keywords: ['paresse', 'excuse', 'alibi', 'spectateur', 'miracle', 'grace'] },
        { label: 'L\'œuvre achevée masque les ratures et le travail de l\'atelier', keywords: ['atelier', 'rature', 'echafaudage', 'travail', 'labeur', 'esquisse', 'efface'] },
        { label: 'La pure routine technique échoue aussi (académisme froid)', keywords: ['routine', 'recette', 'mecanique', 'copie', 'academique', 'servile'] },
        { label: 'L\'inspiration naît d\'un métier longuement pratiqué ouvert à l\'imprévu', keywords: ['inspiration', 'metier', 'imprevu', 'etincelle', 'patience', 'hasard'] },
        { label: 'Dignité humaine de l\'art (persévérance et lucidité)', keywords: ['humain', 'dignite', 'perseverance', 'lucidite', 'risque'] }
      ],
      traps: [
        'Garder le « nous » ou la 3e personne générale : jamais « l\'auteur dénonce… ».',
        'Ne pas énumérer « vers, sonate, toile » : remplacer par « une œuvre achevée ».',
        'Attention à la nuance du §3 : ne pas faire dire au texte que créer n\'est QUE du travail mécanique !'
      ],
      modelResume: `Nous chérissons le mythe du génie miraculeux parce qu'il excuse notre paresse : diviniser la création dispense d'agir. Or l'atelier révèle une tout autre réalité, faite d'esquisses, de ratures et d'efforts ingrats que l'œuvre achevée dissimule. Cependant, la création ne se réduit pas davantage à une routine mécanique, qui n'engendre que des copies froides. L'inspiration véritable jaillit plutôt d'un métier patiemment maîtrisé, ouvert à l'imprévu. Loin de tout miracle comme de toute recette, l'artiste prépare activement l'étincelle sans la commander. Démystifier le don ne rabaisse donc pas l'art : cela affirme sa dignité humaine.`
    },

    // =========================================================================
    // 2. CCINP (100 mots ±10%) — Les coulisses matérielles de l'esprit
    // =========================================================================
    {
      id: 'res2',
      concours: 'CCINP',
      difficulty: 'Intermédiaire',
      targetWords: 100,
      tolerancePct: 10,
      recommendedMin: 45,
      title: 'L\'esprit créateur habite un corps et un espace',
      themeAxis: 'Conditions matérielles & Liberté',
      authorLabel: 'Texte d\'entraînement type CCINP (registre sociologique)',
      enonciation: '3e personne analytique — Style sobre et conceptuel.',
      sourceText: `L'histoire culturelle aime raconter la naissance des œuvres comme une aventure purement spirituelle, détachée des contraintes triviales de l'existence quotidienne. On évoque volontiers le souffle de la pensée, la souveraineté de l'imagination ou l'audace solitaire d'un créateur qui triompherait de tout par la seule vigueur de son âme. Cette vision héroïque a pourtant un défaut majeur : elle rend invisibles les conditions concrètes qui rendent la pensée possible.

Avant d'écrire une page, de composer une partition ou de peindre une toile, un être humain doit se nourrir, se loger, disposer d'heures ininterrompues et échapper à l'angoisse immédiate du lendemain. Celui dont la journée entière est absorbée par la survie économique ou par le service incessant d'autrui ne manque pas d'idées : il manque du temps continu nécessaire pour les faire mûrir. La fragmentation perpétuelle de l'attention brise l'élan intérieur bien plus sûrement que l'absence de talent.

De même, l'espace n'est jamais un simple décor neutre. Avoir un lieu retiré dont on contrôle le seuil protège la conscience contre les intrusions sociales et le regard jugeant des proches. C'est dans ce retrait choisi que la pensée ose tâtonner, se tromper et inventer sans crainte du ridicule. À l'inverse, l'histoire montre que d'innombrables vocations — notamment féminines ou populaires — ont été étouffées faute d'instruction, de revenus propres et d'un refuge où se recueillir.

Reconnaître le poids de ces conditions matérielles n'équivaut pas à soutenir que l'aisance financière fabrique automatiquement des chefs-d'œuvre. Bien des rentiers n'ont rien laissé à la postérité. L'argent et la solitude matérielle ne produisent pas la création : ils lèvent les obstacles qui l'empêchent d'advenir. Comprendre ce socle prosaïque permet ainsi de juger plus justement le passé et d'élargir, pour l'avenir, le cercle de ceux qui peuvent véritablement créer.`,
      plan: [
        '§1 : Critique de l\'histoire culturelle idéaliste qui efface les bases matérielles de la création.',
        '§2 : Nécessité vitale de la sécurité économique et du temps continu (contre l\'attention fragmentée).',
        '§3 : Rôle libérateur d\'un espace retiré et constat historique des vocations étouffées.',
        '§4 : Nuance finale — l\'aisance ne suffit pas à créer, elle supprime les entraves et démocratise l\'avenir.'
      ],
      keyIdeas: [
        { label: 'L\'idéalisme culturel occulte les conditions concrètes', keywords: ['spirituel', 'materiel', 'concret', 'invisible', 'idealiste', 'masque'] },
        { label: 'Besoin de ressources et de temps continu non fragmenté', keywords: ['temps', 'continu', 'survie', 'argent', 'interruption', 'fragment'] },
        { label: 'L\'espace clos protège contre les intrusions et les entraves historiques', keywords: ['espace', 'lieu', 'retrait', 'intrus', 'etouffe', 'femme', 'populaire'] },
        { label: 'Condition nécessaire mais non suffisante (lève les obstacles)', keywords: ['suffit', 'automatique', 'obstacle', 'entrave', 'rentier', 'condition'] },
        { label: 'Enjeu de justice historique et d\'élargissement futur', keywords: ['passe', 'avenir', 'elargir', 'justement', 'democratis', 'cercle'] }
      ],
      traps: [
        'Ne pas mentionner Virginia Woolf ou « 500 livres » : Woolf n\'est PAS citée dans ce texte source !',
        'Bien conserver la concession du §4 : l\'aisance ne fabrique pas automatiquement des chefs-d\'œuvre.'
      ],
      modelResume: `Présenter la création comme une pure aventure spirituelle occulte ses conditions concrètes. Pour mûrir une œuvre, il faut échapper à la survie quotidienne et disposer d'un temps continu, car les interruptions brisent l'élan plus sûrement que le manque de talent. Un espace retiré, soustrait aux intrusions et au regard social, autorise le tâtonnement fécond ; son absence, liée au manque d'argent et d'instruction, a historiquement étouffé bien des vocations. Certes, l'aisance ne garantit aucun chef-d'œuvre : elle lève seulement les obstacles. Reconnaître ce socle matériel éclaire le passé et élargit l'accès futur à la création.`
    },

    // =========================================================================
    // 3. CCINP (100 mots ±10%) — Faut-il se méfier de la séduction des fictions ?
    // =========================================================================
    {
      id: 'res3',
      concours: 'CCINP',
      difficulty: 'Intermédiaire',
      targetWords: 100,
      tolerancePct: 10,
      recommendedMin: 45,
      title: 'Séduction des images et soupçon philosophique',
      themeAxis: 'Vérité, Imitation & Passions',
      authorLabel: 'Texte d\'entraînement type CCINP (esthétique & philosophie)',
      enonciation: '3e personne — Maintenir la tension entre soupçon et défense de la fiction.',
      sourceText: `Depuis l'Antiquité, la philosophie entretient avec les arts d'imitation une méfiance tenace. Pourquoi cette suspicion récurrente envers les poètes, les peintres ou aujourd'hui les cinéastes ? Précisément parce que leur pouvoir de séduction est immense. Une démonstration rigoureuse convainc lentement, au prix d'un effort de l'intelligence ; une image frappante ou un récit poignant emporte l'adhésion en un instant, sans demander la permission à la raison.

Le danger tient d'abord à l'illusion de savoir que procure la représentation. À force de fréquenter des héros fictifs, des batailles peintes ou des drames mis en scène, le spectateur finit par croire qu'il connaît le monde réel, alors qu'il n'en a contemplé que des reflets habilement arrangés. L'art flatte notre goût spontané pour les apparences spectaculaires et détourne parfois le regard de la vérité aride, qui exige enquête, mesure et examen critique.

Mais l'inquiétude philosophique vise aussi l'équilibre de nos émotions. Au théâtre ou devant un écran, nous goûtons avec délices la terreur, la colère ou les larmes que nous redouterions dans notre propre vie. Ce plaisir pris aux passions extrêmes risque d'affaiblir notre maîtrise de soi, en accoutumant notre sensibilité à l'excès plutôt qu'à la retenue.

Pourtant, bannir les fictions au nom de la raison serait se priver d'un laboratoire irremplaçable de l'existence humaine. Car la fiction lucide ne ment pas pour tromper : elle affiche son artifice et invite le spectateur à éprouver par procuration des dilemmes moraux qu'il n'aurait jamais traversés autrement. Loin de ruiner le jugement, une œuvre exigeante aiguise notre attention au réel, à condition que nous apprenions à la lire sans crédulité.`,
      plan: [
        '§1 : Méfiance ancienne de la philosophie envers le pouvoir de séduction immédiat des arts mimétiques.',
        '§2 : Premier risque : l\'illusion cognitive (confondre des reflets séduisants avec le vrai savoir).',
        '§3 : Second risque : le dérèglement affectif (plaisir pris aux passions excessives affaiblissant la maîtrise).',
        '§4 : Défense mesurée : la fiction assumée est un laboratoire moral qui aiguise le jugement si on reste lucide.'
      ],
      keyIdeas: [
        { label: 'Méfiance philosophique face à la séduction immédiate des images', keywords: ['mefiance', 'suspicion', 'seduction', 'raison', 'imitation', 'philosophie'] },
        { label: 'Illusion de savoir produite par les apparences', keywords: ['illusion', 'apparence', 'reflet', 'savoir', 'verite'] },
        { label: 'Affaiblissement de la maîtrise face aux passions fictives', keywords: ['emotion', 'passion', 'maitrise', 'exces', 'sensibilite', 'larmes'] },
        { label: 'La fiction lucide comme laboratoire moral affichant son artifice', keywords: ['laboratoire', 'artifice', 'dilemme', 'moral', 'procuration', 'lucide'] },
        { label: 'Condition : réception critique sans crédulité', keywords: ['jugement', 'critique', 'credulite', 'attention', 'reel'] }
      ],
      traps: [
        'Ne pas nommer Platon ni Aristote (absents du texte).',
        'Attention au mot « aujourd\'hui » : 1 seul mot !'
      ],
      modelResume: `La philosophie se méfie depuis l'Antiquité des arts d'imitation parce que leur séduction immédiate contourne la raison. Ils risquent d'abord d'entretenir une illusion de savoir, en faisant préférer des reflets spectaculaires à l'examen rigoureux du réel. Ils menacent ensuite notre maîtrise affective en nous habituant au plaisir des passions extrêmes. Pourtant, proscrire la fiction serait dommageable : en assumant son artifice, une œuvre exigeante devient un laboratoire moral où éprouver par procuration des dilemmes humains. Lue sans crédulité, loin d'abolir le jugement critique, elle aiguise notre perception du réel.`
    },

    // =========================================================================
    // 4. CCINP (100 mots ±10%) — Le créateur entre marché et solitude
    // =========================================================================
    {
      id: 'res4',
      concours: 'CCINP',
      difficulty: 'Difficile',
      targetWords: 100,
      tolerancePct: 10,
      recommendedMin: 45,
      title: 'L\'artiste pris entre le marché et l\'exigence d\'absolu',
      themeAxis: 'Marché, Institutions & Échec',
      authorLabel: 'Texte d\'entraînement type CCINP (sociologie de l\'art)',
      enonciation: '3e personne — Garder l\'équilibre dialectique du texte.',
      sourceText: `Depuis que l'artiste s'est affranchi de la tutelle des princes et de l'Église, il a conquis une liberté longtemps rêvée : celle de choisir ses sujets, sa forme et sa vérité propre. Mais cette émancipation a eu un revers brutal. En sortant du mécénat traditionnel, le créateur est entré de plain-pied dans l'arène du marché, des jurys et des modes éphémères.

Dans cet espace concurrentiel, le succès obéit rarement à la seule nouveauté esthétique. Le public contemporain applaudit volontiers les œuvres qui flattent ses habitudes tout en lui offrant une dose mesurée d'audace apprivoisée. Ceux qui savent édulcorer une trouvaille révolutionnaire pour la rendre aimable récoltent souvent les honneurs, tandis que l'inventeur intransigeant subit les rires, l'indifférence ou la misère.

Face à cette injustice, une tentation symétrique guette le créateur exigeant : ériger l'échec lui-même en preuve infaillible de génie. Or le martyre artistique peut devenir un piège mortel. À force de mépriser toute concession et de s'enfermer dans un absolu inaccessible, l'artiste risque la stérilité, le ressassement solitaire et l'incapacité d'achever jamais son œuvre.

Comment échapper alors au double écueil de la compromission mercantile et de l'impuissance héroïque ? Peut-être en acceptant qu'aucune œuvre réelle n'égale le rêve intérieur qui l'a fait naître. Créer durablement suppose d'assumer l'imperfection de chaque livre ou de chaque tableau achevé, de le livrer au monde malgré les malentendus, puis de reprendre aussitôt sa tâche avec une obstination modeste.`,
      plan: [
        '§1 : Paradoxe de l\'émancipation moderne : sortie du mécénat mais soumission au marché et aux modes.',
        '§2 : Prime à l\'audace apprivoisée (succès des habiles, rejet des précurseurs intransigeants).',
        '§3 : Piège inverse : sacraliser l\'échec et sombrer dans l\'absolu stérile.',
        '§4 : Issue : accepter l\'imperfection de l\'œuvre réalisée et persévérer avec obstination.'
      ],
      keyIdeas: [
        { label: 'Liberté conquise sur le mécénat mais nouvelle dépendance au marché', keywords: ['liberte', 'mecenat', 'marche', 'mode', 'jury', 'emancipation'] },
        { label: 'Le succès récompense l\'audace édulcorée plutôt que l\'invention pure', keywords: ['succes', 'edulcore', 'apprivoise', 'habitude', 'inventeur', 'intransigeant'] },
        { label: 'Piège symétrique : faire de l\'échec un brevet de génie et devenir stérile', keywords: ['echec', 'genie', 'steril', 'absolu', 'inacheve', 'martyre'] },
        { label: 'Accepter l\'écart entre rêve et œuvre réelle et continuer de travailler', keywords: ['imperfection', 'reve', 'acheve', 'obstination', 'tache', 'monde'] }
      ],
      traps: [
        'Ne cite surtout pas Fagerolles, Claude ni Sandoz même si tu les reconnais en filigrane !',
        'Bien rendre la double symétrie : compromission mercantile VS impuissance héroïque.'
      ],
      modelResume: `Affranchi des princes et de l'Église, l'artiste moderne a conquis sa liberté mais subit désormais les lois du marché et des modes. Or le succès récompense plus volontiers l'audace édulcorée que la véritable invention, souvent incomprise. Cependant, ériger l'échec en preuve de génie constitue un piège symétrique : s'enfermer dans un absolu inaccessible mène à la stérilité. Pour éviter tant la compromission mercantile que l'impuissance héroïque, il faut accepter qu'une œuvre réalisée n'égale jamais son rêve initial, la livrer imparfaite au monde, puis reprendre obstinément sa tâche.`
    },

    // =========================================================================
    // 5. CCINP (100 mots ±10%) — Créer, est-ce naître de rien ?
    // =========================================================================
    {
      id: 'res5',
      concours: 'CCINP',
      difficulty: 'Difficile',
      targetWords: 100,
      tolerancePct: 10,
      recommendedMin: 45,
      title: 'Nul ne crée ex nihilo : dette, héritage et rupture',
      themeAxis: 'Tradition, Héritage & Originalité',
      authorLabel: 'Texte d\'entraînement type CCINP (histoire littéraire)',
      enonciation: '3e personne — Respecter la progression paradoxale.',
      sourceText: `Le vocabulaire théologique de la « création » nous joue un mauvais tour lorsqu'on l'applique aux arts humains. Parce qu'un dieu est supposé tirer le monde du néant, nous imaginons volontiers que le véritable créateur doit rompre tout lien avec ses prédécesseurs et inventer de toutes pièces un langage vierge. L'originalité se confondrait ainsi avec l'amnésie ou le surgissement miraculeux d'un individu sans ancêtres.

L'histoire des lettres et des sciences dément catégoriquement cette fable. Aucun chef-d'œuvre n'est une naissance isolée : les plus grands innovateurs commencent toujours par assimiler, copier, admirer et parfois combattre ceux qui les ont précédés. Derrière un nom illustre se tiennent des générations d'artisans oubliés qui ont assoupli la langue, forgé des genres, exploré des impasses et rendu soudainement possible la réussite d'un successeur.

Est-ce dire que l'artiste n'est qu'un héritier passif répétant un patrimoine figé ? Nullement. La tradition vivante n'est pas un musée poussiéreux où l'on recopie des modèles morts, mais un répertoire d'outils que chaque époque tord et déplace pour dire une expérience inédite. On n'invente véritablement qu'en s'appuyant sur un passé maîtrisé pour le transformer de l'intérieur.

L'originalité authentique ne consiste donc pas à nier sa dette, mais à la rendre féconde. Elle naît au point exact où une mémoire collective rencontre une voix singulière capable d'ouvrir un chemin nouveau pour celles et ceux qui viendront après elle.`,
      plan: [
        '§1 : Piège du modèle théologique ex nihilo qui confond originalité et rupture amnésique.',
        '§2 : Démenti historique : toute grande œuvre s\'appuie sur une lignée collective d\'anonymes et de prédécesseurs.',
        '§3 : Objection écartée : la tradition n\'est pas répétition morte mais outil transformé de l\'intérieur.',
        '§4 : Définition finale : l\'originalité féconde articule dette assumée, voix singulière et transmission future.'
      ],
      keyIdeas: [
        { label: 'L\'analogie théologique ex nihilo fausse l\'idée d\'originalité', keywords: ['theologique', 'neant', 'ex nihilo', 'dieu', 'amnesie', 'ancetre'] },
        { label: 'Tout chef-d\'œuvre repose sur des prédécesseurs et des oubliés', keywords: ['predecesseur', 'lignee', 'oublie', 'generation', 'isole', 'collecti'] },
        { label: 'La tradition vivante se transforme de l\'intérieur (pas copie figée)', keywords: ['tradition', 'outil', 'transforme', 'deplace', 'experience', 'repet'] },
        { label: 'Originalité = dette féconde unissant mémoire et voix singulière', keywords: ['dette', 'feconde', 'memoire', 'voix', 'singuliere', 'avenir', 'nouveau'] }
      ],
      traps: [
        'Si tu utilises « ex nihilo », compte 2 mots (ex + nihilo).',
        'Garde la conclusion tournée vers l\'avenir (« celles et ceux qui viendront après »).'
      ],
      modelResume: `Appliqué à l'art, le modèle théologique de la création à partir du néant égare : il confond originalité et absence d'ancêtres. Or l'histoire prouve qu'aucun chef-d'œuvre ne naît isolément ; les innovateurs s'appuient sur des générations de prédécesseurs, souvent oubliés, qui ont forgé leurs outils. Hériter ne signifie pourtant pas répéter servilement : une tradition vivante offre un matériau que l'on transforme de l'intérieur pour exprimer une expérience inédite. L'originalité authentique n'efface donc pas sa dette ; elle la féconde en unissant mémoire collective et voix singulière, ouvrant de nouveaux chemins à l'avenir.`
    },

    // =========================================================================
    // 6. CENTRALE-SUPÉLEC (200 mots ±10%) — La main qui pense : matière et idée
    // =========================================================================
    {
      id: 'res6',
      concours: 'Centrale-Supélec',
      difficulty: 'Intermédiaire',
      targetWords: 200,
      tolerancePct: 10,
      recommendedMin: 70,
      title: 'L\'idée ne précède pas l\'œuvre : la résistance féconde de la matière',
      themeAxis: 'Conception, Matière & Exécution',
      authorLabel: 'Texte d\'entraînement type Centrale-Supélec (philosophie de l\'art)',
      enonciation: '« Nous » / 3e personne — Respecter la progression en 5 mouvements.',
      sourceText: `Une représentation spontanée, héritée d'un vieil idéalisme, divise l'acte créateur en deux moments nettement séparés : d'abord la conception lumineuse dans le silence de l'esprit, ensuite l'exécution matérielle, simple traduction physique d'un modèle déjà achevé en pensée. Selon ce schéma rassurant, le sculpteur contemplerait mentalement sa statue parfaite avant de saisir le ciseau, et le romancier posséderait l'architecture entière de son livre avant d'écrire la première phrase. L'exécution ne serait alors qu'une formalité subalterne, voire une chute décevante de l'idéal dans l'épaisseur rétive de la matière.

L'expérience effective des créateurs raconte pourtant une histoire diamétralement opposée. Qui croit tenir une idée parfaite dans sa tête n'a souvent entre les mains qu'un brouillard flatteur. Tant que l'on n'a pas affronté le marbre, la couleur, le rythme d'une phrase ou la contrainte d'une forme musicale, on ignore ce que l'on pense vraiment. L'idée ne précède pas le geste : elle se découvre, se corrige et parfois se métamorphose au contact de la matière résistante. Une veine imprévue dans la pierre oblige le sculpteur à infléchir un pli ; un mot résistant force l'écrivain à renoncer à une banalité pour inventer une image neuve.

C'est pourquoi la résistance du réel n'est pas l'ennemie de la création, mais son véritable moteur. Si la matière obéissait docilement au moindre caprice de notre imagination, nous ne produirions que des rêveries molles et sans consistance. L'obstacle contraint l'esprit à sortir de ses facilités. En ce sens, les règles formelles — la rime, la perspective, la fugue, le cadrage — jouent un rôle analogue à la dureté du bois ou de la pierre : loin d'étouffer la liberté créatrice, elles lui fournissent le point d'appui sans lequel aucun élan ne peut s'élever.

Il en résulte une conséquence décisive pour notre compréhension de l'échec artistique. Beaucoup d'artistes se brisent non parce que la matière les trahit, mais parce qu'ils refusent de dialoguer avec elle. Obsédés par un fantasme de perfection absolue qu'ils voudraient imposer de force au monde sensible, ils finissent par détruire ce que leur main avait pourtant commencé de faire vivre. L'impuissance naît souvent d'un orgueil de l'esprit qui méprise les surprises du faire.

À l'inverse, le créateur fécond accepte de ne pas tout maîtriser d'avance. Il avance à l'aveugle mais attentif, guettant dans ses propres essais ce qui dépasse ses intentions initiales. L'œuvre véritable n'est jamais la copie conforme d'un projet préalable : elle est le résultat imprévisible d'une rencontre entre une volonté patiente et un matériau qui répond. En créant son œuvre, l'artiste ne se contente pas d'exprimer ce qu'il était déjà ; il devient lui-même autre à mesure que sa main lui révèle ce que son esprit ne savait pas encore.`,
      plan: [
        '§1 : Schéma idéaliste classique (conception mentale pure puis exécution subalterne dégradante).',
        '§2 : Démenti pratique : l\'idée avant le faire est un brouillard ; elle naît et se transforme au contact de la matière.',
        '§3 : Valeur motrice de la résistance matérielle et des contraintes formelles (point d\'appui de la liberté).',
        '§4 : Source de l\'échec : refuser le dialogue avec la matière au nom d\'un fantasme de perfection absolue.',
        '§5 : L\'œuvre comme rencontre imprévisible qui transforme le créateur lui-même en cours de route.'
      ],
      keyIdeas: [
        { label: 'Critique du dualisme conception mentale / exécution subalterne', keywords: ['idealisme', 'conception', 'execution', 'mental', 'subalterne', 'separe'] },
        { label: 'L\'idée se découvre dans le geste et le contact résistant de la matière', keywords: ['geste', 'matiere', 'brouillard', 'decouvre', 'pierre', 'mot'] },
        { label: 'L\'obstacle et les règles formelles sont le moteur et le point d\'appui de la liberté', keywords: ['obstacle', 'resistance', 'regle', 'contrainte', 'appui', 'liberte'] },
        { label: 'L\'échec provient de l\'orgueil d\'un idéal absolu refusant le dialogue', keywords: ['echec', 'perfection', 'absolu', 'orgueil', 'impuissance', 'detrui'] },
        { label: 'Créer est une rencontre imprévisible qui transforme l\'artiste lui-même', keywords: ['rencontre', 'imprevisible', 'transforme', 'devient', 'main', 'revele'] }
      ],
      traps: [
        'Vise 195–205 mots (fourchette Centrale : [180 ; 220]).',
        'Respecte bien l\'enchaînement des 5 paragraphes sans oublier le parallèle entre matière résistante et règles formelles (§3).'
      ],
      modelResume: `Un vieil idéalisme sépare la création en deux étapes : une conception mentale déjà achevée, suivie d'une exécution matérielle subalterne, perçue comme une dégradation. L'expérience créatrice dément pourtant ce schéma. Avant d'affronter le matériau, l'idée prétendument parfaite reste un brouillard : c'est dans le geste même qu'elle se précise et se transforme, infléchie par les résistances concrètes de la pierre ou du langage.

Loin d'entraver la création, cet obstacle en est le moteur. Une matière trop docile n'engendrerait que des rêveries inconsistantes. De même, les contraintes formelles n'étouffent pas la liberté : elles lui offrent un appui indispensable.

Dès lors, bien des échecs s'expliquent par un refus de dialoguer avec le sensible. En voulant imposer de force un fantasme de perfection absolue, l'orgueil de l'esprit détruit ce que la main faisait naître et conduit à l'impuissance.

Le créateur fécond renonce au contraire à tout planifier. Attentif aux surprises de ses essais, il accepte que l'œuvre dépasse ses intentions initiales. Issue d'une rencontre imprévisible entre une volonté patiente et un matériau vivant, la création ne traduit pas un moi préalable : elle métamorphose l'artiste à mesure qu'il travaille.`
    },

    // =========================================================================
    // 7. CENTRALE-SUPÉLEC (200 mots ±10%) — Le créateur face à la postérité et au public
    // =========================================================================
    {
      id: 'res7',
      concours: 'Centrale-Supélec',
      difficulty: 'Intermédiaire',
      targetWords: 200,
      tolerancePct: 10,
      recommendedMin: 70,
      title: 'Pour qui crée-t-on ? Le malentendu entre l\'artiste, son siècle et la postérité',
      themeAxis: 'Public, Réception & Postérité',
      authorLabel: 'Texte d\'entraînement type Centrale-Supélec (essai critique)',
      enonciation: '3e personne / « on » — Conserver les interrogations rhétoriques si pertinentes.',
      sourceText: `Aucun créateur sérieux n'avoue volontiers travailler pour plaire à ses contemporains. Le souci du succès immédiat passe, depuis le romantisme, pour un aveu de faiblesse ou de mercantilisme. On oppose ainsi volontiers le faiseur habile, qui flatte les goûts attendus de la foule, au véritable artiste, qui poursuivrait sa recherche solitaire dans l'indifférence souveraine du public. Cette opposition morale est commode, mais elle résiste mal à l'examen des faits.

Car l'œuvre d'art n'existe pleinement qu'en appelant un regard, une écoute ou une lecture. Même l'écrivain qui prétend n'écrire que pour lui-même emploie une langue commune, héritée d'autrui, et construit son texte en anticipant les réactions d'un lecteur imaginaire. L'isolement total ne protège pas l'artiste : il l'asphyxie. Privé de tout écho, le créateur oscille entre la mégalomanie et le doute rongeur, incapable de mesurer si ses audaces ouvrent une voie nouvelle ou s'enferment dans un délire privé.

Reste que le public présent constitue un juge notoirement faillible. Prisonnier des habitudes perceptives de son temps, il rejette souvent ce qui dérange ses repères avant de célébrer, vingt ans plus tard, les mêmes formes devenues familières. Faut-il alors s'en remettre à la « justice de la postérité », cet ultime tribunal que tant de créateurs incompris invoquent pour se consoler ?

Hélas, la postérité n'est pas davantage une divinité infaillible. L'histoire culturelle est peuplée d'œuvres majeures disparues à jamais faute d'éditeurs, de protections ou d'archives, et d'écrivains mineurs portés aux nues par le hasard des programmes scolaires ou des luttes idéologiques. Le temps ne trie pas les œuvres selon une balance métaphysique impartiale ; il reflète aussi les rapports de force sociaux et les oublis collectifs de chaque siècle.

Faut-il en conclure que l'artiste doit renoncer à tout espoir de reconnaissance ? Non, mais il lui revient d'inventer le public qui n'existe pas encore. Une grande œuvre ne se contente pas de satisfaire un goût déjà constitué : elle éduque lentement la sensibilité de ses destinataires. Créer, c'est accepter le risque d'un décalage présent tout en maintenant obstinément le désir d'adresse, sans lequel l'art cesserait d'être un partage humain.`,
      plan: [
        '§1 : Cliché romantique opposant le faiseur flatteur à l\'artiste souverainement indifférent au public.',
        '§2 : Réfutation : toute œuvre appelle autrui (langue commune, lecteur imaginaire) ; l\'isolement asphyxie.',
        '§3 : Limite du public présent (faillible, conformiste) et question du recours à la postérité.',
        '§4 : Démystification de la postérité (oublis matériels, hasards, rapports de force sociaux).',
        '§5 : Synthèse : la grande œuvre crée et éduque son propre public en assumant le décalage présent sans renoncer au partage.'
      ],
      keyIdeas: [
        { label: 'Remise en cause du cliché de l\'artiste indifférent au public', keywords: ['cliche', 'indifferent', 'succes', 'romantisme', 'faiseur', 'public'] },
        { label: 'L\'œuvre appelle nécessairement un destinataire ; l\'isolement détruit', keywords: ['regard', 'lecteur', 'langue', 'isolement', 'echo', 'doute', 'asphyxie'] },
        { label: 'Faillibilité du public contemporain attaché à ses habitudes', keywords: ['contemporain', 'habitude', 'faillible', 'rejette', 'repere'] },
        { label: 'La postérité n\'est pas un juge impartial (hasards, archives, rapports de force)', keywords: ['posterite', 'infaillible', 'oubli', 'archive', 'force', 'hasard'] },
        { label: 'Créer consiste à éduquer un public futur malgré le décalage présent', keywords: ['eduque', 'inventer', 'decalage', 'partage', 'adresse', 'risque'] }
      ],
      traps: [
        'Vise 195–205 mots [180 ; 220].',
        'Ne pas supprimer l\'interrogation centrale sur la postérité : c\'est le pivot entre §3 et §4.'
      ],
      modelResume: `Depuis le romantisme, on oppose volontiers le faiseur qui flatte la foule au véritable artiste, supposé indifférent au public. Cette opposition morale s'avère pourtant fragile. Une œuvre n'existe pleinement qu'en s'adressant à autrui : même solitaire, le créateur use d'une langue partagée et anticipe un destinataire. Privé de tout écho, il s'asphyxie entre mégalomanie et doute, incapable d'évaluer la portée réelle de ses audaces.

Certes, les contemporains forment un juge faillible, attaché à ses habitudes perceptives et prompt à rejeter ce qui les bouscule. Faut-il pour autant compter sur la justice consolatrice de la postérité ?

Rien n'est moins sûr. La mémoire historique ne trie pas les œuvres avec impartialité : des chefs-d'œuvre disparaissent faute de supports ou de soutiens, tandis que des hasards institutionnels et des rapports de force sociaux dictent les consécrations comme les oublis.

L'artiste ne doit pourtant pas abdiquer tout espoir de reconnaissance. Une œuvre forte ne satisfait pas un goût préexistant : elle invente et éduque lentement son public. Créer consiste ainsi à assumer le risque d'un malentendu présent tout en préservant le désir d'adresse qui fait de l'art un partage humain.`
    },

    // =========================================================================
    // 8. CENTRALE-SUPÉLEC (200 mots ±10%) — Création humaine et algorithmes génératifs
    // =========================================================================
    {
      id: 'res8',
      concours: 'Centrale-Supélec',
      difficulty: 'Difficile',
      targetWords: 200,
      tolerancePct: 10,
      recommendedMin: 70,
      title: 'Les machines peuvent-elles percer les arcanes de la création ?',
      themeAxis: 'Imitation, Technique & Création humaine (enjeu contemporain X/Centrale)',
      authorLabel: 'Texte d\'entraînement type Centrale-Supélec (philosophie des techniques)',
      enonciation: '3e personne / « nous » — Sujet brûlant pour les scientifiques !',
      sourceText: `L'essor fulgurant des algorithmes capables de composer des poèmes, d'imiter la touche d'un maître hollandais ou d'harmoniser une fugue relance sous une forme inédite la plus ancienne interrogation de l'esthétique : qu'est-ce qui distingue véritablement la création de l'imitation ? Face à des productions artificielles qui trompent parfois jusqu'aux experts, deux réactions symétriques dominent le débat public : l'émerveillement technophile qui annonce la fin du privilège humain, et le rejet indigné qui nie toute valeur à des objets issus du calcul.

Pour dépasser cette querelle stérile, il convient d'examiner ce que fait exactement un modèle génératif. Entraîné sur des milliards de textes ou d'images accumulés par l'humanité, il extrait des régularités statistiques d'une finesse prodigieuse afin de recomposer des formes probables conformes à nos attentes. En ce sens, sa puissance mimétique réalise techniquement le rêve d'un miroir universel capable de refléter et de recombiner tous les styles déjà existants.

Mais cette virtuosité même révèle son angle mort. Une machine ne risque rien en produisant une image : elle n'éprouve ni la faim, ni la peur, ni l'urgence d'une vie mortelle, ni la révolte contre une injustice subie. Lorsqu'un artiste humain brise une règle ou s'acharne des années sur une forme imparfaite, il engage son existence entière pour tenter de dire une expérience qui n'avait pas encore de nom. L'algorithme produit des résultats sans jamais traverser l'épreuve du sens ni l'angoisse du choix.

Est-ce dire que ces outils n'ont aucune place dans l'atelier contemporain ? L'histoire des arts enseigne la prudence : la photographie n'a pas tué la peinture, elle l'a délivrée de l'obligation de copier servilement les apparences et l'a poussée vers la lumière moderne et l'abstraction. De même, la prolifération d'imitations impeccables pourrait obliger les créateurs humains à redécouvrir ce que nul calcul statistique ne remplace : la singularité d'un point de vue incarné, la prise de risque éthique et le courage de l'improbable.

Loin d'abolir les arcanes de la création, la machine en éclaire donc le cœur par contraste. Si imiter devient instantané et gratuit, la valeur d'une œuvre ne résidera plus dans sa simple ressemblance de surface, mais dans la nécessité intérieure et la responsabilité humaine dont elle porte la trace.`,
      plan: [
        '§1 : L\'IA générative relance la frontière création/imitation entre enthousiasme technophile et rejet indigné.',
        '§2 : Fonctionnement réel : extraction statistique de formes probables, réalisation du miroir mimétique universel.',
        '§3 : Limite essentielle : absence d\'existence incarnée, de risque vital, d\'épreuve du sens et d\'angoisse du choix.',
        '§4 : Parallèle historique avec la photographie : l\'outil peut libérer l\'art humain vers le singulier et l\'improbable.',
        '§5 : Conclusion : par contraste, la machine recentre la valeur artistique sur la nécessité intérieure et la responsabilité.'
      ],
      keyIdeas: [
        { label: 'Débat polarisé autour de la frontière création / imitation face aux algorithmes', keywords: ['algorithme', 'imitation', 'creation', 'technophile', 'rejet', 'machine'] },
        { label: 'Recompositions statistiques probables = miroir mimétique des styles passés', keywords: ['statistique', 'probable', 'miroir', 'style', 'recombin', 'mimetique'] },
        { label: 'La machine ne risque rien (ni corps, ni mortalité, ni épreuve du sens)', keywords: ['risque', 'vie', 'mortel', 'sens', 'angoisse', 'existence', 'eprouve'] },
        { label: 'Précédent de la photographie : stimulation vers la singularité et l\'improbable', keywords: ['photographie', 'peinture', 'singularite', 'improbable', 'incarne', 'outil'] },
        { label: 'Valeur déplacée de la ressemblance vers la nécessité intérieure et la responsabilité', keywords: ['ressemblance', 'necessite', 'interieure', 'responsabilite', 'contraste'] }
      ],
      traps: [
        'Ne pas prononcer le nom de Platon même devant l\'expression « miroir universel » !',
        'Respecter la progression nuancée : critique de l\'IA PUIS analogie féconde avec la photographie.'
      ],
      modelResume: `Les algorithmes capables d'écrire, de peindre ou de composer ravivent la question de la frontière entre création et imitation, suscitant soit un émerveillement technophile, soit un rejet indigné. Pour sortir de cette impasse, il faut observer leur fonctionnement : nourris de vastes archives humaines, ces modèles dégagent des régularités statistiques pour recomposer des formes probables. Ils accomplissent ainsi un miroir mimétique capable de combiner tous les styles passés.

Pourtant, cette virtuosité trahit leur limite fondamentale. La machine n'engage aucune existence mortelle : ignorant la souffrance, la révolte et l'angoisse du choix, elle génère des résultats sans jamais traverser l'épreuve du sens ni chercher à nommer une expérience inédite.

Faut-il pour autant exclure ces outils ? Comme jadis la photographie libéra la peinture de la copie servile pour l'orienter vers des voies nouvelles, l'abondance d'imitations impeccables peut inciter les créateurs humains à retrouver ce qu'aucun calcul ne remplace : un regard incarné, le risque éthique et le goût de l'improbable.

Loin d'effacer le mystère créateur, la machine le révèle par contraste : quand la ressemblance devient gratuite, la valeur d'une œuvre tient désormais à sa nécessité intérieure et à sa responsabilité humaine.`
    },

    // =========================================================================
    // 9. CENTRALE-SUPÉLEC (200 mots ±10%) — Faut-il sacrifier sa vie à son œuvre ?
    // =========================================================================
    {
      id: 'res9',
      concours: 'Centrale-Supélec',
      difficulty: 'Difficile',
      targetWords: 200,
      tolerancePct: 10,
      recommendedMin: 70,
      title: 'L\'art dévore-t-il la vie ou s\'en nourrit-il ?',
      themeAxis: 'L\'Art contre la Vie',
      authorLabel: 'Texte d\'entraînement type Centrale-Supélec (littérature & éthique)',
      enonciation: '3e personne — Rendre la tension dramatique puis son renversement.',
      sourceText: `Une légende tenace veut que toute grande œuvre exige un sacrifice humain. L'artiste véritable devrait renoncer aux affections ordinaires, au repos, au bonheur domestique, voire à sa propre santé, comme si le feu créateur ne pouvait brûler qu'en consumant l'existence qui le porte. De nombreux récits biographiques entretiennent ce culte tragique : la vie serait le combustible périssable dont l'art tirerait son éclat éternel.

Il faut reconnaître qu'une part de vérité nourrit cette mythologie. Créer avec rigueur demande une concentration jalouse, une fidélité quotidienne qui empiète inévitablement sur les loisirs et les liens sociaux. Le créateur absorbé par son chantier devient souvent distrait, injuste ou cruel envers ses proches, tenté de réduire les visages aimés à de simples matériaux d'observation. Sous cet angle, l'œuvre se comporte parfois comme une rivale impitoyable qui dispute au monde vivant l'attention et la tendresse.

Cependant, transformer cette tension réelle en loi absolue de l'art relève d'une dangereuse imposture. Un créateur qui détruit systématiquement sa vie finit tôt ou tard par tarir la source même de son œuvre. Car l'imagination ne se nourrit pas du vide : elle puise sa sève dans le commerce concret avec autrui, dans les joies minuscules, les conversations, les paysages traversés et les attachements ordinaires. Couper l'art de la vie sous prétexte de pureté esthétique conduit au dessèchement, à la répétition morbide ou à la folie.

En réalité, l'opposition frontale entre vivre et créer repose sur une illusion d'orgueil : celle qui fait de l'artiste un être d'exception situé au-dessus de la condition commune. Les plus féconds des créateurs ne sont pas toujours les martyrs romantiques, mais souvent ceux qui ont su aménager une discipline patiente permettant à la vie quotidienne de soutenir le travail sans être broyée par lui.

L'art n'a donc pas pour vocation de dévorer l'existence, mais de l'intensifier. S'il exige assurément des renoncements et un effort soutenu, il ne mérite nos sacrifices que dans la mesure où il nous rend plus présents, plus lucides et plus sensibles à la fragilité du monde vivant.`,
      plan: [
        '§1 : Mythe sacrificiel faisant de la vie le combustible consumé par l\'œuvre éternelle.',
        '§2 : Part de vérité : concentration jalouse, tentation d\'instrumentaliser les proches, œuvre comme rivale.',
        '§3 : Réfutation : détruire la vie tarit la source même de l\'imagination (dessèchement et folie).',
        '§4 : Origine de l\'illusion : orgueil de l\'artiste d\'exception ; contre-modèle d\'une discipline conciliant vie et travail.',
        '§5 : Synthèse : l\'art doit intensifier l\'existence et notre attention au monde vivant, non la broyer.'
      ],
      keyIdeas: [
        { label: 'Mythe romantique du sacrifice vital au profit de l\'œuvre', keywords: ['sacrifice', 'combustible', 'legende', 'tragique', 'consume', 'eternel'] },
        { label: 'Part de vérité : exigence jalouse et rivalité avec les proches', keywords: ['concentration', 'jalouse', 'rivale', 'proche', 'materiau', 'cruel'] },
        { label: 'Couper l\'art de la vie tarit l\'imagination et mène au dessèchement', keywords: ['tarit', 'source', 'vide', 'ordinaire', 'dessechement', 'folie'] },
        { label: 'Orgueil d\'exception vs discipline patiente soutenue par le quotidien', keywords: ['orgueil', 'exception', 'discipline', 'quotidien', 'soutenir', 'travail'] },
        { label: 'Vocation de l\'art : intensifier la présence lucide au monde vivant', keywords: ['intensifier', 'lucide', 'sensible', 'vivant', 'fragilite'] }
      ],
      traps: [
        'Ne cite ni Christine, ni Jacques, ni Sandoz ! Reste 100 % dans le texte source.',
        'Vérifie le nombre de mots entre 180 et 220 (cible ~200).'
      ],
      modelResume: `Une légende persistante exige du grand artiste qu'il sacrifie affections, santé et bonheur ordinaire, faisant de sa vie le combustible d'une œuvre éternelle. Ce mythe repose sur une part de vérité : l'exigence créatrice réclame une concentration jalouse qui empiète sur les liens humains, au risque de traiter les proches en simples matériaux et de faire de l'œuvre une rivale impitoyable.

Ériger pourtant cette tension en règle absolue est une imposture dangereuse. Détruire son existence tarit la source même de l'art, car l'imagination ne vit pas du vide : elle se nourrit des rencontres, des attachements et des expériences ordinaires. Isoler l'art au nom de sa pureté mène au dessèchement ou à la folie.

Cette opposition frontale procède d'un orgueil plaçant l'artiste hors de la condition commune. Or les créateurs les plus féconds ne sont pas les martyrs tragiques, mais ceux dont la discipline patiente laisse la vie quotidienne soutenir le travail sans la broyer.

L'art ne doit donc pas dévorer l'existence, mais l'intensifier. Malgré les renoncements qu'il impose, il n'a de sens que s'il aiguise notre lucidité et notre présence au monde vivant.`
    },

    // =========================================================================
    // 10. CENTRALE-SUPÉLEC (200 mots ±10%) — S'effacer pour créer : le moi et l'universel
    // =========================================================================
    {
      id: 'res10',
      concours: 'Centrale-Supélec',
      difficulty: 'Expert X-Centrale',
      targetWords: 200,
      tolerancePct: 10,
      recommendedMin: 70,
      title: 'Créer, est-ce s\'exprimer ou se dépasser ?',
      themeAxis: 'Identité, Impersonnalité & Universalité',
      authorLabel: 'Texte d\'entraînement type Centrale-Supélec (critique littéraire)',
      enonciation: '3e personne — Nuancer finement subjectivité et impersonnalité.',
      sourceText: `On répète volontiers aujourd'hui que créer consiste avant tout à « s'exprimer », à déverser au dehors ses émotions intimes, ses blessures ou son identité singulière. Cette conception expressive de l'art, si naturelle à notre époque individualiste, comporte pourtant un paradoxe : plus un créateur s'enferme dans la contemplation complaisante de son propre moi, moins son œuvre parvient à toucher véritablement autrui.

Lorsqu'un texte ou une toile sert uniquement de tribune aux rancœurs personnelles, aux règlements de comptes ou à l'affirmation crispée de soi, le lecteur perçoit aussitôt l'obstacle de l'ego. Au lieu d'entrer librement dans un monde neuf, il se heurte à la présence encombrante d'un auteur qui réclame son approbation ou sa pitié. La colère brute et le narcissisme peuvent fournir l'étincelle initiale d'une prise de parole, mais ils déforment la vision dès qu'ils gouvernent la forme.

C'est pourquoi les œuvres les plus durables donnent le sentiment étrange d'une transparence souveraine. Qu'il s'agisse d'un drame ancien ou d'un roman moderne, nous avons l'impression que l'artiste s'est entièrement effacé derrière ses personnages et son langage, comme si son esprit avait consumé ses griefs particuliers pour accéder à une disponibilité universelle. Créer pleinement suppose ainsi une forme d'hospitalité intérieure : savoir accueillir en soi des voix, des destins et des points de vue qui ne sont pas les nôtres.

Faut-il pour autant rêver d'une froideur totalement anonyme, détachée de toute expérience vécue ? Ce serait une autre erreur. L'impersonnalité féconde n'est pas l'absence de sensibilité ni l'indifférence au monde ; elle est le point de maturation où une expérience profondément singulière est suffisamment décantée, travaillée et mise à distance pour devenir partageable par tous.

Ainsi, la véritable création ne consiste ni à exhiber son moi brut ni à l'anéantir, mais à le métamorphoser. C'est en acceptant de se décentrer que l'artiste accède à sa voix la plus juste : celle qui, ayant dépassé l'étroitesse de son propre intérêt, permet à chaque destinataire de s'y reconnaître librement.`,
      plan: [
        '§1 : Paradoxe du dogme contemporain de l\'« expression de soi » : plus on s\'enferme dans son moi, moins on touche autrui.',
        '§2 : L\'ego encombrant (rancœur, colère brute, narcissisme) déforme la forme et bloque l\'accès du lecteur.',
        '§3 : Modèle de la transparence et de l\'hospitalité intérieure : s\'effacer pour accueillir des voix autres.',
        '§4 : Nuance indispensable : l\'impersonnalité féconde n\'est pas froideur anonyme mais décantation d\'une expérience vécue.',
        '§5 : Synthèse : métamorphoser et décentrer le moi pour atteindre une voix universellement partageable.'
      ],
      keyIdeas: [
        { label: 'Paradoxe de la création réduite à l\'expression complaisante du moi', keywords: ['exprimer', 'moi', 'ego', 'individualiste', 'paradoxe', 'autrui'] },
        { label: 'Rancœur, colère et narcissisme font obstacle à la forme et au lecteur', keywords: ['rancoeur', 'colere', 'narcissisme', 'obstacle', 'deforme', 'tribune'] },
        { label: 'Effacement transparent et hospitalité envers d\'autres voix', keywords: ['transparence', 'efface', 'hospitalite', 'universel', 'voix', 'autres'] },
        { label: 'Impersonnalité ≠ froideur, mais décantation d\'une expérience singulière', keywords: ['impersonnalite', 'froideur', 'decant', 'singuliere', 'distance', 'partage'] },
        { label: 'Métamorphose et décentrement du moi ouvrant la liberté du destinataire', keywords: ['metamorphose', 'decentrer', 'voix', 'reconnaitre', 'librement'] }
      ],
      traps: [
        'Ne cite ni Shakespeare, ni Charlotte Brontë, ni l\'« esprit androgyne » de Woolf (absents du texte !).',
        'Attention au mot « aujourd\'hui » (1 mot) et aux guillemets (ne jamais recopier de phrases longues).'
      ],
      modelResume: `Réduire aujourd'hui la création artistique à la simple expression de soi comporte un paradoxe évident : plus l'artiste s'enferme dans la contemplation complaisante de son moi, moins son œuvre parvient à toucher véritablement autrui. Si la colère brute ou les blessures intimes peuvent déclencher l'étincelle initiale d'une parole, un ego encombrant, gouverné par la rancœur ou le narcissisme, déforme la vision et empêche le lecteur d'entrer librement dans l'œuvre.

Les grandes œuvres durables offrent au contraire une transparence souveraine. L'artiste semble s'y effacer derrière ses personnages et son langage, ayant consumé ses griefs particuliers pour accéder à une disponibilité universelle : créer pleinement exige une hospitalité intérieure capable d'accueillir des voix et des expériences étrangères aux nôtres.

L'impersonnalité féconde ne signifie pourtant pas froideur anonyme ou indifférence au monde. Elle advient lorsqu'une sensibilité profondément singulière est suffisamment décantée, travaillée et mise à distance pour devenir partageable par tous.

Créer ne revient donc ni à exhiber un moi brut ni à l'anéantir, mais à le métamorphoser. C'est par ce décentrement, libéré de tout intérêt étroit, que l'artiste trouve sa voix juste et permet à chaque destinataire de s'y reconnaître librement.`
    }
  ];
});
