// LettresPrépa Major — 12 Analyses Express de Textes Chronométrées
// Chaque extrait comporte : segments annotés [1..N], 8 éléments à trier (Pertinent vs Non pertinent),
// explications chirurgicales (pourquoi pertinent ou quel type de piège : Contresens, Paraphrase, Anachronisme, Hors-sujet, Confusion),
// 3 problématiques à arbitrer, un mini-commentaire auto-évalué et le plan + rédaction modèle niveau Major.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ANALYSES_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // 1. PLATON — ION (533d–534c) : LA PIERRE D'HÉRACLÉE & L'INSPIRATION
    // =========================================================================
    {
      id: 'an1',
      work: 'Platon · Ion',
      badge: 'Platon · Ion (533d–534c)',
      title: 'La pierre d\'Héraclée et le poète « chose légère, ailée et sacrée »',
      concoursTag: 'Programme',
      color: '#1CB0F6',
      recommendedSec: 180,
      context: 'Ion s\'étonne de ne briller que sur Homère et de s\'assoupir sur les autres poètes. Socrate lui révèle alors la cause cachée de son talent par l\'analogie de l\'aimant.',
      segments: [
        { id: 1, text: 'Ce n\'est pas là un art (technè) qui te permet de bien parler d\'Homère, mais une puissance divine (theia dunamis) qui te meut, comme celle qui réside dans la pierre qu\'Euripide a appelée pierre de Magnésie, et que la plupart nomment pierre d\'Héraclée.' },
        { id: 2, text: 'Cette pierre, en effet, n\'attire pas seulement les anneaux de fer eux-mêmes : elle leur communique aussi une force telle qu\'ils peuvent à leur tour produire le même effet qu\'elle, et attirer d\'autres anneaux, si bien qu\'il se forme parfois une très longue chaîne suspendue tout entière à la vertu de cette pierre.' },
        { id: 3, text: 'Car le poète est chose légère, ailée et sacrée, et il ne peut créer avant d\'être inspiré par un dieu (entheos), hors de lui, et de n\'avoir plus sa raison (ekphrôn) : tant qu\'un homme garde cette faculté, il est incapable de composer des poèmes et de prophétiser.' },
        { id: 4, text: 'Aussi le dieu, en leur ôtant la raison, les prend-il pour ministres, comme les devins et les prophètes divins, afin que nous, qui les écoutons, sachions bien que ce ne sont pas eux qui disent des choses d\'un si haut prix, eux qui n\'ont plus leur raison, mais que c\'est le dieu lui-même qui parle.' }
      ],
      items: [
        {
          id: 'an1_1', segRef: 1, pertinent: true, category: 'Enjeu philosophique',
          statement: 'L\'opposition frontale entre technè (art rationnel) et theia dunamis (puissance divine) retire au créateur toute maîtrise consciente de son œuvre.',
          explanation: 'PERTINENT : C\'est le pivot conceptuel du texte. Socrate oppose le savoir-faire méthodique (transposable à tout objet) à une force extérieure qui agit sur le poète sans lui appartenir.'
        },
        {
          id: 'an1_2', segRef: 2, pertinent: true, category: 'Procédé / Image',
          statement: 'La métaphore de la chaîne d\'anneaux de fer traduit une causalité verticale et passive : chaque maillon (Muse → poète → rhapsode → spectateur) ne fait que transmettre une énergie reçue.',
          explanation: 'PERTINENT : L\'image physique du magnétisme n\'est pas décorative ; elle démontre que l\'activité apparente de l\'artiste est en réalité une passivité conductrice.'
        },
        {
          id: 'an1_3', segRef: 3, pertinent: false, category: 'Contresens majeur',
          statement: 'En qualifiant le poète de « chose légère, ailée et sacrée », Socrate célèbre la supériorité intellectuelle absolue du poète sur le philosophe.',
          explanation: 'NON PERTINENT (Contresens) : Cet éloge lyrique est profondément ironique et ambivalent ! La sacralité se paie de l\'éviction de la raison (ekphrôn). Pour Platon, créer sans raison ni science (epistèmè) reste inférieur au logos philosophique.'
        },
        {
          id: 'an1_4', segRef: 3, pertinent: true, category: 'Lexique & Concept',
          statement: 'Le rythme ternaire « légère, ailée et sacrée » suivi de la privation de raison (ekphrôn) installe un paradoxe fondamental : la grandeur du poème repose sur la dépossession du sujet.',
          explanation: 'PERTINENT : Tu lies finement un procédé stylistique (gradation ternaire / éloge éthéré) à son renversement logique (la perte de l\'intellect comme condition nécessaire du chant).'
        },
        {
          id: 'an1_5', segRef: 2, pertinent: false, category: 'Paraphrase plate',
          statement: 'Platon explique que la pierre d\'Héraclée est une pierre qui attire des anneaux en fer et que cela forme une longue chaîne.',
          explanation: 'NON PERTINENT (Paraphrase) : Répéter le contenu littéral de l\'image sans analyser ce qu\'elle signifie pour les arcanes de la création ne rapporte aucun point en CPGE.'
        },
        {
          id: 'an1_6', segRef: 4, pertinent: true, category: 'Arcanes de la création',
          statement: 'La comparaison avec les « devins et prophètes » fait de l\'artiste un simple « ministre » (interprète) : le véritable auteur de l\'œuvre n\'est pas l\'homme mais le dieu.',
          explanation: 'PERTINENT : Cette décentration de l\'auteur éclaire directement le thème : l\'arcane créateur demeure impénétrable à celui-là même qui prononce les vers.'
        },
        {
          id: 'an1_7', segRef: 3, pertinent: false, category: 'Anachronisme',
          statement: 'Platon fonde ici le manifeste du génie romantique moderne, qui revendique son indépendance absolue contre les règles académiques.',
          explanation: 'NON PERTINENT (Anachronisme) : Même si les romantiques reliront l\'Ion pour glorifier l\'inspiration, Platon ne défend pas un génie autonome : il soumet l\'inspiré au dieu et le disqualifie sur le plan rationnel.'
        },
        {
          id: 'an1_8', segRef: 4, pertinent: false, category: 'Erreur terminologique',
          statement: 'Ce passage illustre le concept platonicien de la mimèsis du troisième rang et la condamnation morale de la tragédie.',
          explanation: 'NON PERTINENT (Confusion d\'œuvre) : La mimèsis du troisième rang appartient au livre X de La République (597e), pas à l\'Ion ! Dans l\'Ion, la création est interrogée sous l\'angle de l\'inspiration (entheos) face à la technè.'
        }
      ],
      problematiques: [
        {
          text: 'Comment Socrate retourne-t-il l\'éloge apparent de l\'inspiration divine en une dépossession radicale du créateur, privé de raison et de savoir ?',
          correct: true,
          explain: 'Excellent : cette problématique saisit l\'ironie socratique et articule exactement le passage au thème des arcanes de la création.'
        },
        {
          text: 'Comment fonctionne le phénomène physique du magnétisme chez les Grecs anciens ?',
          correct: false,
          explain: 'Hors-sujet descriptif : l\'aimant est une analogie philosophique pour penser l\'origine de la poésie, pas un cours de physique antique.'
        },
        {
          text: 'Pourquoi Platon souhaite-t-il bannir Homère de la Cité idéale à cause de l\'immoralité de ses personnages ?',
          correct: false,
          explain: 'Confusion d\'œuvre : il s\'agit ici de l\'Ion (procès de la technè), non du bannissement politique de La République X.'
        }
      ],
      miniCommentPrompt: 'En 3 à 5 lignes, explique le paradoxe de l\'inspiration dans cet extrait (aimant, perte de raison, statut de ministre).',
      miniCommentKeywords: [
        { concept: 'Métaphore de l\'aimant / chaîne', words: ['aimant', 'heraclee', 'chaine', 'anneau', 'magnet'] },
        { concept: 'Absence de technè / perte de raison', words: ['techne', 'raison', 'ekphron', 'deposses', 'savoir', 'art'] },
        { concept: 'Origine divine / ambiguïté', words: ['dieu', 'divin', 'ironi', 'paradox', 'ministre', 'interprete'] }
      ],
      modelPlan: [
        'I. La substitution du magnétisme à la technè : une création sans méthode (seg. [1]–[2]).',
        'II. L\'ambivalence de l\'éloge sacré : créer suppose de perdre sa raison (seg. [3]).',
        'III. L\'effacement de l\'auteur humain : le poète simple porte-voix du dieu (seg. [4]).'
      ],
      modelSynthesis: 'Dans cet extrait décisif de l\'Ion, Socrate arrache la création poétique au domaine maîtrisable de la technè pour la soumettre à une puissance divine (theia dunamis) comparée à l\'aimant d\'Héraclée. Si l\'éloge du poète, « chose légère, ailée et sacrée », flatte d\'abord la vanité d\'Ion, il opère en réalité une destitution intellectuelle : le créateur ne produit que privé de raison (ekphrôn), simple « ministre » traversé par une voix qui le dépasse. L\'arcane créateur réside ainsi hors du sujet, dans une transcendance qui interdit à l\'artiste de rendre raison de son propre chef-d\'œuvre.'
    },

    // =========================================================================
    // 2. PLATON — ION (535b–536a) : TRANSE ET CALCUL FINANCIER D'ION
    // =========================================================================
    {
      id: 'an2',
      work: 'Platon · Ion',
      badge: 'Platon · Ion (535b–536a)',
      title: 'Larmes de l\'extase et rire de la recette : la duplicité du rhapsode',
      concoursTag: 'Programme',
      color: '#1CB0F6',
      recommendedSec: 180,
      context: 'Socrate demande à Ion ce qu\'il éprouve lorsqu\'il déclame les scènes pathétiques d\'Homère devant vingt mille spectateurs.',
      segments: [
        { id: 1, text: 'SOCRATE : Quand tu récites bien des vers épiques et que tu frappes le plus de stupeur les spectateurs, es-tu alors dans ton bon sens, ou bien n\'es-tu pas hors de toi-même, et ton âme inspirée ne croit-elle pas assister aux événements mêmes dont tu parles, à Ithaque ou à Troie ?' },
        { id: 2, text: 'ION : Quelle preuve manifeste tu apportes, Socrate ! Car lorsque je récite quelque passage pitoyable, mes yeux se remplissent de larmes ; et si c\'est un récit effrayant ou terrible, mes cheveux se dressent d\'épouvante et mon cœur bondit.' },
        { id: 3, text: 'SOCRATE : Et sais-tu bien que vous produisez exactement les mêmes effets sur la plupart des spectateurs ?' },
        { id: 4, text: 'ION : Je le sais parfaitement : car chaque fois, du haut de mon estrade, je les observe en train de pleurer, de lancer des regards terribles et de frémir à l\'unisson. Il me faut en effet faire très attention à eux : si je les fais pleurer, c\'est moi qui rirai de l\'argent que je recevrai ; si je les fais rire, c\'est moi qui pleurerai l\'argent perdu.' }
      ],
      items: [
        {
          id: 'an2_1', segRef: 2, pertinent: true, category: 'Procédé stylistique',
          statement: 'L\'accumulation de symptômes physiques (larmes, cheveux dressés, cœur qui bondit) montre une contagion émotionnelle qui court-circuite la réflexion rationnelle.',
          explanation: 'PERTINENT : Le corps du rhapsode est livré aux affects ; Socrate prépare ainsi sa critique de l\'irrationalité spectaculaire.'
        },
        {
          id: 'an2_2', segRef: 4, pertinent: true, category: 'Procédé / Chiasme',
          statement: 'Le chiasme final (« si je les fais pleurer, c\'est moi qui rirai… si je les fais rire, c\'est moi qui pleurerai ») révèle le cynisme vénal caché sous la prétendue transe sacrée.',
          explanation: 'PERTINENT : Magnifique repérage ! Ce chiasme antithétique brise d\'un seul coup l\'aura mystique : Ion reste parfaitement lucide dès qu\'il s\'agit de sa caisse.'
        },
        {
          id: 'an2_3', segRef: 4, pertinent: true, category: 'Lien transversal (Zola / Woolf)',
          statement: 'L\'irruption de l\'argent (« l\'argent que je recevrai ») démystifie l\'idéal d\'un art purement éthéré et annonce les tensions matérielles chez Zola (Naudet/Fagerolles) et Woolf (les 500 £).',
          explanation: 'PERTINENT : C\'est un pont transversal en or pour la dissertation : même dans le dialogue platonicien sur l\'inspiration divine, la création reste prise dans une économie du spectacle.'
        },
        {
          id: 'an2_4', segRef: 4, pertinent: false, category: 'Contresens',
          statement: 'L\'aveu d\'Ion prouve qu\'il possède finalement une véritable technè scientifique reconnue et validée par Socrate.',
          explanation: 'NON PERTINENT (Contresens) : Guetter les réactions de la foule pour gagner de l\'argent n\'est pas une technè philosophique ; c\'est de la routine flatteuse (comme la sophistique) qui contredit sa propre prétention à l\'extase pure.'
        },
        {
          id: 'an2_5', segRef: 1, pertinent: true, category: 'Méthode socratique',
          statement: 'Par ses questions orientées (« n\'es-tu pas hors de toi-même ? »), Socrate pratique la maïeutique ironique pour amener Ion à avouer lui-même son absence de maîtrise.',
          explanation: 'PERTINENT : L\'analyse de la forme dialoguée est essentielle chez Platon : Socrate ne professe pas un cours, il piège son interlocuteur par ses propres aveux.'
        },
        {
          id: 'an2_6', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Ion répond à Socrate qu\'il pleure quand l\'histoire est triste et qu\'il a peur quand elle est effrayante.',
          explanation: 'NON PERTINENT (Paraphrase) : Simple reformulation sans aucune valeur analytique. Il faut dégager le sens philosophique : la soumission du corps à l\'illusion.'
        },
        {
          id: 'an2_7', segRef: 3, pertinent: false, category: 'Confusion conceptuelle',
          statement: 'Socrate fait ici l\'éloge de la catharsis, qui purifie sainement les spectateurs grâce à la terreur et à la pitié.',
          explanation: 'NON PERTINENT (Confusion Platon/Aristote) : La catharsis purificatrice est la thèse d\'ARISTOTE dans la Poétique ! Platon, au contraire, juge cette contagion émotionnelle dangereuse et aliénante.'
        },
        {
          id: 'an2_8', segRef: 4, pertinent: false, category: 'Hors-sujet biographique',
          statement: 'Cet extrait sert surtout à expliquer le prix exact des billets de théâtre à Athènes au Ve siècle avant notre ère.',
          explanation: 'NON PERTINENT (Hors-sujet) : L\'argent n\'est pas un détail historique anecdotique ; il dévoile l\'hypocrisie structurale du rhapsode entre transe exhibée et calcul intéressé.'
        }
      ],
      problematiques: [
        {
          text: 'Comment l\'aveu final d\'Ion dévoile-t-il la contradiction comique entre l\'extase mystique revendiquée et le calcul mercantile du spectaculaire ?',
          correct: true,
          explain: 'Parfait : la problématique unit la première moitié (transe corporelle) et la chute ironique (calcul financier).'
        },
        {
          text: 'Ion est-il un bon acteur capable d\'émouvoir son public ?',
          correct: false,
          explain: 'Question fermée et superficielle : on répondrait simplement « oui », ce qui tue toute analyse philosophique.'
        },
        {
          text: 'Pourquoi Socrate admire-t-il le sens des affaires du rhapsode ?',
          correct: false,
          explain: 'Contresens total : Socrate ironise sur cette vénalité qui ruine la noblesse prétendue de l\'art rhapsodique.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes comment le chiasme final d\'Ion retourne tout le passage sur la transe inspirée.',
      miniCommentKeywords: [
        { concept: 'Transe / émotion contagieuse', words: ['transe', 'larme', 'emotion', 'corps', 'extase', 'contagion', 'spectateur'] },
        { concept: 'Chiasme / argent / calcul', words: ['chiasme', 'argent', 'recette', 'calcul', 'interet', 'lucid', 'cynis'] },
        { concept: 'Ironie / démystification', words: ['ironi', 'contradict', 'demystif', 'duplicit', 'hypocri', 'illusion'] }
      ],
      modelPlan: [
        'I. La mise en scène de l\'extase : le corps possédé du rhapsode et la contagion du public (seg. [1]–[3]).',
        'II. La chute comique : le regard froid « du haut de l\'estrade » et le chiasme vénal (seg. [4]).',
        'III. Enjeu sur la création : l\'arcane du spectacle oscille entre transe irréfléchie et manipulation marchande.'
      ],
      modelSynthesis: 'Alors que Socrate conduit habilement Ion à confirmer sa dépossession émotionnelle — larmes, frissons et contagion d\'une foule entière —, la réplique finale du rhapsode fissure brutalement ce mythe inspiré. Par un chiasme saisissant opposant les pleurs du public au rire de sa propre recette, Ion avoue surveiller froidement son auditoire « du haut de son estrade ». Platon dévoile ainsi l\'envers peu glorieux de l\'arcane spectaculaire : derrière l\'aura sacrée se dissimule un calcul intéressé qui ne relève ni de la vraie science ni même d\'une inspiration sincère.'
    },

    // =========================================================================
    // 3. PLATON — RÉPUBLIQUE X (596d–597e) : MIROIR & TROIS LITS
    // =========================================================================
    {
      id: 'an3',
      work: 'Platon · Rép. X',
      badge: 'Platon · République X (596d–597e)',
      title: 'Le miroir tournant et la hiérarchie ontologique des trois lits',
      concoursTag: 'Programme',
      color: '#0099E5',
      recommendedSec: 180,
      context: 'Pour définir la nature exacte de l\'imitation (mimèsis), Socrate propose à Glaucon une expérience de pensée vertigineuse puis distingue trois types de producteurs.',
      segments: [
        { id: 1, text: 'Tu pourrais toi-même fabriquer toutes choses très vite : prends un miroir et promène-le de tous côtés ; en un rien de temps tu feras le soleil et les astres du ciel, la terre, toi-même, les animaux et les plantes.' },
        { id: 2, text: '— Oui, dit Glaucon, des objets apparents (phainomena), mais sans aucune réalité véritable. — Fort bien ! Car c\'est au nombre de ces ouvriers-là qu\'appartient aussi le peintre.' },
        { id: 3, text: 'Il existe donc trois sortes de lits : l\'un qui est dans la nature, et dont nous dirons, je pense, que Dieu est l\'auteur (phutourgos) ; un second que fabrique le menuisier (dèmiourgos) ; un troisième que fait le peintre (mimètès).' },
        { id: 4, text: 'C\'est donc à l\'auteur d\'un produit éloigné de trois rangs de la nature que tu donnes le nom d\'imitateur ? — Précisément. — Tel sera donc aussi le poète tragique, puisqu\'il est imitateur : il vient par nature au troisième rang après le roi et la vérité.' }
      ],
      items: [
        {
          id: 'an3_1', segRef: 1, pertinent: true, category: 'Procédé / Expérience de pensée',
          statement: 'L\'expérience du miroir tournant démontre par l\'absurde que la facilité universelle de l\'imitateur prouve son néant ontologique : reproduire tout en un instant, c\'est ne rien créer réellement.',
          explanation: 'PERTINENT : C\'est la force logique de l\'argument : la vitesse et l\'universalité du geste (« en un rien de temps ») disqualifient l\'art mimétique comme tour de prestidigitation.'
        },
        {
          id: 'an3_2', segRef: 3, pertinent: true, category: 'Hiérarchie ontologique',
          statement: 'La tripartition Dieu (phutourgos / Idée) > Menuisier (dèmiourgos / objet sensible) > Peintre (mimètès / apparence) place l\'artiste EN DESSOUS de l\'artisan manuel.',
          explanation: 'PERTINENT : Capital ! Platon renverse notre hiérarchie moderne qui glorifie l\'artiste au-dessus de l\'ouvrier : le menuisier contemple l\'Idée, le peintre ne copie que le reflet.'
        },
        {
          id: 'an3_3', segRef: 4, pertinent: true, category: 'Glissement argumentatif',
          statement: 'Le passage final du peintre au « poète tragique » révèle la véritable cible du livre X : c\'est Homère et la tragédie, piliers de l\'éducation grecque, que Platon détrône.',
          explanation: 'PERTINENT : Remarquable sens de la stratégie du texte ! La peinture sert de paradigme visuel limpide pour abattre ensuite le prestige culturel du poète.'
        },
        {
          id: 'an3_4', segRef: 3, pertinent: false, category: 'Contresens d\'ordre',
          statement: 'Dans cette hiérarchie, le peintre occupe le deuxième rang juste après Dieu, parce qu\'il travaille avec son imagination plutôt qu\'avec ses mains.',
          explanation: 'NON PERTINENT (Contresens grave) : C\'est exactement l\'inverse ! Le menuisier occupe le 2e rang (copie de l\'Idée), et le peintre/poète chute au 3e rang (copie de copie, simulacre d\'apparence).'
        },
        {
          id: 'an3_5', segRef: 2, pertinent: true, category: 'Lexique philosophique',
          statement: 'L\'opposition entre « objets apparents » (phainomena) et « réalité véritable » (alètheia) réduit la création mimétique à une production d\'illusions (phantasma).',
          explanation: 'PERTINENT : La précision conceptuelle (apparence vs être) est exactement ce qui distingue une copie Major à X-ENS ou Mines-Ponts.'
        },
        {
          id: 'an3_6', segRef: 1, pertinent: false, category: 'Paraphrase',
          statement: 'Socrate conseille à Glaucon de prendre un miroir pour voir le soleil, les animaux et les plantes autour de lui.',
          explanation: 'NON PERTINENT (Paraphrase naïve) : Socrate ne donne pas un conseil optique ! Il construit un raisonnement par l\'absurde pour démasquer le faux démiurge.'
        },
        {
          id: 'an3_7', segRef: 4, pertinent: false, category: 'Hors-programme',
          statement: 'Ce passage prépare directement le récit du mythe d\'Er sur la réincarnation des âmes, qui constitue le cœur du programme CPGE.',
          explanation: 'NON PERTINENT (Piège programme mortel) : Le mythe d\'Er (608c–621d) est STRICTEMENT HORS-PROGRAMME ! Le texte au programme s\'arrête en 608b.'
        },
        {
          id: 'an3_8', segRef: 3, pertinent: false, category: 'Anachronisme / Contresens',
          statement: 'Platon anticipe ici le réalisme de Zola en exigeant que le peintre copie fidèlement la nature telle qu\'elle apparaît à l\'œil.',
          explanation: 'NON PERTINENT (Contresens) : Platon reproche justement au peintre de copier l\'apparence sensible (l\'œil est trompeur) au lieu d\'accéder à l\'Idée intelligible !'
        }
      ],
      problematiques: [
        {
          text: 'Comment Platon détrône-t-il la prétention démiurgique de l\'artiste en réduisant la création mimétique à un reflet du troisième rang ?',
          correct: true,
          explain: 'Exact : la problématique unit le miroir (fausse toute-puissance) et les trois lits (dégradation ontologique).'
        },
        {
          text: 'Pourquoi le menuisier fabrique-t-il des meubles plus solides que ceux du peintre ?',
          correct: false,
          explain: 'Trivial et réducteur : l\'enjeu n\'est pas la solidité matérielle d\'un lit, mais le rapport ontologique à l\'Idée et à la vérité.'
        },
        {
          text: 'En quoi le miroir prouve-t-il que tout homme peut devenir un grand poète ?',
          correct: false,
          explain: 'Contresens : Socrate montre ironiquement que si imiter suffisait à créer, un miroir ferait aussi bien que le peintre.'
        }
      ],
      miniCommentPrompt: 'Résume en 3 à 5 lignes le renversement opéré par Platon entre le menuisier et l\'artiste à travers les images du miroir et des trois lits.',
      miniCommentKeywords: [
        { concept: 'Miroir / apparence', words: ['miroir', 'apparen', 'illusion', 'reflet', 'phainomena', 'simulacre'] },
        { concept: 'Trois lits / 3e rang', words: ['trois', '3e', 'troisieme', 'rang', 'idee', 'menuisier', 'demiourgos'] },
        { concept: 'Déclassement artiste / poète', words: ['peintre', 'poete', 'tragiq', 'verite', 'mimesis', 'imitat'] }
      ],
      modelPlan: [
        'I. L\'illusion de la toute-puissance créatrice : le piège ironique du miroir tournant (seg. [1]–[2]).',
        'II. La rétrogradation ontologique : les trois lits et la supériorité de l\'artisan sur l\'artiste (seg. [3]).',
        'III. La cible politique et culturelle : du peintre au poète tragique, éloigné de trois rangs de la vérité (seg. [4]).'
      ],
      modelSynthesis: 'Par l\'expérience provocatrice du miroir tournant, Socrate ruine d\'emblée le mythe d\'une création artistique quasi divine : reproduire instantanément le cosmos ne produit que des apparences (phainomena) vides d\'être. La théorie des trois lits formalise ce déclassement ontologique en subordonnant l\'imitateur (mimètès) non seulement à Dieu (phutourgos de l\'Idée), mais même au menuisier (dèmiourgos). En étendant ce verdict du peintre au poète tragique, Platon fait de la mimèsis l\'antithèse de la vérité : l\'arcane de l\'art n\'est qu\'un mirage au troisième rang.'
    },

    // =========================================================================
    // 4. PLATON — RÉPUBLIQUE X (605c–608b) : PITIÉ TRAGIQUE & EXIL COURONNÉ
    // =========================================================================
    {
      id: 'an4',
      work: 'Platon · Rép. X',
      badge: 'Platon · République X (605c–608b)',
      title: 'La corruption des honnêtes gens et le bannissement conditionnel de la poésie',
      concoursTag: 'Programme',
      color: '#0099E5',
      recommendedSec: 180,
      context: 'Après la critique ontologique, Socrate formule le « plus grave chef d\'accusation » contre la poésie — son emprise affective — avant de prononcer la sentence finale.',
      segments: [
        { id: 1, text: 'Nous n\'avons pas encore formulé le plus grave chef d\'accusation contre la poésie : son pouvoir de corrompre même les honnêtes gens, à de très rares exceptions près, est assurément chose redoutable.' },
        { id: 2, text: 'Quand nous écoutons Homère ou un poète tragique imitant un héros dans l\'affliction qui s\'abandonne aux lamentations, tu sais que nous éprouvons du plaisir, nous nous laissons entraîner et nous louons comme un bon poète celui qui nous met le mieux dans cet état.' },
        { id: 3, text: 'Pourtant, dans nos propres malheurs, nous mettons notre point d\'honneur à rester calmes et maîtres de nous. Ainsi, en nourrissant et en fortifiant la partie plaintive de notre âme au spectacle des maux d\'autrui, il n\'est pas facile de la contenir dans nos propres épreuves.' },
        { id: 4, text: 'Il ne faut donc admettre dans la cité que les hymnes aux dieux et les éloges des gens de bien. Mais si la poésie imitative et ses défenseurs prouvent en prose qu\'elle est non seulement agréable, mais utile aux États et à la vie humaine, nous les écouterons avec bienveillance.' }
      ],
      items: [
        {
          id: 'an4_1', segRef: 1, pertinent: true, category: 'Enjeu psychologique & politique',
          statement: 'Le « plus grave chef d\'accusation » déplace le débat de la vérité (épistémologie) vers la santé de l\'âme (éthique) : même l\'élite morale est vulnérable au charme poétique.',
          explanation: 'PERTINENT : Tu repères la progression majeure du livre X : le faux n\'est pas seulement une erreur intellectuelle, il devient un poison psychique et civique.'
        },
        {
          id: 'an4_2', segRef: 2, pertinent: true, category: 'Paradoxe du spectateur',
          statement: 'Le paradoxe d\'un « plaisir » pris aux lamentations d\'autrui révèle une duplicité morale : le spectacle suspend la censure de la raison (logistikon) sous couvert de fiction.',
          explanation: 'PERTINENT : Très fin ! La fiction sert d\'alibi (« ce ne sont pas mes malheurs »), ce qui permet aux passions basses de prospérer en douce.'
        },
        {
          id: 'an4_3', segRef: 4, pertinent: true, category: 'Nuance capitale (Piège évité)',
          statement: 'Loin d\'un bannissement totalitaire sans nuance, Socrate conserve les hymnes et éloges ET laisse la porte ouverte à un retour de la poésie si elle prouve son utilité en prose.',
          explanation: 'PERTINENT : C\'est LA nuance qui fait passer une copie de 12 à 18/20 ! Beaucoup de candidats écrivent bêtement « Platon chasse toute poésie définitivement ».'
        },
        {
          id: 'an4_4', segRef: 4, pertinent: false, category: 'Contresens / Simplification',
          statement: 'Platon interdit absolument toute forme de poésie et de musique dans la Cité sans aucune exception ni possibilité de défense.',
          explanation: 'NON PERTINENT (Contresens classique) : Le texte dit explicitement le contraire ! Il garde les hymnes aux dieux et éloges des gens de bien, et invite les défenseurs de la poésie à plaider sa cause en prose (607d).'
        },
        {
          id: 'an4_5', segRef: 3, pertinent: true, category: 'Anthropologie platonicienne',
          statement: 'La métaphore organique (« nourrissant et fortifiant la partie plaintive ») montre que la réception esthétique modèle durablement le caractère : l\'art façonne l\'âme comme une habitude.',
          explanation: 'PERTINENT : L\'image de la nourriture renvoie à la tripartition de l\'âme ; le plaisir esthétique n\'est jamais neutre ni sans conséquence éthique.'
        },
        {
          id: 'an4_6', segRef: 4, pertinent: false, category: 'Hors-sujet / Anachronisme',
          statement: 'En exigeant que la défense de la poésie se fasse « en prose », Platon montre qu\'il préfère le roman naturaliste moderne à la poésie en vers.',
          explanation: 'NON PERTINENT (Anachronisme) : La « prose » désigne ici le discours argumenté rationnel (logos philosophique), privé des charmes séducteurs du rythme et du mètre — certainement pas le roman du XIXe siècle !'
        },
        {
          id: 'an4_7', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Quand les gens écoutent Homère, ils aiment bien quand les héros pleurent et ils trouvent que le poète est bon.',
          explanation: 'NON PERTINENT (Paraphrase familière) : Non seulement c\'est de la paraphrase plate, mais le registre (« ils aiment bien ») est inacceptable en CPGE.'
        },
        {
          id: 'an4_8', segRef: 3, pertinent: false, category: 'Confusion de doctrine',
          statement: 'Platon rejoint ici la thèse stoïcienne tardive selon laquelle la pitié au théâtre purge l\'âme et renforce le courage civique.',
          explanation: 'NON PERTINENT (Double contresens) : La purgation des passions vient d\'Aristote (catharsis), et Platon affirme exactement l\'inverse : pleurer au théâtre AFFAIBLIT le courage réel.'
        }
      ],
      problematiques: [
        {
          text: 'Pourquoi la séduction affective de la poésie menace-t-elle l\'équilibre de l\'âme au point d\'imposer un exil civique, pourtant assorti d\'une clause de retour rationnel ?',
          correct: true,
          explain: 'Magistral : la problématique intègre à la fois le danger psychopolitique et l\'ouverture finale (607d).'
        },
        {
          text: 'Pourquoi Platon déteste-t-il les artistes et veut-il instaurer une dictature culturelle ?',
          correct: false,
          explain: 'Caricatural et anachronique : Platon avoue sa tendresse d\'enfance pour Homère (595b) et laisse place au débat rationnel.'
        },
        {
          text: 'Comment les Grecs réagissaient-ils devant les pièces tragiques d\'Homère ?',
          correct: false,
          explain: 'Erreur factuelle + question descriptive : Homère est poète épique (père des tragiques), pas dramaturge au sens strict, et la question manque l\'enjeu moral.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes pourquoi le verdict final de Platon est à la fois sévère (danger psychique) et nuancé (clause de 607d).',
      miniCommentKeywords: [
        { concept: 'Corruption de l\'âme / passions', words: ['ame', 'passion', 'plainti', 'corromp', 'raison', 'pleur', 'plaisir'] },
        { concept: 'Exceptions (hymnes / éloges)', words: ['hymne', 'eloge', 'dieu', 'exception', 'cite'] },
        { concept: 'Défense en prose / utilité', words: ['prose', 'utile', 'utilite', 'retour', 'nuance', 'condition', 'defense'] }
      ],
      modelPlan: [
        'I. L\'accusation psychique : le plaisir pervers des larmes fictives (seg. [1]–[2]).',
        'II. La porosité entre fiction et vie réelle : l\'affaiblissement de la maîtrise de soi (seg. [3]).',
        'III. Un exil philosophique, non dogmatique : filtrage civique et appel à une défense rationnelle en prose (seg. [4]).'
      ],
      modelSynthesis: 'L\'ultime grief de La République X touche au pouvoir formatif — et déformatif — des émotions esthétiques : en jouissant sans retenue des plaintes d\'un héros fictif, même l\'homme vertueux « nourrit » la part irrationnelle de son âme et compromet sa fermeté face aux épreuves réelles. Pourtant, loin d\'une censure aveugle, Socrate préserve les hymnes et les éloges, et soumet l\'éventuel retour de la poésie à une justification rationnelle « en prose » : c\'est à la raison, non au charme, de juger l\'utilité créatrice.'
    },

    // =========================================================================
    // 5. ÉMILE ZOLA — L'ŒUVRE (CHAP. III) : LE RÊVE DÉMIURGIQUE DE CLAUDE
    // =========================================================================
    {
      id: 'an5',
      work: 'Zola · L\'Œuvre',
      badge: 'Zola · L\'Œuvre (Chap. III)',
      title: '« Faire des hommes, la seule façon d\'être Dieu ! » : l\'hybris de l\'atelier',
      concoursTag: 'Programme',
      color: '#FF9600',
      recommendedSec: 180,
      context: 'Lors d\'un jeudi chaleureux chez Pierre Sandoz, les jeunes artistes de la bande s\'enflamment sur l\'art moderne. Claude Lantier expose sa foi démiurgique en la peinture.',
      segments: [
        { id: 1, text: 'Ah ! tout voir et tout peindre ! s\'écriait Claude, les yeux flambants, les mains tremblantes d\'un désir d\'étreinte. Il faudrait des lieues de murailles, les gares, les halles, les mairies, tout ce que nos ingénieurs bâtissent, pour y jeter la vie moderne telle qu\'elle passe !' },
        { id: 2, text: 'La vie telle qu\'elle passe dans les rues, la vie des pauvres et des riches, aux marchés, aux courses, sur les boulevards, au fond des ruelles populeuses : tous les métiers en branle, toutes les passions remises debout, sous le plein jour !' },
        { id: 3, text: 'Oui, toute la vie moderne ! Faire des hommes, la seule façon d\'être Dieu ! Et il riait d\'un rire de géant, convaincu que sa main allait enfanter un monde entier à grands coups de brosse.' },
        { id: 4, text: 'Mais déjà, à la seconde même où sa voix tombait, une ombre brusque passait sur son front : il songeait à sa grande toile ébauchée rue de la Condamine, où un morceau résistait depuis trois semaines, rebelle, mort sous ses doigts.' }
      ],
      items: [
        {
          id: 'an5_1', segRef: 3, pertinent: true, category: 'Thème / Hybris créatrice',
          statement: 'L\'exclamation « Faire des hommes, la seule façon d\'être Dieu ! » montre que l\'artiste moderne se substitue au Créateur divin : la peinture devient un acte prométhéen d\'enfantement.',
          explanation: 'PERTINENT : Formule phare du roman ! Chez Zola, la création sécularisée hérite de l\'ambition absolue de Dieu — ce qui annonce la chute tragique de Claude.'
        },
        {
          id: 'an5_2', segRef: 1, pertinent: true, category: 'Procédé stylistique',
          statement: 'L\'énumération hyperbolique (« des lieues de murailles », « tout voir et tout peindre », « tous les métiers ») traduit la démesure totalisante d\'un idéal impossible à contenir sur une toile.',
          explanation: 'PERTINENT : L\'analyse stylistique révèle déjà la cause de l\'échec futur : vouloir étreindre « toute la vie » condamne le peintre à l\'inachèvement.'
        },
        {
          id: 'an5_3', segRef: 4, pertinent: true, category: 'Structure / Contraste dramatique',
          statement: 'La rupture introduite par « Mais déjà » et l\'antithèse entre le « rire de géant » et le « morceau mort sous ses doigts » annoncent tragiquement l\'impuissance créatrice de Claude.',
          explanation: 'PERTINENT : Le texte contient en germe toute la courbe du roman : l\'exaltation verbale se heurte immédiatement à la résistance matérielle de la matière picturale.'
        },
        {
          id: 'an5_4', segRef: 1, pertinent: true, category: 'Esthétique moderne / XIXe s.',
          statement: 'En invoquant « les gares, les halles » et « nos ingénieurs », Claude inscrit la création dans la modernité industrielle et le « plein jour », en rupture avec les sujets académiques.',
          explanation: 'PERTINENT : Contexte esthétique impeccable (révolution naturaliste et impressionniste contre la peinture d\'histoire du Salon officiel).'
        },
        {
          id: 'an5_5', segRef: 3, pertinent: false, category: 'Confusion de personnage',
          statement: 'C\'est Pierre Sandoz qui prononce ici cette profession de foi mégalomane, ce qui prouve son échec final comme romancier.',
          explanation: 'NON PERTINENT (Confusion de personnage) : C\'est CLAUDE LANTIER qui s\'exalte ainsi ! Sandoz, bien qu\'ambitieux (son cycle romanesque), travaille avec méthode et achève ses livres sans sombrer dans la folie.'
        },
        {
          id: 'an5_6', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Claude a envie de peindre les pauvres, les riches, les marchés, les courses et les rues de Paris.',
          explanation: 'NON PERTINENT (Paraphrase) : Énumérer ce que Claude énumère déjà n\'apporte aucune analyse. Il faut commenter la visée totalisante et démocratique du réalisme.'
        },
        {
          id: 'an5_7', segRef: 3, pertinent: false, category: 'Contresens religieux',
          statement: 'Zola défend ici une conception platonicienne de l\'inspiration : Claude attend passivement qu\'une Muse lui dicte ses coups de pinceau.',
          explanation: 'NON PERTINENT (Contresens) : Tout oppose Claude au rhapsode passif d\'Ion ! Claude veut conquérir la création par sa propre puissance charnelle (« ses mains », « enfanter ») en rivalisant avec Dieu, pas en lui servant de canal.'
        },
        {
          id: 'an5_8', segRef: 4, pertinent: false, category: 'Erreur factuelle sur le roman',
          statement: 'L\'échec pressenti ici vient uniquement du fait que Claude refuse de travailler et préfère mener une vie mondaine comme Fagerolles.',
          explanation: 'NON PERTINENT (Contresens sur Claude) : Claude est au contraire un travailleur acharné et intègre ! Sa « fêlure » (génie incomplet) n\'est pas la paresse ni la mondanité (qui caractérisent Fagerolles).'
        }
      ],
      problematiques: [
        {
          text: 'En quoi l\'exaltation démiurgique de Claude contient-elle déjà le germe tragique de son impuissance face à la résistance du réel ?',
          correct: true,
          explain: 'Remarquable : elle saisit la tension exacte entre les segments [1–3] (ivresse créatrice) et le segment [4] (ombre et paralysie).'
        },
        {
          text: 'Quels bâtiments de Paris Claude aimerait-il décorer avec ses tableaux ?',
          correct: false,
          explain: 'Beaucoup trop superficiel et anecdotique.'
        },
        {
          text: 'Pourquoi Zola se moque-t-il des ingénieurs et de la vie moderne dans ce passage ?',
          correct: false,
          explain: 'Contresens : Zola et Claude célèbrent au contraire l\'architecture des ingénieurs et la modernité comme nouvelle beauté.'
        }
      ],
      miniCommentPrompt: 'Montre en 3 à 5 lignes comment Zola fait contraster l\'ambition divine de Claude et la menace immédiate de l\'échec.',
      miniCommentKeywords: [
        { concept: 'Démiurge / Dieu / tout peindre', words: ['dieu', 'demiurg', 'hybris', 'tout', 'enfanter', 'hyperbol', 'modern'] },
        { concept: 'Rupture / ombre / impuissance', words: ['ombre', 'mort', 'resist', 'echec', 'impuiss', 'felure', 'rupture', 'contraste'] }
      ],
      modelPlan: [
        'I. Un manifeste de la modernité totale : étreindre le monde contemporain en « plein jour » (seg. [1]–[2]).',
        'II. L\'hybris prométhéenne : créer comme enfantement rival de Dieu (seg. [3]).',
        'III. Le retournement tragique : la résistance muette de la matière et la faille intérieure (seg. [4]).'
      ],
      modelSynthesis: 'Dans cet élan lyrique du chapitre III, Claude incarne l\'ivresse démiurgique de l\'artiste moderne : accumulant les hyperboles (« tout voir et tout peindre », « des lieues de murailles »), il entend capter la totalité du réel contemporain jusqu\'à égaler Dieu par l\'enfantement pictural. Pourtant, Zola brise instantanément ce « rire de géant » par l\'irruption d\'une « ombre brusque » : dans le silence de l\'atelier, le morceau « mort sous ses doigts » révèle déjà la fêlure tragique entre un désir infini et une matière rebelle.'
    },

    // =========================================================================
    // 6. ÉMILE ZOLA — L'ŒUVRE (CHAP. V) : LE SCANDALE DU SALON DES REFUSÉS
    // =========================================================================
    {
      id: 'an6',
      work: 'Zola · L\'Œuvre',
      badge: 'Zola · L\'Œuvre (Chap. V)',
      title: 'Le rire meurtrier de la foule devant « Plein air » au Salon des Refusés',
      concoursTag: 'Programme',
      color: '#FF9600',
      recommendedSec: 180,
      context: 'Refusé au Salon officiel de 1863, Claude expose son grand tableau Plein air au Salon des Refusés. La réception publique tourne au lynchage hilarant.',
      segments: [
        { id: 1, text: 'Dès la porte, on entendait monter la clameur des rires, une gaieté montante, contagieuse, qui finissait par emplir la salle entière devant la grande toile de Claude.' },
        { id: 2, text: 'Cette femme nue couchée sur l\'herbe, à côté d\'un monsieur en veston de velours, baignée d\'une lumière crue aux reflets bleutés, scandalisait les yeux habitués aux sauces bitumineuses de l\'École.' },
        { id: 3, text: 'Les bourgeois se tenaient les côtes, les dames détournaient la tête en gloussant, les peintres officiels haussaient les épaules avec une pitié méprisante : on n\'avait jamais vu une farce pareille !' },
        { id: 4, text: 'Debout dans un coin, pâle, Claude recevait chaque éclat de rire comme un soufflet en plein visage ; seul, dans la cohue, un vieux maître comme Bongrand s\'arrêtait, troublé par la puissance violente de ce morceau de chair vivante.' }
      ],
      items: [
        {
          id: 'an6_1', segRef: 2, pertinent: true, category: 'Référence historique & esthétique',
          statement: 'Le tableau Plein air renvoie directement au scandale historique du Déjeuner sur l\'herbe de Manet (1863) : le choc naît du contraste entre une esthétique neuve (lumière crue) et les conventions académiques (« sauces bitumineuses »).',
          explanation: 'PERTINENT : Référence culturelle indispensable sur Zola ! La péjoration « sauces bitumineuses » montre que le narrateur prend esthétiquement parti contre l\'académisme.'
        },
        {
          id: 'an6_2', segRef: 1, pertinent: true, category: 'Procédé stylistique / Gradation',
          statement: 'La gradation sonore (« clameur », « gaieté montante, contagieuse », « emplir la salle entière ») transforme le public en une meute irrationnelle qui écrase la singularité créatrice.',
          explanation: 'PERTINENT : Remarquable analyse de la réception sociale : la foule ne juge pas par raison, mais par conformisme contagieux.'
        },
        {
          id: 'an6_3', segRef: 4, pertinent: true, category: 'Violence symbolique & solitude',
          statement: 'La comparaison « comme un soufflet en plein visage » matérialise la douleur physique de l\'incompréhension, tandis que le trouble solitaire de Bongrand rappelle qu\'un novateur n\'est d\'abord reconnu que par ses pairs.',
          explanation: 'PERTINENT : Double finesse : le corps blessé du créateur ET le rôle crucial de Bongrand (le maître lucide qui perçoit le génie incomplet).'
        },
        {
          id: 'an6_4', segRef: 3, pertinent: false, category: 'Contresens d\'énonciation',
          statement: 'L\'exclamation « on n\'avait jamais vu une farce pareille ! » exprime le jugement personnel de Zola, qui trouve le tableau de Claude ridicule.',
          explanation: 'NON PERTINENT (Piège classique du discours indirect libre !) : Cette phrase est au DISCOURS INDIRECT LIBRE et reflète la bêtise de la foule bourgeoise, PAS l\'opinion de Zola !'
        },
        {
          id: 'an6_5', segRef: 3, pertinent: true, category: 'Discours indirect libre',
          statement: 'Par le discours indirect libre (« une farce pareille ! ») et les verbes animalisants (« gloussant »), Zola fait la satire acerbe du conformisme bourgeois qui confond innovation et provocation.',
          explanation: 'PERTINENT : Repérer le discours indirect libre et le mépris satirique (« gloussant ») est un signe immédiat d\'excellence littéraire.'
        },
        {
          id: 'an6_6', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Sur la toile de Claude, il y a une femme nue dans l\'herbe et un homme habillé en velours, et les gens rient beaucoup.',
          explanation: 'NON PERTINENT (Paraphrase pure) : Résumer le sujet du tableau sans analyser la rupture picturale ni la réception sociale ne vaut rien en analyse.'
        },
        {
          id: 'an6_7', segRef: 4, pertinent: false, category: 'Erreur sur les personnages',
          statement: 'Bongrand rit encore plus fort que les bourgeois car il est jaloux de la jeunesse de Claude et lui vole ses idées.',
          explanation: 'NON PERTINENT (Confusion Bongrand / Fagerolles) : Bongrand est le vieux maître loyal et lucide qui admire la vigueur de Claude ! C\'est FAGEROLLES qui pillera plus tard sa formule en l\'édulcorant.'
        },
        {
          id: 'an6_8', segRef: 1, pertinent: false, category: 'Hors-sujet',
          statement: 'Cet extrait illustre la thèse de Virginia Woolf selon laquelle les femmes peintres sont exclues des musées parisiens.',
          explanation: 'NON PERTINENT (Hors-sujet / Collage forcé) : Ici les dames bourgeoises font partie du public conformiste qui rit de Claude. Ne force jamais un parallèle avec Woolf quand le texte dit autre chose !'
        }
      ],
      problematiques: [
        {
          text: 'Comment le Salon des Refusés met-il à nu le malentendu tragique entre l\'audace solitaire du créateur novateur et la violence conformiste du public ?',
          correct: true,
          explain: 'Parfaitement ciblé : réception sociale, solitude de l\'avant-garde, et regard minoritaire du vrai connaisseur (Bongrand).'
        },
        {
          text: 'Pourquoi le tableau de Claude est-il techniquement raté et comique ?',
          correct: false,
          explain: 'Contresens : Bongrand y décèle une « puissance violente » ; le ridicule vient de l\'aveuglement du public.'
        },
        {
          text: 'Comment fonctionne l\'organisation administrative des expositions à Paris en 1863 ?',
          correct: false,
          explain: 'Pure question d\'histoire institutionnelle qui oublie le drame esthétique et stylistique du texte.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes l\'ironie de Zola envers la foule (discours indirect libre, satire) et le rôle du regard de Bongrand.',
      miniCommentKeywords: [
        { concept: 'Satire de la foule / conformisme', words: ['foule', 'bourgeois', 'conformis', 'satir', 'indirect libre', 'glouss', 'meute', 'academi'] },
        { concept: 'Blessure de Claude / innovation', words: ['soufflet', 'solitude', 'nouve', 'manet', 'lumiere', 'incomprehen'] },
        { concept: 'Regard lucide de Bongrand', words: ['bongrand', 'maitre', 'pair', 'puissance', 'reconna'] }
      ],
      modelPlan: [
        'I. La contagion du rire conformiste : la mise en accusation satirique du goût académique (seg. [1]–[3]).',
        'II. La rupture esthétique (l\'ombre de Manet) réduite à une « farce » par le discours indirect libre (seg. [2]–[3]).',
        'III. Le créateur blessé et le verdict des pairs : le soufflet public face au trouble solitaire de Bongrand (seg. [4]).'
      ],
      modelSynthesis: 'Scène calquée sur le scandale historique du Déjeuner sur l\'herbe de Manet, l\'épisode de Plein air expose la brutalité sociale de la réception artistique. Par une gradation sonore et l\'ironie du discours indirect libre (« une farce pareille ! »), Zola ridiculise un public conformiste incapable de tolérer la « lumière crue » hors des « sauces bitumineuses » de l\'École. Alors que chaque rire frappe Claude « comme un soufflet », seul le trouble du maître Bongrand atteste que la vérité d\'une création novatrice échappe d\'abord à la foule.'
    },

    // =========================================================================
    // 7. ÉMILE ZOLA — L'ŒUVRE (CHAP. IX & XII) : LUTTE CONTRE L'ANGE & ALLONS TRAVAILLER
    // =========================================================================
    {
      id: 'an7',
      work: 'Zola · L\'Œuvre',
      badge: 'Zola · L\'Œuvre (Chap. IX & XII)',
      title: 'De la « lutte contre l\'Ange » à l\'épilogue : « Allons travailler. »',
      concoursTag: 'Programme',
      color: '#FF9600',
      recommendedSec: 180,
      context: 'Deux moments symétriques du roman : l\'agonie créatrice de Claude face à sa grande toile de la Cité, puis le mot final de Pierre Sandoz après son enterrement au cimetière de Saint-Ouen.',
      segments: [
        { id: 1, text: '[Chap. IX] Ce qui l\'écrasait, c\'était l\'impuissance, cette lutte contre l\'Ange, toujours en bataille avec le réel, et toujours vaincu ! Il répétait à Christine d\'une voix brisée : « Il faut avoir du génie ou en crever ! »' },
        { id: 2, text: '[Chap. XII — Au cimetière] Sandoz regarda la fosse où dormait l\'ami broyé par son rêve démesuré, victime d\'une fêlure secrète, d\'un idéal trop lourd pour des épaules humaines.' },
        { id: 3, text: 'Lui-même avait senti la vanité de tout, les heures mangées par la tâche quotidienne, le doute qui ronge même celui qui produit — « Le travail a pris mon existence », avait-il avoué naguère.' },
        { id: 4, text: 'Pourtant, redressant la tête vers Paris qui fumait au loin dans le soleil d\'hiver, Sandoz posa la main sur le bras de Bongrand et laissa tomber ces deux simples mots : « Allons travailler. »' }
      ],
      items: [
        {
          id: 'an7_1', segRef: 1, pertinent: true, category: 'Allusion biblique & tragique',
          statement: 'La métaphore biblique de la « lutte contre l\'Ange » (combat de Jacob) élève l\'effort solitaire de l\'atelier au rang d\'un corps-à-corps sacré où le créateur sort blessé.',
          explanation: 'PERTINENT : Superbe repérage culturel ! Contrairement à Jacob qui en sort béni (bien que boiteux), Claude sort « toujours vaincu » de son combat contre le réel.'
        },
        {
          id: 'an7_2', segRef: 1, pertinent: true, category: 'Opposition des éthiques créatrices',
          statement: 'L\'ultimatum binaire de Claude (« avoir du génie ou en crever ») s\'oppose radicalement à l\'éthique sobre et stoïque de Sandoz (« Allons travailler »).',
          explanation: 'PERTINENT : C\'est la grande dialectique interne du roman de Zola : l\'absolu romantique autodestructeur contre la discipline laborieuse et lucide.'
        },
        {
          id: 'an7_3', segRef: 3, pertinent: true, category: 'Nuance essentielle sur Sandoz',
          statement: 'La victoire de Sandoz n\'est pas un optimisme béat : en rappelant que « le travail a pris mon existence », Zola montre que même la création féconde reste un sacrifice dévorant.',
          explanation: 'PERTINENT : Nuance digne d\'une note >17/20 ! Sandoz doute et paie de sa vie personnelle ; il n\'est pas un écrivain naïvement triomphant.'
        },
        {
          id: 'an7_4', segRef: 4, pertinent: true, category: 'Style & Clausule',
          statement: 'La brièveté impérative de la clausule (« Allons travailler »), tournée vers Paris actif, transforme le deuil en sursaut vital : le travail est le seul remède humain contre le néant.',
          explanation: 'PERTINENT : L\'analyse de la chute du roman (deux mots, un pluriel inclusif « Allons » qui réunit Sandoz et Bongrand) est incontournable.'
        },
        {
          id: 'an7_5', segRef: 4, pertinent: false, category: 'Erreur de locuteur',
          statement: 'C\'est Christine qui prononce « Allons travailler » pour reprendre la peinture à la place de son mari défunt.',
          explanation: 'NON PERTINENT (Erreur factuelle grave) : C\'est PIERRE SANDOZ (double romanesque de Zola) qui prononce les derniers mots du roman devant Bongrand ! Christine est absente de l\'enterrement, terrassée par la fièvre.'
        },
        {
          id: 'an7_6', segRef: 2, pertinent: false, category: 'Contresens naturaliste',
          statement: 'Zola conclut que l\'art est totalement inutile et qu\'il vaut mieux abandonner toute activité créatrice pour vivre tranquillement.',
          explanation: 'NON PERTINENT (Contresens total) : Le mot final « Allons travailler » réaffirme au contraire la nécessité de continuer à créer malgré le doute et la tragédie de Claude.'
        },
        {
          id: 'an7_7', segRef: 1, pertinent: false, category: 'Paraphrase',
          statement: 'Claude dit qu\'il faut avoir du génie sinon on meurt, et ensuite il est enterré au cimetière.',
          explanation: 'NON PERTINENT (Paraphrase plate) : Résumé factuel sans aucune analyse des concepts (hybris, fêlure, éthique du travail).'
        },
        {
          id: 'an7_8', segRef: 3, pertinent: false, category: 'Anachronisme / Contresens',
          statement: 'Sandoz prouve que la création artistique est toujours facile et joyeuse dès qu\'on a un bureau bien rangé.',
          explanation: 'NON PERTINENT (Contresens) : Le segment [3] insiste explicitement sur « le doute qui ronge » et sur une vie dévorée par le travail : la création reste une épreuve même chez Sandoz.'
        }
      ],
      problematiques: [
        {
          text: 'Comment Zola oppose-t-il l\'absolu destructeur du « génie » à une éthique lucide du travail, capable de conjurer le néant sans effacer la douleur de créer ?',
          correct: true,
          explain: 'Parfait : saisit le contraste Claude/Sandoz ET la nuance tragique qui habite Sandoz lui-même.'
        },
        {
          text: 'Pourquoi Claude n\'a-t-il pas réussi à vendre ses tableaux avant de mourir ?',
          correct: false,
          explain: 'Réduit un drame existentiel et esthétique à une simple question commerciale.'
        },
        {
          text: 'Sandoz est-il un mauvais ami parce qu\'il pense au travail juste après l\'enterrement ?',
          correct: false,
          explain: 'Contresens psychologique naïf : ce mot est un acte de fidélité courageuse à la vie et à l\'art face à la mort.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes le sens de la confrontation entre l\'ultimatum de Claude (« avoir du génie ou en crever ») et la clausule de Sandoz (« Allons travailler »).',
      miniCommentKeywords: [
        { concept: 'Hybris / absolu de Claude', words: ['claude', 'genie', 'ange', 'absolu', 'felure', 'impuiss', 'crever'] },
        { concept: 'Éthique du travail de Sandoz', words: ['sandoz', 'travail', 'discipline', 'clausule', 'sursaut', 'remede', 'lucid'] },
        { concept: 'Nuance / coût existentiel', words: ['doute', 'sacrific', 'existence', 'douleur', 'vanite', 'nuance'] }
      ],
      modelPlan: [
        'I. La tragédie de l\'absolu : la « lutte contre l\'Ange » et le piège mortel du tout-ou-rien (seg. [1]–[2]).',
        'II. La lucidité sans illusion : le travail dévorant qui n\'épargne pas le doute (seg. [3]).',
        'III. La sagesse virile de la clausule : « Allons travailler » comme réhabilitation terrestre de la création (seg. [4]).'
      ],
      modelSynthesis: 'En mettant face à face l\'ultimatum désespéré de Claude (« avoir du génie ou en crever ») et la clausule sobre de Sandoz (« Allons travailler »), Zola tranche le débat des arcanes de la création. La mythologie du génie absolu, vécue comme une « lutte contre l\'Ange », condamne l\'artiste fêlé à l\'anéantissement ; seul l\'effort quotidien, assumé avec une lucidité qui n\'ignore ni le doute ni le sacrifice existentiel, permet de transformer la hantise de l\'échec en œuvre vivante.'
    },

    // =========================================================================
    // 8. VIRGINIA WOOLF — UN LIEU À SOI (CHAP. I) : OXBRIDGE VS FERNHAM
    // =========================================================================
    {
      id: 'an8',
      work: 'Woolf · Un lieu à soi',
      badge: 'Woolf · Un lieu à soi (Chap. I)',
      title: 'La pelouse interdite d\'Oxbridge et le dîner frugal de Fernham',
      concoursTag: 'Programme',
      color: '#CE82FF',
      recommendedSec: 180,
      context: 'Pour démontrer qu\'une femme doit disposer d\'argent et d\'une chambre à soi pour écrire, la narratrice met en scène sa journée entre le riche collège masculin d\'Oxbridge et le collège féminin de Fernham.',
      segments: [
        { id: 1, text: 'À peine avais-je laissé ma pensée filer comme une ligne de pêche au fil de l\'eau que je me trouvai sur une pelouse ; aussitôt, la silhouette d\'un bedeau surgit, visage horrifié : seuls les Fellows et les Scholars ont le droit de marcher ici ; ma place était sur le gravier.' },
        { id: 2, text: 'Les conséquences de cette intrusion furent immédiates : quel que fût le petit poisson d\'idée que je tenais au bout de ma ligne, il plongea et disparut à jamais. De même, à la porte de la bibliothèque, un ange gardien m\'informa qu\'une dame n\'y est admise qu\'accompagnée d\'un Fellow.' },
        { id: 3, text: 'Plus tard, après le festin raffiné du déjeuner masculin (soles à la crème, perdreaux, vins anciens), le dîner du collège féminin de Fernham n\'offrit que bouillon clair, bœuf sec, pruneaux et crème anglaise.' },
        { id: 4, text: 'On ne peut bien penser, bien aimer, bien dormir, si l\'on n\'a pas bien dîné. La lampe dans la colonne vertébrale ne brûle pas avec du bœuf et des pruneaux.' }
      ],
      items: [
        {
          id: 'an8_1', segRef: 1, pertinent: true, category: 'Procédé / Symbole spatial',
          statement: 'L\'opposition physique entre la « pelouse » (espace de rêverie réservé aux hommes) et le « gravier » (sentier étroit assigné aux femmes) matérialise l\'exclusion institutionnelle de la pensée féminine.',
          explanation: 'PERTINENT : Exemple parfait d\'analyse littéraire chez Woolf : l\'espace concret devient une allégorie politique des conditions d\'accès à la création.'
        },
        {
          id: 'an8_2', segRef: 2, pertinent: true, category: 'Métaphore de la création',
          statement: 'La métaphore de la pêche (« petit poisson d\'idée » qui replonge) montre la fragilité extrême de l\'élan créateur : la moindre interruption sociale ou humiliation brise net l\'élaboration d\'une œuvre.',
          explanation: 'PERTINENT : Essentiel pour le thème ! L\'arcane créateur exige continuité et sérénité ; l\'interruption constante détruit l\'idée avant même qu\'elle naisse.'
        },
        {
          id: 'an8_3', segRef: 4, pertinent: true, category: 'Thèse matérialiste / Corps & Esprit',
          statement: 'L\'aphorisme « On ne peut bien penser… si l\'on n\'a pas bien dîné » et l\'image de « la lampe dans la colonne vertébrale » récusent le mythe d\'un esprit créateur désincarné : la pensée s\'enracine dans le corps et l\'économie.',
          explanation: 'PERTINENT : Formulation de Major ! Tu fais dialoguer la forme (parallélisme ternaire + métaphore physiologique) avec la thèse matérialiste de l\'essai.'
        },
        {
          id: 'an8_4', segRef: 3, pertinent: true, category: 'Ironie & Contraste',
          statement: 'Le diptyque gastronomique (soles et perdreaux d\'Oxbridge vs bœuf et pruneaux de Fernham) rend sensible, avec un humour incisif, des siècles d\'accumulation de capital masculin face à la précarité des collèges féminins.',
          explanation: 'PERTINENT : Woolf choisit délibérément le concret culinaire au lieu d\'un traité abstrait pour prouver que la liberté intellectuelle dépend de fondations matérielles.'
        },
        {
          id: 'an8_5', segRef: 4, pertinent: false, category: 'Contresens trivial',
          statement: 'Woolf affirme ici qu\'il suffit d\'être gastronome et de manger dans de grands restaurants pour devenir automatiquement un écrivain de génie.',
          explanation: 'NON PERTINENT (Contresens réducteur) : Les conditions matérielles sont une condition NÉCESSAIRE de la liberté d\'esprit, jamais une recette mécanique suffisante !'
        },
        {
          id: 'an8_6', segRef: 2, pertinent: false, category: 'Erreur de titre / Citation',
          statement: 'Dans Une chambre à soi, Virginia Woolf raconte un événement strictement autobiographique survenu à l\'université de Londres.',
          explanation: 'NON PERTINENT (Double piège du jury !) : 1) Le titre officiel au programme (trad. Darrieussecq) est UN LIEU À SOI, pas Une chambre à soi ! 2) Oxbridge et Fernham sont des lieux fictionnalisés (synthèse d\'Oxford/Cambridge et de Newnham/Girton).'
        },
        {
          id: 'an8_7', segRef: 1, pertinent: false, category: 'Paraphrase',
          statement: 'La narratrice marche sur l\'herbe, puis un monsieur lui dit d\'aller sur le gravier et elle n\'a pas le droit d\'entrer seule dans la bibliothèque.',
          explanation: 'NON PERTINENT (Paraphrase narrative) : Raconter l\'anecdote sans dégager la symbolique d\'exclusion intellectuelle est totalement stérile.'
        },
        {
          id: 'an8_8', segRef: 4, pertinent: false, category: 'Confusion philosophique',
          statement: 'Par cette formule, Virginia Woolf reprend exactement l\'idéalisme de Platon selon lequel l\'âme crée mieux lorsqu\'elle se détache des besoins du corps.',
          explanation: 'NON PERTINENT (Contresens philosophique) : C\'est l\'exact OPPOSÉ de l\'idéalisme platonicien ! Woolf ancre au contraire l\'esprit dans la matérialité corporelle et financière.'
        }
      ],
      problematiques: [
        {
          text: 'Comment Woolf déconstruit-elle, par la mise en scène concrète de l\'espace et du repas, l\'illusion d\'une création purement spirituelle affranchie des conditions matérielles ?',
          correct: true,
          explain: 'Impeccable : lie l\'écriture concrète/ironique de l\'essai à sa grande thèse matérialiste.'
        },
        {
          text: 'Quelle université anglaise sert les meilleurs repas en 1928 ?',
          correct: false,
          explain: 'Question absurde et littérale qui manque totalement l\'enjeu philosophique.'
        },
        {
          text: 'Pourquoi le bedeau d\'Oxbridge déteste-t-il personnellement Virginia Woolf ?',
          correct: false,
          explain: 'Contresens : le bedeau n\'agit pas par haine personnelle mais comme rouage anonyme d\'une institution patriarcale.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes comment la perte du « poisson d\'idée » et la « lampe dans la colonne vertébrale » prouvent le lien entre création et matérialité.',
      miniCommentKeywords: [
        { concept: 'Interruption / exclusion spatiale', words: ['pelouse', 'gravier', 'bibliotheque', 'interrup', 'exclus', 'poisson', 'bedeau'] },
        { concept: 'Matérialité / corps / dîner', words: ['materiel', 'corps', 'diner', 'lampe', 'argent', 'economi', 'fernham', 'oxbridge'] }
      ],
      modelPlan: [
        'I. La géographie de l\'exclusion : pelouse, bibliothèque et interruption fatale de l\'idée (seg. [1]–[2]).',
        'II. L\'économie cachée de l\'esprit : le contraste ironique des deux repas (seg. [3]).',
        'III. La thèse matérialiste incarnée : la « lampe dans la colonne vertébrale » contre l\'idéalisme désincarné (seg. [4]).'
      ],
      modelSynthesis: 'En substituant au traité théorique le récit vif d\'une journée à « Oxbridge » et « Fernham », Virginia Woolf révèle les coulisses matérielles et politiques de la pensée créatrice. L\'irruption du bedeau qui chasse le « petit poisson d\'idée » et le contraste savoureux entre le festin masculin et les pruneaux de Fernham montrent que l\'exclusion sociale brise l\'élan intellectuel dans l\'œuf. Avec la formule célèbre — « On ne peut bien penser […] si l\'on n\'a pas bien dîné » —, l\'essai ancre les arcanes de la création dans le corps, le temps libre et la sécurité matérielle.'
    },

    // =========================================================================
    // 9. VIRGINIA WOOLF — UN LIEU À SOI (CHAP. III) : JUDITH SHAKESPEARE
    // =========================================================================
    {
      id: 'an9',
      work: 'Woolf · Un lieu à soi',
      badge: 'Woolf · Un lieu à soi (Chap. III)',
      title: 'Judith Shakespeare : le génie étouffé et le mythe de l\'« esprit incandescent »',
      concoursTag: 'Programme',
      color: '#CE82FF',
      recommendedSec: 180,
      context: 'Face à l\'affirmation d\'un évêque selon laquelle aucune femme n\'aurait pu écrire les pièces de Shakespeare, Woolf imagine que le dramaturge avait une sœur tout aussi douée, Judith.',
      segments: [
        { id: 1, text: 'Imaginons que Shakespeare ait eu une sœur extraordinairement douée, appelée Judith. Tandis que William allait au lycée apprendre le latin et partait chercher fortune à Londres, elle restait à la maison : ses parents lui criaient de repriser les bas et de surveiller le ragoût.' },
        { id: 2, text: 'Si elle griffonnait quelques pages en cachette dans le grenier, elle devait les dissimuler ou les brûler. Promise de force à un mariage, elle s\'enfuit à Londres ; devant la porte du théâtre, le directeur éclata de rire : aucune femme ne pouvait être actrice.' },
        { id: 3, text: 'Seule, enceinte des œuvres d\'un acteur qui avait eu pitié d\'elle, elle se tua une nuit d\'hiver et repose à quelque carrefour où s\'arrêtent aujourd\'hui les autobus, face à l\'Elephant and Castle.' },
        { id: 4, text: 'Car un génie comme celui de Shakespeare ne naît pas parmi des gens sans instruction, asservis : pour produire un chef-d\'œuvre, il faut que l\'esprit soit incandescent, sans obstacle étranger, consumant tous les griefs.' }
      ],
      items: [
        {
          id: 'an9_1', segRef: 1, pertinent: true, category: 'Procédé / Expérience de pensée',
          statement: 'La fiction spéculative de Judith (« Imaginons… ») fonctionne comme une expérience de pensée rigoureuse à talent égal : elle réfute le déterminisme biologique au profit d\'une explication socio-historique.',
          explanation: 'PERTINENT : Remarquable rigueur ! Toutes choses égales par ailleurs (même génie inné), seule la différence de statut social explique le destin opposé du frère et de la sœur.'
        },
        {
          id: 'an9_2', segRef: 3, pertinent: true, category: 'Symbole & Ironie tragique',
          statement: 'La sépulture anonyme « à quelque carrefour où s\'arrêtent les autobus » incarne l\'effacement historique des créatrices (« Anonyme était souvent une femme ») et le contraste entre la gloire de William et l\'oubli de Judith.',
          explanation: 'PERTINENT : Le détail moderne des autobus à l\'Elephant and Castle rend ce destin anonyme présent au cœur de Londres : l\'histoire littéraire repose sur des génies silencieux.'
        },
        {
          id: 'an9_3', segRef: 4, pertinent: true, category: 'Concept clé (Incandescence)',
          statement: 'L\'« esprit incandescent » définit l\'idéal esthétique de Woolf : une transparence créatrice libre de tout ressentiment — ce que l\'oppression empêche précisément d\'atteindre.',
          explanation: 'PERTINENT : Indispensable ! L\'oppression ne prive pas seulement d\'encre ou de temps, elle déforme l\'esprit lui-même en l\'encombrant de rage et d\'obstacles.'
        },
        {
          id: 'an9_4', segRef: 2, pertinent: true, category: 'Lien au programme (Zola)',
          statement: 'Le suicide hivernal de Judith entre en écho tragique avec celui de Claude Lantier chez Zola : mais là où Claude meurt d\'une fêlure interne face à l\'absolu, Judith meurt d\'un étouffement social externe.',
          explanation: 'PERTINENT : Croisement Zola × Woolf digne d\'une copie X-ENS ! Tu distingues finement deux visages tragiques de l\'échec créateur.'
        },
        {
          id: 'an9_5', segRef: 1, pertinent: false, category: 'Contresens biographique',
          statement: 'Woolf s\'appuie ici sur des archives historiques récemment découvertes au British Museum concernant la véritable sœur dramaturge de Shakespeare.',
          explanation: 'NON PERTINENT (Contresens factuel majeur !) : Judith Shakespeare est une FICTION allégorique inventée par Woolf (la vraie fille de Shakespeare s\'appelait Judith, mais Woolf invente délibérément cette sœur fictive pour pallier le silence des archives !).'
        },
        {
          id: 'an9_6', segRef: 4, pertinent: false, category: 'Contresens sur la thèse',
          statement: 'Woolf donne raison à l\'évêque en reconnaissant que les femmes manquent naturellement du tempérament nécessaire pour écrire des tragédies.',
          explanation: 'NON PERTINENT (Contresens total) : Elle retourne l\'argument de l\'évêque ! Elle concède le fait (aucune femme n\'a écrit les pièces de Shakespeare au XVIe s.), mais en inverse radicalement la CAUSE : non la nature, mais l\'asservissement.'
        },
        {
          id: 'an9_7', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Judith n\'a pas le droit d\'aller à l\'école, ses parents veulent qu\'elle fasse la cuisine, alors elle part à Londres où personne ne veut l\'engager.',
          explanation: 'NON PERTINENT (Paraphrase) : Simple résumé des événements sans mise en lumière de la démonstration sociologique ni du concept d\'incandescence.'
        },
        {
          id: 'an9_8', segRef: 4, pertinent: false, category: 'Confusion conceptuelle',
          statement: 'L\'« esprit incandescent » signifie que l\'artiste doit écrire dans la colère brûlante et dénoncer ses ennemis à chaque page.',
          explanation: 'NON PERTINENT (Contresens sur l\'incandescence) : Au contraire ! L\'incandescence consume les griefs et la colère (comme chez Shakespeare ou Jane Austen) pour laisser place à une œuvre pure, contrairement à la rage qui tord la phrase chez Charlotte Brontë.'
        }
      ],
      problematiques: [
        {
          text: 'Comment l\'apologue de Judith Shakespeare prouve-t-il que le génie ne suffit jamais à créer sans les conditions sociales qui permettent l\'incandescence de l\'esprit ?',
          correct: true,
          explain: 'Remarquable : articule le procédé (apologue), la démonstration sociologique et le concept esthétique final.'
        },
        {
          text: 'Quelle était la vie quotidienne des jeunes filles en Angleterre au XVIe siècle ?',
          correct: false,
          explain: 'Purement historique, oublie la portée esthétique sur la genèse du chef-d\'œuvre.'
        },
        {
          text: 'Pourquoi William Shakespeare n\'a-t-il pas aidé sa sœur à devenir célèbre ?',
          correct: false,
          explain: 'Piège naïf : Judith est une expérience de pensée symbolique, pas une enquête familiale sur William !'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes ce que démontre la fiction de Judith Shakespeare et ce que Woolf entend par « esprit incandescent ».',
      miniCommentKeywords: [
        { concept: 'Fiction / expérience de pensée / sociologie', words: ['fiction', 'imagin', 'experience', 'social', 'histor', 'condition', 'education', 'anonyme'] },
        { concept: 'Esprit incandescent / sans grief', words: ['incandescen', 'grief', 'obstacle', 'libre', 'colere', 'rage', 'transparen'] }
      ],
      modelPlan: [
        'I. L\'expérience de pensée à talent égal : le destin asymétrique du frère et de la sœur (seg. [1]–[2]).',
        'II. L\'effacement dans l\'anonymat : le carrefour des autobus comme tombeau des génies brisés (seg. [3]).',
        'III. De la sociologie à l\'esthétique : l\'« esprit incandescent » suppose la libération de tout obstacle (seg. [4]).'
      ],
      modelSynthesis: 'Par la fable tragique de Judith Shakespeare — pure expérience de pensée à génie strictement égal —, Woolf renverse le préjugé naturaliste de l\'évêque : ce n\'est pas le talent qui a manqué aux femmes élisabéthaines, mais l\'instruction, l\'espace et la légitimité. La tombe anonyme au carrefour des autobus figure l\'archive vide d\'une histoire confisquée, tandis que la notion d\'« esprit incandescent » montre que le chef-d\'œuvre requiert une liberté intérieure impossible dans la servitude.'
    },

    // =========================================================================
    // 10. VIRGINIA WOOLF — UN LIEU À SOI (CHAP. VI) : ESPRIT ANDROGYNE & TAXI
    // =========================================================================
    {
      id: 'an10',
      work: 'Woolf · Un lieu à soi',
      badge: 'Woolf · Un lieu à soi (Chap. VI)',
      title: 'Le couple dans le taxi, l\'esprit androgyne et l\'appel final',
      concoursTag: 'Programme',
      color: '#CE82FF',
      recommendedSec: 180,
      context: 'Au dernier chapitre, observant depuis sa fenêtre un homme et une femme monter ensemble dans un taxi londonien, Woolf formule son idéal suprême de la création.',
      segments: [
        { id: 1, text: 'À cet instant, une jeune fille en bottes vernies et un jeune homme en pardessus marron se rencontrèrent au coin de la rue ; tous deux montèrent dans le taxi, qui disparut dans le flot londonien. Cette scène toute simple parut soudain soulager mon esprit d\'une tension.' },
        { id: 2, text: 'Coleridge a dit qu\'un grand esprit est androgyne. C\'est lorsque cette fusion s\'accomplit que l\'esprit est pleinement fécond et use de toutes ses facultés. Peut-être un esprit purement masculin ne peut-il pas plus créer qu\'un esprit purement féminin.' },
        { id: 3, text: 'Il est fatal pour quiconque écrit de penser à son sexe. Il est fatal d\'être un homme ou une femme tout court ; il faut être femme-masculine ou homme-féminin. Tout écrivain qui plaide une cause finit par paralyser son œuvre.' },
        { id: 4, text: 'Quant à cette poétesse morte qui fut la sœur de Shakespeare, elle naîtra si nous travaillons pour elle, si nous gagnons nos cinq cents livres et possédons nos chambres à nous : elle vit en vous et en moi, prête à reprendre chair.' }
      ],
      items: [
        {
          id: 'an10_1', segRef: 1, pertinent: true, category: 'Symbole & Poétique',
          statement: 'La scène banale du couple montant ensemble dans un taxi devient une épiphanie visuelle qui incarne l\'harmonie créatrice des contraires au cœur de la vie urbaine.',
          explanation: 'PERTINENT : Chez Woolf, le quotidien londonien sert de déclencheur philosophique : la coopération remplace la guerre des sexes.'
        },
        {
          id: 'an10_2', segRef: 2, pertinent: true, category: 'Concept clé (Coleridge)',
          statement: 'En empruntant à Coleridge l\'« esprit androgyne », Woolf dépasse le combat strictement identitaire pour penser la création comme fécondité issue de l\'alliance du masculin et du féminin dans une même conscience.',
          explanation: 'PERTINENT : Point majeur du chapitre VI ! La véritable émancipation créatrice culmine dans l\'oubli de soi et l\'hybridation féconde.'
        },
        {
          id: 'an10_3', segRef: 3, pertinent: true, category: 'Procédé / Anaphore & Esthétique',
          statement: 'L\'anaphore martelée « Il est fatal… » condamne la littérature à thèse ou militante qui enferme l\'écrivain dans son ego sexué et prive l\'œuvre de portée universelle.',
          explanation: 'PERTINENT : Nuance cruciale ! Woolf est féministe sur les CONDITIONS matérielles (500 £), mais anti-dogmatique sur l\'ESTHÉTIQUE : l\'œuvre ne doit pas être un pamphlet.'
        },
        {
          id: 'an10_4', segRef: 4, pertinent: true, category: 'Dimension collective & clausule',
          statement: 'La résurrection promise de la sœur de Shakespeare (« elle vit en vous et en moi ») fait de la création une aventure collective et transgénérationnelle : les chefs-d\'œuvre ne naissent pas isolés.',
          explanation: 'PERTINENT : Relie parfaitement la clausule à la célèbre formule du livre : « Les chefs-d\'œuvre ne naissent pas seuls et solitaires ; ils sont le résultat de longues années de pensée en commun. »'
        },
        {
          id: 'an10_5', segRef: 2, pertinent: false, category: 'Contresens biologique',
          statement: 'Par « esprit androgyne », Woolf affirme qu\'une femme doit écrire exactement comme un homme et imiter servilement le style masculin pour réussir.',
          explanation: 'NON PERTINENT (Contresens majeur !) : Au chapitre IV–V, Woolf recommande au contraire aux femmes de ne pas imiter la « phrase masculine » ! L\'androgynie est une FUSION créatrice libre, pas une soumission au modèle masculin.'
        },
        {
          id: 'an10_6', segRef: 3, pertinent: false, category: 'Contresens politique',
          statement: 'Woolf exige que chaque roman écrit par une femme soit avant tout un manifeste militant dénonçant sans relâche les injustices masculines.',
          explanation: 'NON PERTINENT (Contresens direct sur le segment [3] !) : Le texte dit exactement l\'inverse : « Tout écrivain qui plaide une cause finit par paralyser son œuvre. »'
        },
        {
          id: 'an10_7', segRef: 1, pertinent: false, category: 'Paraphrase',
          statement: 'La narratrice regarde par la fenêtre deux jeunes gens prendre un taxi dans la rue à Londres.',
          explanation: 'NON PERTINENT (Paraphrase descriptive) : Sans interpréter cette scène comme l\'image de la coopération mentale (l\'androgynie), cette remarque est vide.'
        },
        {
          id: 'an10_8', segRef: 4, pertinent: false, category: 'Erreur de citation',
          statement: 'Woolf emprunte la notion d\'esprit androgyne à Platon dans l\'Ion.',
          explanation: 'NON PERTINENT (Confusion de référence) : L\'esprit androgyne est explicitement attribué par Woolf au poète romantique anglais SAMUEL TAYLOR COLERIDGE (et le mythe de l\'androgyne chez Platon est dans Le Banquet, qui est HORS-PROGRAMME !).'
        }
      ],
      problematiques: [
        {
          text: 'Comment Woolf dépasse-t-elle la revendication matérielle et l\'antagonisme des sexes pour fonder la fécondité créatrice sur l\'androgynie de l\'esprit et le travail collectif ?',
          correct: true,
          explain: 'Parfaite synthèse du chapitre VI : articulation entre émancipation matérielle (500 £), dépassement esthétique (androgynie) et solidarité générationnelle.'
        },
        {
          text: 'Pourquoi Woolf abandonne-t-elle son combat féministe à la fin de son livre ?',
          correct: false,
          explain: 'Contresens : elle rappelle au contraire dans le segment [4] l\'exigence des 500 livres et de la chambre à soi !'
        },
        {
          text: 'Comment les taxis fonctionnaient-ils à Londres dans les années 1920 ?',
          correct: false,
          explain: 'Hors-sujet anecdotique total.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes le paradoxe de Woolf : exiger des droits matériels féministes tout en affirmant qu\'« il est fatal de penser à son sexe » en écrivant.',
      miniCommentKeywords: [
        { concept: 'Esprit androgyne / fusion', words: ['androgyn', 'coleridge', 'fusion', 'taxi', 'cooper', 'equilibr'] },
        { concept: 'Refus du dogmatisme / liberté', words: ['fatal', 'sexe', 'cause', 'militan', 'universel', 'libre', 'paralyse'] },
        { concept: 'Conditions matérielles & collectif', words: ['500', 'chambre', 'collecti', 'judith', 'travaill', 'soeur'] }
      ],
      modelPlan: [
        'I. L\'épiphanie du taxi : de la tension conflictuelle à l\'image d\'une union féconde (seg. [1]).',
        'II. L\'esthétique de l\'« esprit androgyne » : dépasser la conscience blessée de son sexe (seg. [2]–[3]).',
        'III. L\'horizon collectif : le travail matériel d\'aujourd\'hui pour la renaissance créatrice de demain (seg. [4]).'
      ],
      modelSynthesis: 'À partir d\'une banale scène urbaine — un couple montant dans un taxi —, Woolf parachève son essai par un dépassement dialectique saisissant. S\'appuyant sur Coleridge, elle définit la pleine fécondité créatrice par l\'« esprit androgyne », libre de toute crispation militante (« il est fatal de penser à son sexe »). Mais cet universalisme esthétique n\'a rien d\'angélisme : l\'appel final aux étudiantes rappelle que la renaissance de la sœur de Shakespeare exige d\'abord l\'effort concret des cinq cents livres et de la chambre à soi.'
    },

    // =========================================================================
    // 11. CULTURE / ORAL CPGE — BALZAC, LE CHEF-D'ŒUVRE INCONNU (1831)
    // =========================================================================
    {
      id: 'an11',
      work: 'Culture · Balzac',
      badge: 'Oral & Culture · Balzac (1831)',
      title: 'Frenhofer et « la muraille de peinture » : le miroir tragique de Claude Lantier',
      concoursTag: 'Culture & Oral',
      color: '#D81B60',
      recommendedSec: 180,
      context: 'Dans Le Chef-d\'œuvre inconnu, le vieux maître Frenhofer accepte enfin de montrer à Porbus et au jeune Poussin La Belle Noiseuse, toile secrète à laquelle il travaille depuis dix ans.',
      segments: [
        { id: 1, text: 'En approchant de la toile, Porbus et Poussin ne virent d\'abord que des couleurs confusément amassées et contenues par une multitude de lignes bizarres qui formaient une muraille de peinture.' },
        { id: 2, text: 'En s\'approchant encore, ils aperçurent dans un coin de la toile le bout d\'un pied nu qui sortait de ce chaos de couleurs, de tons, de nuances indécises, espèce de brouillard sans forme ; mais un pied délicieux, un pied vivant !' },
        { id: 3, text: '« Il y a une femme là-dessous ! » s\'écria Porbus en montrant les couches de couleurs superposées par lesquelles le vieux peintre avait cru perfectionner son œuvre.' },
        { id: 4, text: '« Rien ! rien ! Et avoir travaillé dix ans ! » murmura Frenhofer en s\'effondrant : le lendemain, il mourut après avoir brûlé toutes ses toiles.' }
      ],
      items: [
        {
          id: 'an11_1', segRef: 1, pertinent: true, category: 'Métaphore de l\'excès',
          statement: 'L\'oxymore implicite de la « muraille de peinture » montre que la quête absolue de perfection finit par opaquer l\'œuvre : à force de vouloir atteindre la vie pure, le créateur ensevelit sa création.',
          explanation: 'PERTINENT : Superbe analyse ! La peinture censée ouvrir une fenêtre sur le réel devient un mur opaque qui interdit toute communication.'
        },
        {
          id: 'an11_2', segRef: 2, pertinent: true, category: 'Contraste & Paradoxe',
          statement: 'Le « pied vivant » surgissant du « chaos » atteste que Frenhofer n\'est pas un charlatan mais un génie authentique que sa propre exigence a conduit à l\'autodestruction.',
          explanation: 'PERTINENT : C\'est toute la grandeur tragique de la nouvelle : ce fragment sublime prouve la réalité du génie au moment même où l\'ensemble échoue.'
        },
        {
          id: 'an11_3', segRef: 3, pertinent: true, category: 'Pont direct avec Zola',
          statement: 'Frenhofer est le grand ancêtre littéraire de Claude Lantier dans L\'Œuvre de Zola : tous deux grattent, surchargent et détruisent leur toile idéale à force de vouloir égaler la vie réelle.',
          explanation: 'PERTINENT : Parallèle royal pour une accroche d\'introduction ou une ouverture à X-ENS / Mines ! Zola avait explicitement Balzac en tête en écrivant L\'Œuvre.'
        },
        {
          id: 'an11_4', segRef: 4, pertinent: true, category: 'Solitude vs Regard d\'autrui',
          statement: 'C\'est le regard extérieur des pairs (Porbus et Poussin) qui brise l\'illusion solitaire de Frenhofer : l\'œuvre n\'existe vraiment qu\'à l\'épreuve du partage.',
          explanation: 'PERTINENT : L\'atelier clos protège le fantasme ; l\'ouverture au regard d\'autrui révèle la fracture entre l\'œuvre rêvée et l\'œuvre réalisée.'
        },
        {
          id: 'an11_5', segRef: 1, pertinent: false, category: 'Anachronisme critique',
          statement: 'Balzac veut ici faire l\'éloge de la peinture abstraite du XXe siècle et condamne Porbus et Poussin pour leur ignorance.',
          explanation: 'NON PERTINENT (Anachronisme) : Si Picasso et Cézanne se reconnaîtront plus tard dans Frenhofer, dans le texte de 1831 c\'est bien un effondrement tragique que Frenhofer lui-même reconnaît (« Rien ! rien ! »).'
        },
        {
          id: 'an11_6', segRef: 2, pertinent: false, category: 'Paraphrase',
          statement: 'Les deux visiteurs voient beaucoup de couleurs mélangées mais aussi un joli pied nu dans un coin du tableau.',
          explanation: 'NON PERTINENT (Paraphrase plate) : Décrire le pied sans analyser son statut de vestige du génie noyé dans la surcharge n\'a aucun intérêt analytique.'
        },
        {
          id: 'an11_7', segRef: 4, pertinent: false, category: 'Hors-sujet / Erreur de corpus',
          statement: 'En dissertation CPGE 2026-2027, il faut consacrer une grande partie entière à Balzac plutôt qu\'à Platon.',
          explanation: 'NON PERTINENT (Piège méthodologique mortel !) : Balzac est HORS-PROGRAMME ! Il est génial en accroche, ouverture ou brève référence d\'appoint (3–4 lignes), mais jamais à la place de Platon, Zola ou Woolf.'
        },
        {
          id: 'an11_8', segRef: 3, pertinent: false, category: 'Contresens',
          statement: 'L\'échec de Frenhofer prouve que dix ans de travail ne servent à rien et qu\'il vaut mieux peindre à la hâte sans réfléchir.',
          explanation: 'NON PERTINENT (Contresens) : Ce n\'est pas le travail qui est condamné, mais l\'obsession solitaire coupée du réel et la recherche chimérique d\'une œuvre égale à la nature vivante.'
        }
      ],
      problematiques: [
        {
          text: 'Comment l\'épisode de la toile illisible révèle-t-il que l\'excès de perfectionnisme solitaire peut retourner le génie créateur contre sa propre œuvre ?',
          correct: true,
          explain: 'Précis, tendu et directement transposable en dissertation sur les arcanes de la création.'
        },
        {
          text: 'Pourquoi Frenhofer a-t-il caché sa toile pendant dix ans ?',
          correct: false,
          explain: 'Trop factuel et restreint à la psychologie anecdotique.'
        },
        {
          text: 'Comment peindre un pied réaliste à l\'huile selon Balzac ?',
          correct: false,
          explain: 'Complètement hors-sujet.'
        }
      ],
      miniCommentPrompt: 'Explique en 3 à 5 lignes ce que symbolisent la « muraille de peinture » et le « pied vivant » chez Balzac, et le pont avec Zola.',
      miniCommentKeywords: [
        { concept: 'Muraille / excès / surcharge', words: ['muraille', 'exces', 'surcharg', 'perfection', 'chaos', 'ensevel', 'opaq'] },
        { concept: 'Pied vivant / génie tragique', words: ['pied', 'vivant', 'genie', 'fragment', 'vestige', 'regard'] },
        { concept: 'Lien avec Claude Lantier / Zola', words: ['zola', 'claude', 'lantier', 'oeuvre', 'absolu', 'echec'] }
      ],
      modelPlan: [
        'I. La tragédie de la surcharge : quand le désir d\'absolu bâtit une « muraille de peinture » (seg. [1] & [3]).',
        'II. Le « pied vivant » : la preuve déchirante d\'un génie dévoré par sa propre chimère (seg. [2]).',
        'III. L\'épreuve du regard d\'autrui et la filiation zolienne (Claude Lantier) (seg. [4]).'
      ],
      modelSynthesis: 'Scène matricielle de toute la modernité esthétique, la révélation de La Belle Noiseuse dévoile le paradoxe mortel de l\'absolu créateur : à force de retouches solitaires, Frenhofer a enseveli la vie sous une « muraille de peinture » dont seul émerge un « pied vivant », vestige déchirant d\'un génie authentique. Préfigurant directement Claude Lantier chez Zola, Balzac montre que l\'arcane de l\'atelier devient destructeur lorsqu\'il refuse la limite inhérente à toute représentation.'
    },

    // =========================================================================
    // 12. CULTURE / ORAL CPGE — PAUL VALÉRY : LE TRAVAIL CONTRE LE MYTHE DE L'INSPIRATION
    // =========================================================================
    {
      id: 'an12',
      work: 'Culture · Valéry',
      badge: 'Oral & Culture · Paul Valéry',
      title: 'L\'atelier lucide : « Les dieux nous donnent gratis un premier vers… »',
      concoursTag: 'Culture & Oral',
      color: '#D81B60',
      recommendedSec: 180,
      context: 'Dans ses essais sur la poétique (Variété, Au sujet d\'Adonis), Paul Valéry démystifie la légende romantique et platonicienne de la transe inspirée pour défendre la rigueur constructive.',
      segments: [
        { id: 1, text: 'Les dieux, gracieusement, nous donnent pour rien tel premier vers ; mais c\'est à nous de façonner le second, qui doit consonner avec l\'autre, et ne pas être indigne de son aîné surnaturel.' },
        { id: 2, text: 'Ce n\'est pas trop de toutes les ressources de l\'expérience et de l\'esprit pour le rendre comparable au vers qui fut un don.' },
        { id: 3, text: 'Qui dit exactitude et style invoque le contraire du songe ; celui qui prétend livrer ses délires bruts oublie que l\'enthousiasme n\'est pas un état d\'âme d\'écrivain.' },
        { id: 4, text: 'J\'aimerais infiniment mieux écrire en toute conscience, et dans une entière lucidité, quelque chose de faible, que d\'enfanter à la faveur d\'une transe, et hors de moi-même, un chef-d\'œuvre d\'entre les plus beaux.' }
      ],
      items: [
        {
          id: 'an12_1', segRef: 1, pertinent: true, category: 'Dialectique Don vs Travail',
          statement: 'L\'opposition entre le « premier vers » (don gratuit des dieux) et le « second » (façonnage humain) synthétise les deux pôles de la création : l\'étincelle initiale ne fait jamais œuvre sans le labeur technique.',
          explanation: 'PERTINENT : Formulation lumineuse ! Valéry ne nie pas l\'intuition initiale, mais il la subordonne à la maîtrise constructive qui seule lui donne forme durable.'
        },
        {
          id: 'an12_2', segRef: 3, pertinent: true, category: 'Réfutation directe de l\'Ion',
          statement: 'La maxime « l\'enthousiasme n\'est pas un état d\'âme d\'écrivain » répond frontalement au Platon de l\'Ion : la création authentique exige vigilance critique, non perte de raison (ekphrôn).',
          explanation: 'PERTINENT : Pont magistral avec le programme ! Tu montres que Valéry reprend l\'exigence rationnelle de Socrate pour la retourner EN FAVEUR d\'une véritable technè poétique.'
        },
        {
          id: 'an12_3', segRef: 4, pertinent: true, category: 'Éthique de la conscience',
          statement: 'Le choix provocateur d\'une œuvre faible mais « lucide » contre un chef-d\'œuvre issu d\'une « transe » fait de la création une conquête de la conscience de soi plutôt qu\'un simple résultat miraculeux.',
          explanation: 'PERTINENT : Analyse philosophique profonde : la valeur de l\'acte créateur réside dans la souveraineté de l\'esprit, pas dans le hasard heureux (contrairement à Tynnichos de Chalcis dans l\'Ion !).'
        },
        {
          id: 'an12_4', segRef: 2, pertinent: true, category: 'Lexique artisanal',
          statement: 'Le verbe « façonner » et le recours aux « ressources de l\'expérience » rapprochent le poète de l\'artisan rigoureux (comme le menuisier de La République ou le romancier Sandoz chez Zola).',
          explanation: 'PERTINENT : Superbe triangulation Valéry × Platon × Zola autour du travail patient.'
        },
        {
          id: 'an12_5', segRef: 1, pertinent: false, category: 'Contresens littéral',
          statement: 'Valéry croit littéralement aux dieux grecs et à Apollon qui lui dictent ses poèmes la nuit.',
          explanation: 'NON PERTINENT (Contresens littéral) : « Les dieux » est une métaphore ironique et élégante pour désigner le hasard heureux d\'une trouvaille ou d\'une intuition spontanée.'
        },
        {
          id: 'an12_6', segRef: 4, pertinent: false, category: 'Contresens',
          statement: 'Valéry préfère écrire de mauvais poèmes parce qu\'il se désintéresse totalement de la beauté formelle.',
          explanation: 'NON PERTINENT (Contresens sur l\'hyperbole) : Il s\'agit d\'une préférence de principe hyperbolique visant à affirmer la primauté de la lucidité sur l\'inconscience — Valéry est au contraire obsédé par l\'exactitude formelle !'
        },
        {
          id: 'an12_7', segRef: 3, pertinent: false, category: 'Paraphrase',
          statement: 'Valéry dit que l\'enthousiasme ne convient pas aux écrivains et qu\'il préfère être lucide.',
          explanation: 'NON PERTINENT (Paraphrase pauvre) : Répéter la citation sans analyser sa rupture avec la tradition platonicienne/romantique est insuffisant.'
        },
        {
          id: 'an12_8', segRef: 2, pertinent: false, category: 'Anachronisme',
          statement: 'Ce texte est une critique directe de Virginia Woolf, qui défendait dans Un lieu à soi l\'écriture automatique en transe.',
          explanation: 'NON PERTINENT (Contresens sur Woolf) : Woolf ne défend nullement l\'écriture en transe ! Elle revendique au contraire un travail patient, lucide et libéré des passions personnelles (incandescence).'
        }
      ],
      problematiques: [
        {
          text: 'Comment Valéry substitue-t-il au prestige trompeur de la transe inspirée une esthétique de la lucidité qui fait du travail conscient le véritable arcane de la création ?',
          correct: true,
          explain: 'Parfait : saisit la tension don/façonnage et la primauté de la conscience.'
        },
        {
          text: 'Pourquoi est-il plus facile d\'écrire le premier vers d\'un poème que le deuxième ?',
          correct: false,
          explain: 'Réduit une méditation philosophique sur l\'acte créateur à une astuce technique scolaire.'
        },
        {
          text: 'Valéry a-t-il raison de dire que les chefs-d\'œuvre ne valent rien ?',
          correct: false,
          explain: 'Contresens complet sur le segment [4].'
        }
      ],
      miniCommentPrompt: 'Montre en 3 à 5 lignes comment Valéry concilie trouvaille initiale et travail lucide tout en répondant au Platon de l\'Ion.',
      miniCommentKeywords: [
        { concept: 'Don vs Façonnage', words: ['premier', 'second', 'don', 'faconn', 'travail', 'experience', 'artisan'] },
        { concept: 'Lucidité contre transe / Ion', words: ['lucid', 'conscien', 'transe', 'enthousiasm', 'ion', 'platon', 'ekphron', 'techne'] }
      ],
      modelPlan: [
        'I. La juste part du hasard et du métier : du don initial au façonnage du « second vers » (seg. [1]–[2]).',
        'II. La démystification de l\'enthousiasme : une réponse directe à l\'Ion et au mythe romantique (seg. [3]).',
        'III. L\'éthique souveraine de la lucidité : préférer la conscience au miracle inconscient (seg. [4]).'
      ],
      modelSynthesis: 'Par la formule célèbre opposant le « premier vers » offert gratis par les dieux au « second » patiemment façonné par l\'esprit, Paul Valéry renverse le mythe de la création passive hérité de l\'Ion. Loin de faire de la transe et de l\'oubli de soi la condition du chef-d\'œuvre, il affirme que « l\'enthousiasme n\'est pas un état d\'âme d\'écrivain » et revendique la souveraineté absolue de la conscience : le véritable arcane créateur ne réside pas dans le délire, mais dans la rigueur constructive qui élève le labeur à la hauteur du don.'
    }
  ];
});
