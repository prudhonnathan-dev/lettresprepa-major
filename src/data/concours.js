// LettresPrépa Major — Banque Concours : 36 Sujets de Dissertation Complets (X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, e3a, PT)
// + 3 Épreuves Blanches Chronométrées sur le thème 2026-2027 « Les arcanes de la création » (Platon, Zola, Woolf).

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CONCOURS_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const subjects = [
    // =========================================================================
    // X-ENS (8 sujets)
    // =========================================================================
    {
      id: 'd1', concours: 'X-ENS', axis: 'Inspiration & Savoir', difficulty: 'Expert',
      title: '« Le créateur ne sait jamais tout à fait ce qu\'il fait. »',
      source: 'Formulation type X-ENS (dialoguant avec Platon & Kant)',
      keywords: ['ne sait jamais', 'tout à fait (nuance cruciale)', 'créateur', 'faire (savoir-faire / conscience)'],
      trap: 'Ne pas réduire le sujet à un oui/non sur l\'inspiration : le « tout à fait » invite à distinguer l\'ignorance radicale (Platon), l\'aveuglement névrotique (Claude) et la part d\'imprévu au cœur même du métier (Sandoz, incandescence de Woolf).',
      problematique: 'Si la création excède toujours un savoir purement calculable, cette part d\'obscurité signifie-t-elle que le créateur agit en aveugle, ou bien qu\'il invente un savoir propre, irréductible à la maîtrise technique ?',
      plan: [
        { title: 'I. L\'arcane comme opacité : la création semble échapper à la conscience lucide du créateur', subs: [
          'A. Chez Platon (Ion, 532c–534d), l\'inspiration exige la perte de la raison : le poète et le rhapsode parlent « sans rien comprendre » (Tynnichos, aimant).',
          'B. Dans L\'Œuvre, Claude Lantier subit sa propre vision sans la maîtriser (« paralysie de la volonté », VIII ; dérive hallucinée vers la femme-idole, XII).',
          'C. Chez Woolf, l\'état créateur suprême (« l\'esprit incandescent », III) et le flux de pensée échappent à la simple programmation volontaire ; l\'œuvre déborde le moi conscient.'
        ]},
        { title: 'II. Pourtant, renoncer à tout savoir détruit la création ou la livre à l\'imposture', subs: [
          'A. Le procès de République X (597e–602b) : ne pas savoir ce qu\'on imite réduit l\'art au simulacre dangereux et au jeu sans sérieux (usager vs imitateur).',
          'B. Chez Zola, le travail méthodique de Sandoz et la lucidité technique de Bongrand prouvent que sans discipline ni conscience des moyens, le génie tourne au naufrage.',
          'C. Chez Woolf, loin de l\'inconscience inspirée, créer suppose une connaissance lucide des conditions matérielles (500 £, lieu clos) et de l\'histoire littéraire (Aphra Behn, Austen).'
        ]},
        { title: 'III. Le paradoxe du « pas tout à fait » : créer, c\'est savoir accueillir l\'imprévu dans le métier', subs: [
          'A. L\'articulation entre lucidité critique et ouverture : Woolf montre qu\'un esprit libéré de son ego (androgynie, VI) travaille sans se surveiller crispement.',
          'B. L\'effort de Sandoz (« Allons travailler », XII) assume l\'incomplétude de tout savoir préalable : l\'artiste découvre son œuvre en la faisant.',
          'C. La porte entrouverte de République X (607d) : la poésie peut être défendue par le logos si elle s\'élève à une utilité réfléchie, réconciliant charme et vérité.'
        ]}
      ],
      intro: 'Lorsque Paul Valéry remarque que les dieux nous donnent gratuitement le premier vers mais que le reste dépend de notre patience, il désigne l\'étrange partage d\'ombre et de lucidité qui habite tout acte créateur. Dire que « le créateur ne sait jamais tout à fait ce qu\'il fait » semble à la fois congédier le mythe d\'une maîtrise absolue et préserver, par la nuance « tout à fait », une part d\'intelligence active. Les œuvres au programme explorent précisément cette frontière : tandis que Platon, dans Ion et au livre X de La République (595a–608b), dénie au poète et au rhapsode toute véritable science, Émile Zola, dans L\'Œuvre, met en scène le tragique décalage entre l\'intention visionnaire et la main, et Virginia Woolf, dans Un lieu à soi, ancre la liberté de l\'esprit dans une lucidité matérielle et historique. Dès lors, si la création excède toujours un savoir calculable, cette part d\'obscurité condamne-t-elle le créateur à l\'aveuglement, ou constitue-t-elle la condition féconde d\'un savoir en acte ? Nous verrons d\'abord en quoi le processus créateur résiste à la transparence rationnelle, avant de montrer que l\'absence totale de savoir condamne l\'œuvre à l\'illusion ou à l\'échec, pour enfin penser la création comme l\'alliance lucide du métier et de l\'imprévu.',
      citations: ['Ion, 532c & 534b', 'Rép. X, 602b & 607d', 'L\'Œuvre, VIII (paralysie), XII (« Allons travailler »)', 'Un lieu à soi, III (incandescence), VI (androgynie)']
    },
    {
      id: 'd2', concours: 'X-ENS', axis: 'Création & Vérité', difficulty: 'Expert',
      title: '« Des mensonges vont couler de mes lèvres, mais peut-être s\'y mêlera-t-il un peu de vérité. » (V. Woolf)',
      source: 'Citation d\'Un lieu à soi (chap. I) — Sujet X-ENS sur fiction et vérité',
      keywords: ['mensonges', 'peut-être', 's\'y mêlera-t-il', 'un peu de vérité'],
      trap: 'Ne pas traiter seulement Woolf ! Il faut retourner la citation vers Platon (pour qui le mélange mensonge/vérité est justement le poison de la mimèsis) et vers Zola (le roman naturaliste comme fiction qui veut dire vrai).',
      problematique: 'La création artistique ne peut-elle atteindre une forme de vérité qu\'en assumant le détour paradoxal de l\'invention et du mensonge, ou bien l\'artifice fictif demeure-t-il un obstacle radical à la connaissance du vrai ?',
      plan: [
        { title: 'I. Le soupçon philosophique : la fiction apparaît comme un mensonge ennemi de la vérité', subs: [
          'A. Platon, République X (596d–598d) : le miroir et les trois lits montrent que l\'imitateur produit des apparences au troisième rang, sans réalité ni savoir.',
          'B. L\'illusion dangereuse : le charme poétique séduit la partie irrationnelle de l\'âme (603b–606d) et fait prendre l\'apparence pour l\'être.',
          'C. Chez Zola, le mensonge esthétique de Fagerolles (qui affadit la vérité crue de Plein air) et les visions hallucinatoires de Claude (femme-idole, XII) confirment le péril de l\'illusion.'
        ]},
        { title: 'II. Le renversement : la fiction assumée révèle des vérités que le discours savant occulte', subs: [
          'A. Woolf (chap. I & III) : inventer Oxbridge, Fernham et Judith Shakespeare rend visible une vérité socio-historique absente des traités d\'histoire (Trevelyan) et des livres biaisés du British Museum.',
          'B. Zola : L\'Œuvre est un roman (fiction) qui, par la mise en abyme de Sandoz et la peinture des milieux d\'atelier, dévoile la vérité physiologique et sociale de la création moderne.',
          'C. Même chez Platon, Socrate recourt à des images fictives (aimant d\'Héraclée, abeilles, trois lits) pour faire saisir une vérité philosophique : le mythe pédagogique échappe au pur mensonge.'
        ]},
        { title: 'III. Le « peut-être » de la vérité artistique : une vérité non dogmatique, à co-construire', subs: [
          'A. Woolf refuse l\'autorité magistrale : mêler fiction et vérité oblige l\'auditoire à juger par lui-même (forme dialogique).',
          'B. Zola montre que la vérité picturale n\'est pas la copie photographique : Claude échoue en voulant tout étreindre ; la vérité de l\'art reste partielle et en devenir.',
          'C. En Rép. X (607d), la réconciliation entre plaisir poétique et vérité passe par l\'examen critique : la fiction éclaire le vrai dès lors qu\'elle n\'endort pas la raison.'
        ]}
      ],
      intro: 'Associer délibérément le mensonge à la recherche du vrai semble constituer une provocation logique. C\'est pourtant par cet aveu ironique que Virginia Woolf ouvre Un lieu à soi, prévenant son auditoire que ses récits inventés d\'Oxbridge ou de Fernham pourraient bien receler « un peu de vérité ». Ce geste frontalement anti-platonicien relance la querelle millénaire de la création et du vrai : au livre X de La République (595a–608b), Platon condamne précisément les fictions imitatives parce qu\'elles éloignent l\'âme de l\'être, tandis qu\'Émile Zola, dans L\'Œuvre, assigne au roman et à la peinture moderne l\'ambition paradoxale de « faire vrai » par l\'artifice esthétique. Dès lors, le détour par le mensonge fictif corrompt-il irrémédiablement l\'accès à la vérité, ou bien existe-t-il des vérités humaines qui ne se laissent atteindre qu\'à travers le prisme de l\'invention ? Nous examinerons d\'abord la critique radicale de l\'illusion créatrice, avant de montrer comment la fiction lucide dévoile ce que le réel brut dissimule, pour enfin dégager la nature modeste et critique de cette vérité « mêlée ».',
      citations: ['Un lieu à soi, I (mensonges/vérité), III (Judith)', 'Rép. X, 595c, 596e, 597e', 'L\'Œuvre, III (peindre la vie), X (Fagerolles)']
    },
    {
      id: 'd3', concours: 'X-ENS', axis: 'Création & Divin', difficulty: 'Expert',
      title: 'Créer, est-ce rivaliser avec Dieu ?',
      source: 'Sujet transversal X-ENS (hybris démiurgique vs profanation moderne)',
      keywords: ['créer', 'rivaliser', 'Dieu (modèle théologique / absolu)'],
      trap: 'Ne pas oublier que dans Ion le créateur est *instrument* du dieu (pas rival), que dans Rép. X Dieu seul est phutourgos, que Claude revendique la rivalité (chap. III) et en meurt, tandis que Woolf sécularise entièrement la création.',
      problematique: 'Si le lexique même de la création porte l\'empreinte du divin, l\'artiste doit-il se concevoir comme le rival orgueilleux de Dieu, comme son simple instrument, ou bien renoncer au paradigme théologique pour créer à hauteur d\'homme ?',
      plan: [
        { title: 'I. L\'ombre du divin : entre dépossession sacrée et ambition démiurgique', subs: [
          'A. Platon (Ion, 534b–d) : le poète ne rivalise pas avec le dieu, il s\'efface pour devenir sa bouche ; le vrai créateur reste divin (Rép. X, 597d : phutourgos).',
          'B. Zola (L\'Œuvre, III & IX) : renversement moderne prométhéen — Claude veut « faire des hommes, la seule façon d\'être Dieu » et mène « la lutte contre l\'Ange ».',
          'C. Chez Woolf, le mythe quasi divin de Shakespeare (génie absolu hors sol) fascine encore la tradition, avant qu\'elle ne le ramène sur terre.'
        ]},
        { title: 'II. Le piège mortel de la rivalité divine : impuissance, illusion et aliénation', subs: [
          'A. Dans L\'Œuvre, vouloir égaler Dieu condamne Claude à la folie et au suicide devant son idole (XII : « Est-ce donc impossible de créer ? »).',
          'B. Dans République X (596d), le peintre qui prétend tout créer d\'un coup n\'est qu\'un illusionniste armé d\'un miroir — faux dieu produisant des simulacres.',
          'C. Dans Un lieu à soi, la sacralisation du génie a servi d\'alibi idéologique pour masquer les privilèges matériels et exclure Judith Shakespeare.'
        ]},
        { title: 'III. Désacraliser la création : de la rivalité divine au travail humain et collectif', subs: [
          'A. Zola substitue à la démesure de Claude l\'éthique terrestre de Sandoz (« Allons travailler », XII) : créer, c\'est œuvrer humblement dans le fini.',
          'B. Woolf fait descendre la création du ciel à la table de travail (500 £, lieu clos, lignée historique d\'Aphra Behn aux écrivaines futures).',
          'C. L\'humilité créatrice réconcilie ainsi Platon (l\'homme n\'est pas Dieu) avec la dignité humaine d\'une création lucide et partageable.'
        ]}
      ],
      intro: 'Longtemps réservé à l\'acte par lequel Dieu tire le monde du néant, le verbe « créer » conserve, même appliqué à l\'art humain, une charge vertigineuse d\'absolu. L\'artiste qui façonne des formes ou des mondes imaginaires tente-t-il de s\'égaler au Créateur suprême ? Les œuvres du programme font apparaître une fracture historique décisive : pour Platon (Ion et République X), Dieu seul crée véritablement les essences tandis que le poète est tantôt son instrument dépossédé, tantôt un pâle imitateur ; à l\'inverse, le peintre Claude Lantier, dans L\'Œuvre de Zola, revendique l\'ambition prométhéenne de « faire des hommes, la seule façon d\'être Dieu », alors que Virginia Woolf, dans Un lieu à soi, ramène radicalement la création aux réalités terrestres de l\'argent et de l\'histoire. Dès lors, la rivalité avec le divin constitue-t-elle le ressort sublime de toute grande œuvre, ou un fantasme mortifère dont le créateur doit s\'affranchir ? Nous montrerons d\'abord comment la référence au divin hante l\'acte créateur, puis comment l\'hybris démiurgique mène à l\'illusion ou à la destruction, avant d\'établir que la création féconde s\'accomplit précisément à hauteur d\'homme.',
      citations: ['Rép. X, 597d (phutourgos)', 'Ion, 534d', 'L\'Œuvre, III (être Dieu), IX (Ange), XII (Allons travailler)', 'Un lieu à soi, IV (naissances solitaires), VI (choses matérielles)']
    },
    {
      id: 'd4', concours: 'X-ENS', axis: 'L\'Art et la Vie', difficulty: 'Expert',
      title: 'La création exige-t-elle le sacrifice de la vie ?',
      source: 'Sujet type X-ENS (esthétique & éthique)',
      keywords: ['exige-t-elle (nécessité ou dérive ?)', 'sacrifice', 'vie (biologique, affective, sociale)'],
      trap: 'Ne pas opposer caricaturalement « art = mort » et « vie = bonheur ». Montrer que même Sandoz avoue « le travail a pris mon existence » (IX), et que chez Woolf la fiction est « attachée à la vie par ses quatre coins » (III).',
      problematique: 'L\'intensité de l\'acte créateur condamne-t-elle l\'artiste à immoler son existence et celle de ses proches sur l\'autel de l\'œuvre, ou la création ne devient-elle véritablement féconde qu\'en restant irriguée par la vie ?',
      plan: [
        { title: 'I. L\'apparence d\'une rivalité mortelle : l\'œuvre dévoreuse d\'existence', subs: [
          'A. Zola : Claude sacrifie Christine (« j\'égorgerais père et mère », I), peint son fils Jacques mort (IX) et se pend face à la femme peinte (XII).',
          'B. Même Sandoz confesse que « le travail a pris mon existence » (IX) ; la création absorbe le temps vital.',
          'C. Platon : dans Ion (534b), créer suspend la vie rationnelle du poète ; dans Rép. X (606a), la poésie altère la conduite droite dans la vie réelle. Chez Woolf, Judith meurt broyée par l\'incompatibilité sociale entre vie féminine et vocation.'
        ]},
        { title: 'II. Mais sacrifier la vie tarit la création et inverse sa finalité', subs: [
          'A. Woolf (chap. I & III) : on ne pense pas bien si l\'on a mal dîné ; « la fiction est comme une toile d\'araignée, attachée à la vie par ses quatre coins ».',
          'B. Chez Zola, le rejet de l\'amour vivant de Christine stérilise Claude ; Sandoz défend au contraire le mariage (VI) comme ancrage vital qui rend son œuvre possible.',
          'C. Platon (Rép. X, 607d) subordonne explicitement la valeur de l\'art à son utilité pour « la vie humaine » et la cité.'
        ]},
        { title: 'III. Vers une fécondation réciproque : transformer la vie sans la détruire', subs: [
          'A. Bongrand (VII) enseigne que la joie réside dans le mouvement vivant (« monter »), non dans le fétiche mort d\'un chef-d\'œuvre figé.',
          'B. Woolf (V–VI) appelle une littérature qui élargisse la vie (amitié de Chloé et Olivia, incandescence sans ressentiment).',
          'C. Créer ne réclame pas l\'immolation tragique, mais une discipline lucide qui convertit l\'expérience vécue en forme partageable.'
        ]}
      ],
      intro: 'De la mythologie romantique du génie maudit aux ateliers fiévreux du XIXe siècle, une conviction tenace associe la grandeur d\'une œuvre à l\'ampleur des renoncements vitaux qu\'elle impose. Dans L\'Œuvre de Zola, Claude Lantier proclame d\'emblée que pour la peinture il « égorgerait père et mère », avant de sacrifier son couple, son enfant et sa propre existence devant une toile inachevée. Pourtant, Virginia Woolf affirme dans Un lieu à soi que « la fiction est comme une toile d\'araignée, attachée à la vie par ses quatre coins », tandis que Platon, au livre X de La République (595a–608b) comme dans Ion, mesure la poésie à l\'aune de ses effets sur l\'âme et sur « la vie humaine ». Dès lors, la création exige-t-elle inéluctablement l\'immolation de la vie, ou ne peut-elle au contraire s\'accomplir qu\'en s\'appuyant sur elle ? Nous analyserons d\'abord la logique sacrificielle par laquelle l\'art semble dévorer l\'existence, avant de montrer qu\'une rupture avec la vie stérilise l\'œuvre, pour enfin penser leur fécondation réciproque.',
      citations: ['L\'Œuvre, I, VI, IX (Sandoz), XII', 'Un lieu à soi, I (dîner), III (toile d\'araignée)', 'Rép. X, 606a & 607d', 'Ion, 534b']
    },
    {
      id: 'd5', concours: 'X-ENS', axis: 'Matière & Esprit', difficulty: 'Expert',
      title: '« La liberté intellectuelle dépend des choses matérielles. » (V. Woolf)',
      source: 'Citation d\'Un lieu à soi (chap. VI) — Sujet X-ENS matérialisme vs idéalisme',
      keywords: ['liberté intellectuelle', 'dépend', 'choses matérielles'],
      trap: 'Ne pas tomber dans un déterminisme mécanique : « dépendre de » indique une condition de possibilité, non une cause suffisante. Confronte l\'esprit ailé de l\'Ion, la misère/spéculation dans L\'Œuvre, et l\'incandescence de Woolf.',
      problematique: 'La création libre de l\'esprit est-elle entièrement conditionnée par un socle économique et concret, ou conserve-t-elle une puissance d\'arrachement qui déborde ses déterminations matérielles ?',
      plan: [
        { title: 'I. L\'ancrage matériel incontournable de toute liberté créatrice', subs: [
          'A. Woolf (I, II, VI) : le repas de Fernham vs Oxbridge, les 500 £ de la tante Mary Beton plus décisifs que le vote, la chambre fermant à clé et le destin brisé de Judith Shakespeare.',
          'B. Zola : l\'épuisement de la rente de 1000 F pousse Claude à brader des toiles à 2 francs (IX) ; à l\'inverse, l\'aisance conquise par Sandoz sécurise sa régularité créatrice.',
          'C. Platon (Ion, 535e) : au cœur même de la transe sacrée, Ion surveille sa recette — rappel ironique que le spectacle artistique reste pris dans l\'économie.'
        ]},
        { title: 'II. Mais la matière ne fabrique pas l\'esprit : les limites d\'un pur matérialisme', subs: [
          'A. Chez Zola, la richesse bourgeoise tue l\'artiste chez Dubuche (mariage Margaillan) et corrompt l\'art chez Naudet/Fagerolles ; Claude avait une rente au début et souffrait déjà de sa « fêlure ».',
          'B. Chez Platon (Ion, 534b), l\'élan créateur se caractérise par sa légèreté (« chose légère, ailée ») irréductible aux calculs terrestres ; en Rép. X, la vérité appartient à l\'ordre intelligible, non matériel.',
          'C. Chez Woolf elle-même, l\'argent ne suffit pas : Lady Winchilsea était aristocrate mais entravée par la colère ; Jane Austen créait dans le salon commun grâce à une liberté intérieure exceptionnelle.'
        ]},
        { title: 'III. De la condition négative à la conquête positive : la matière au service de l\'incandescence', subs: [
          'A. Les « choses matérielles » chez Woolf jouent un rôle de **libération négative** : elles suppriment la peur, la servilité et l\'amertume pour permettre l\'androgynie (VI).',
          'B. Sandoz chez Zola articule assise matérielle modeste et discipline quotidienne sans confondre succès financier et vérité de l\'œuvre.',
          'C. La vraie liberté intellectuelle réconcilie ainsi lucidité sur le corps/l\'économie et exigence d\'universalité spirituelle.'
        ]}
      ],
      intro: 'Associer l\'essor le plus aérien de la pensée — la liberté intellectuelle — aux réalités prosaïques de l\'argent, du logement ou de la nourriture semble heurter de front toute la tradition idéaliste de l\'art. C\'est pourtant la formule sans appel par laquelle Virginia Woolf assume, au chapitre VI d\'Un lieu à soi, la portée matérialiste de sa démonstration. Si l\'on confronte cette thèse à l\'Ion de Platon, où le poète « léger et ailé » semble suspendu à une force divine — quoique le rhapsode compte sa recette —, et à L\'Œuvre de Zola, où la misère aggrave le naufrage de Claude tandis que la richesse stérilise Dubuche, un paradoxe s\'impose : dans quelle mesure la liberté de créer dépend-elle des choses matérielles sans pour autant s\'y réduire ? Nous établirons d\'abord la réalité décisive des conditions concrètes, avant de montrer que l\'abondance matérielle ne garantit ni le génie ni la liberté intérieure, afin de comprendre les moyens matériels comme la condition nécessaire, mais non suffisante, d\'un esprit incandescent.',
      citations: ['Un lieu à soi, I, II (500 £), IV (Austen), VI', 'L\'Œuvre, II (rente), VI (Dubuche), IX (toiles à 2 F)', 'Ion, 534b & 535e']
    },
    {
      id: 'd6', concours: 'X-ENS', axis: 'Identité & Effacement', difficulty: 'Expert',
      title: 'Pour créer, faut-il s\'oublier soi-même ?',
      source: 'Sujet X-ENS (dépossession, ego, androgynie)',
      keywords: ['pour créer (condition)', 's\'oublier soi-même (effacement vs perte de soi)'],
      trap: 'Distinguer trois formes très différentes d\'oubli de soi : la dépossession irrationnelle (Ion), l\'aliénation destructrice (Claude), et l\'effacement lucide et apaisé du moi (Woolf : incandescence et androgynie).',
      problematique: 'L\'oubli de soi dans la création est-il une aliénation qui prive l\'artiste de sa souveraineté, ou la discipline suprême qui lui permet de dépasser l\'étroitesse de son ego pour atteindre l\'universel ?',
      plan: [
        { title: 'I. S\'oublier soi-même : condition apparente de l\'élan créateur', subs: [
          'A. Platon (Ion, 534b) : le poète doit être « hors de lui » et dépossédé de sa raison pour laisser parler le dieu.',
          'B. Woolf (III & VI) : « il est fatal, pour quiconque écrit, de penser à son sexe » ; Shakespeare est incandescent parce qu\'il disparaît derrière son œuvre, contrairement aux colères personnelles de Charlotte Brontë.',
          'C. Zola : dans les instants de grâce de l\'ébauche (IX), Claude s\'absorbe totalement dans la lumière et la vision de Paris.'
        ]},
        { title: 'II. Les périls de l\'oubli de soi : aliénation, irresponsabilité et dissolution', subs: [
          'A. Platon (Ion, 542a & Rép. X) : s\'oublier sans raison laisse l\'artiste irresponsable, incapable de juger le vrai et le bien.',
          'B. Zola : l\'oubli de soi de Claude tourne à la perte tragique de son identité humaine (il se pend devant son idole) et à la souffrance de ne pas « s\'être fait lui-même » (X).',
          'C. Woolf (I–II) : historiquement, on a trop exigé des femmes qu\'elles s\'oublient au service des hommes (miroir grossissant) — pour créer, il faut d\'abord reconquérir un « soi » (« un lieu à soi » !).'
        ]},
        { title: 'III. Non pas se perdre, mais se décentrer : le moi transfiguré dans l\'œuvre', subs: [
          'A. Le paradoxe woolfien résolu : posséder d\'abord un lieu *à soi* (consolidation du sujet) pour pouvoir ensuite oublier son ego dans l\'esprit *androgyne* (VI).',
          'B. Sandoz chez Zola : présence discrète mais obstinée d\'un moi discipliné qui s\'efface derrière la fresque collective des Rougon-Macquart.',
          'C. Créer, c\'est donc convertir l\'oubli subi (transe ou aliénation) en oubli choisi (disponibilité lucide au monde et à autrui).'
        ]}
      ],
      intro: 'Créer semble appeler un geste contradictoire : affirmer une singularité irremplaçable tout en s\'effaçant devant l\'œuvre qui advient. Faut-il alors s\'oublier soi-même pour créer ? Le corpus met en scène les visages opposés de cet effacement : dans Ion, Platon fait de la perte de soi (« hors de lui ») la condition même de la parole inspirée ; dans L\'Œuvre de Zola, Claude Lantier s\'absorbe jusqu\'à se détruire dans sa toile tout en gémissant de n\'avoir su « se faire lui-même » ; enfin, Virginia Woolf exige d\'abord dans Un lieu à soi la conquête matérielle d\'un espace propre pour mieux prôner ensuite l\'oubli du sexe et de l\'ego dans l\'esprit androgyne. Dès lors, s\'oublier soi-même condamne-t-il le créateur à l\'aliénation, ou constitue-t-il la voie nécessaire d\'une création universelle ? Nous montrerons d\'abord la fécondité de l\'effacement du moi, puis les dangers d\'une perte de soi aliénante, avant de penser l\'oubli créateur comme un décentrement maîtrisé.',
      citations: ['Ion, 534b & 542a', 'Un lieu à soi, II (miroir), III (Shakespeare), VI (sexe/androgynie)', 'L\'Œuvre, X (se faire soi-même), XII']
    },
    {
      id: 'd7', concours: 'X-ENS', axis: 'Échec & Impuissance', difficulty: 'Expert',
      title: 'L\'échec appartient-il aux arcanes de la création ?',
      source: 'Sujet X-ENS (négativité créatrice & œuvre impossible)',
      keywords: ['échec', 'appartient-il (accident extérieur ou composante essentielle ?)', 'arcanes'],
      trap: 'Ne pas parler uniquement de Claude ! Intégrer Tynnichos et la médiocrité hors de son genre (Ion, 534c-d), l\'inadéquation structurelle de la mimèsis (Rép. X), les échecs socialement produits (Judith, Lady Winchilsea) et les échecs féconds de Sandoz/Bongrand.',
      problematique: 'L\'échec n\'est-il que le revers accidentel qui sanctionne le manque de don ou de conditions favorables, ou constitue-t-il l\'épreuve interne et secrète à travers laquelle toute création véritable se cherche ?',
      plan: [
        { title: 'I. L\'échec comme sanction externe ou tragédie destructrice', subs: [
          'A. Zola : Claude (« génie incomplet », IX ; « paralysie de la volonté », VIII), Dubuche (vie ratée), Chaîne (baraque de foire) montrent la face broyante de l\'échec.',
          'B. Woolf : l\'échec de Judith Shakespeare (III) n\'a rien de fécond — c\'est un meurtre social provoqué par l\'absence de moyens.',
          'C. Platon : dans Ion (534c), le poète échoue dans tout genre autre que celui où la Muse le pousse ; dans Rép. X, l\'imitation échoue ontologiquement à atteindre l\'Idée.'
        ]},
        { title: 'II. Mais l\'échec et l\'inachèvement révèlent les ressorts cachés de l\'acte créateur', subs: [
          'A. Zola : c\'est parce que Claude échoue à imiter les recettes de l\'École qu\'il ouvre la voie du plein air (précurseur copié par Fagerolles, X).',
          'B. Bongrand (VII) : réussir pleinement au début (*La Noce au village*) devient un fardeau ; l\'inquiétude et la crainte de faillir maintiennent la tension créatrice.',
          'C. Woolf (IV) : les romans imparfaits ou interrompus des devancières (Lady Winchilsea, Brontë) forment le terreau indispensable des chefs-d\'œuvre futurs.'
        ]},
        { title: 'III. Fécondité de l\'imperfection assumée vs stérilité de l\'échec absolutisé', subs: [
          'A. Sandoz (IX & XII) accepte que chaque livre reste inférieur à son rêve et transforme l\'insatisfaction en moteur (« Allons travailler »).',
          'B. Woolf (V) observe les maladresses de Mary Carmichael (« elle brise la phrase ») comme le signe prometteur d\'une forme neuve en gestation.',
          'C. L\'échec appartient donc aux arcanes de la création tant qu\'il demeure un passage dialectique vers le neuf, non une idole mortifère.'
        ]}
      ],
      intro: 'Spontanément, nous associons la création au triomphe du chef-d\'œuvre achevé et reléguons l\'échec dans les marges honteuses de l\'impuissance. Pourtant, pénétrer dans les coulisses de l\'atelier révèle partout des esquisses raturées, des carrières brisées et des promesses inaccomplies. L\'échec fait-il alors intrinsèquement partie des arcanes de la création ? Si L\'Œuvre de Zola fait de l\'impuissance de Claude Lantier le cœur tragique du roman, si Virginia Woolf expose dans Un lieu à soi les vocations étouffées de Judith Shakespeare et de ses devancières, et si Platon montre dès l\'Ion la médiocrité du poète privé de sa Muse — puis en République X l\'échec ontologique de l\'imitation —, il convient de demander si l\'échec est un simple accident destructeur ou un ressort secret de toute invention. Nous verrons d\'abord comment l\'échec sanctionne des limites ontologiques, psychologiques ou sociales, avant d\'analyser sa fécondité paradoxale dans l\'histoire de l\'art, pour enfin distinguer l\'imperfection motrice de l\'échec mortifère.',
      citations: ['L\'Œuvre, VII (Bongrand), VIII, IX, X (précurseur), XII', 'Un lieu à soi, III (Judith), IV, V (Mary Carmichael)', 'Ion, 534c-d (Tynnichos)', 'Rép. X, 597e']
    },
    {
      id: 'd8', concours: 'X-ENS', axis: 'Imitation & Création', difficulty: 'Expert',
      title: 'Imiter, est-ce renoncer à créer ?',
      source: 'Sujet X-ENS (mimèsis, tradition, copie vs réinvention)',
      keywords: ['imiter', 'renoncer', 'créer'],
      trap: 'Ne pas assimiler toute imitation au plagiat servile ! Distinguer la mimèsis ontologique (Platon), l\'imitation opportuniste (Fagerolles), l\'imitation de la nature (Claude) et l\'apprentissage par la lignée littéraire (Woolf).',
      problematique: 'L\'imitation enferme-t-elle nécessairement l\'artiste dans une copie dégradée et servile, ou peut-elle devenir le tremplin par lequel une œuvre singulière s\'invente ?',
      plan: [
        { title: 'I. L\'imitation comme antithèse de la création véritable', subs: [
          'A. Platon, République X (596e–598d) : l\'imitateur (mimètès) est opposé au créateur (phutourgos) ; il ne produit que des apparences au troisième rang.',
          'B. Zola : l\'académisme de l\'École (Dubuche) et le pillage affadi de Fagerolles (Le Déjeuner, X) prouvent que copier des recettes ou un maître tue la vraie création.',
          'C. Woolf (IV–V) : imiter docilement la phrase masculine ou les valeurs critiques masculines empêche les femmes d\'inventer leur propre voix.'
        ]},
        { title: 'II. Mais nulle création humaine ne se passe d\'un rapport au réel et aux modèles', subs: [
          'A. Woolf (IV) : « les chefs-d\'œuvre ne sont pas des naissances isolées » ; on apprend à écrire en lisant et en prolongeant ses prédécesseurs (Aphra Behn, Austen).',
          'B. Zola : l\'esthétique naturaliste repose sur l\'observation passionnée du réel (« une botte de carottes peinte naïvement », II) — non pour décalquer, mais pour « faire de la vie ».',
          'C. Platon (Ion, 530c & 535a) : même la transmission rhapsodique d\'Homère propage une émotion authentique le long de la chaîne aimantée.'
        ]},
        { title: 'III. La création comme imitation transfigurée (recréation)', subs: [
          'A. Contre le miroir passif (Rép. X, 596d), l\'art véritable sélectionne, interprète et fait surgir de l\'inédit (« Chloé aimait Olivia », Woolf V).',
          'B. Zola montre que la différence entre Fagerolles (imitateur) et Sandoz/Claude tient à la nécessité intérieure et à la prise de risque formelle.',
          'C. Ainsi, imiter servilement renonce à créer, mais s\'approprier le réel et l\'héritage pour les déplacer est le secret même de l\'invention.'
        ]}
      ],
      intro: 'Créer, c\'est faire advenir du neuf ; imiter, c\'est reproduire ce qui existe déjà. À première vue, les deux verbes s\'excluent frontalement. Au livre X de La République (595a–608b), Platon fonde précisément sa condamnation du peintre et du poète sur l\'opposition radicale entre le créateur divin et l\'imitateur de simulacres. Pourtant, dans L\'Œuvre de Zola, le peintre le plus novateur lutte corps à corps pour rendre la vérité de la nature, tandis que Virginia Woolf rappelle dans Un lieu à soi qu\'aucun chef-d\'œuvre ne naît ex nihilo sans l\'héritage des devanciers. Imiter équivaut-il donc à abdiquer toute puissance créatrice, ou bien la création humaine passe-t-elle paradoxalement par une imitation transformatrice ? Nous verrons d\'abord pourquoi l\'imitation servile nie la création, puis en quoi tout créateur s\'appuie sur le réel et des modèles, avant de définir la création comme une réinvention active.',
      citations: ['Rép. X, 596d–597e', 'L\'Œuvre, II (botte de carottes), X (Fagerolles)', 'Un lieu à soi, IV (chefs-d\'œuvre), V (phrase masculine)']
    },

    // =========================================================================
    // MINES-PONTS (8 sujets — 3h, nerveux & précis)
    // =========================================================================
    {
      id: 'd9', concours: 'Mines-Ponts', axis: 'Inspiration & Travail', difficulty: 'Difficile',
      title: '« Le génie n\'est-il qu\'une longue patience ? »',
      source: 'D\'après Buffon — Sujet classique calibré Mines-Ponts (3h)',
      keywords: ['génie', 'n\'est-il que (restriction à discuter !)', 'longue patience'],
      trap: 'Le « ne… que » appelle un plan dialectique vif : le travail patient démystifie le génie (Sandoz, Woolf), mais ne suffit pas à expliquer l\'étincelle ou la vision originale (Platon, Claude, incandescence).',
      problematique: 'Réduire le génie à la patience laborieuse suffit-il à percer le secret de la création, ou bien l\'œuvre véritable excède-t-elle toujours la seule accumulation d\'efforts ?',
      plan: [
        { title: 'I. La patience laborieuse démystifie le culte paresseux du génie', subs: [
          'A. Zola : Sandoz (« Allons travailler », XII) accomplit son cycle par la régularité quotidienne, là où le génie fiévreux de Claude s\'effondre.',
          'B. Woolf : il faut du temps continu, un lieu clos et le patient travail historique de générations de femmes (IV, VI) pour qu\'advienne Judith Shakespeare.',
          'C. Platon (Ion, 532c) : Socrate oppose à l\'éblouissement irrationnel d\'Ion l\'exigence rigoureuse d\'une technè acquise et maîtrisable.'
        ]},
        { title: 'II. Pourtant, la patience seule ne produit pas le génie', subs: [
          'A. Zola : Chaîne et Dubuche travaillent patiemment sans jamais accéder à la vraie création ; Bongrand sait que le métier ne garantit plus la flamme (VII).',
          'B. Platon (Ion, 534b–e) : Tynnichos et l\'aimant rappellent qu\'une grâce imprévisible échappe aux règles apprises.',
          'C. Woolf (III) : au-delà du travail matériel, l\'esprit de Shakespeare exige une « incandescence » rare qui consume les scories.'
        ]},
        { title: 'III. Le génie comme patience fécondée par la vision et la liberté', subs: [
          'A. Bongrand (VII) unit exigence de l\'effort (« joie de monter ») et audace créatrice.',
          'B. Chez Woolf, la patience collective des femmes prépare l\'éclosion de l\'esprit androgyne et libre.',
          'C. Le génie n\'est ni miracle sans sueur ni sueur sans éclair : c\'est une patience assez lucide pour rendre l\'éclair possible.'
        ]}
      ],
      intro: 'Attribuer le génie à « une longue patience », selon le mot prêté à Buffon, c\'est arracher la création au merveilleux pour l\'inscrire dans la durée du labeur. Une telle formule trouve un écho puissant dans la conclusion stoïque de L\'Œuvre de Zola (« Allons travailler ») comme dans l\'appel de Virginia Woolf, à la fin d\'Un lieu à soi, à travailler patiemment pour que naisse Judith Shakespeare. Mais l\'adverbe restrictif « ne… que » résiste dès lors qu\'on relit l\'Ion de Platon, où l\'inspiration divine se passe de toute technè, ou que l\'on observe dans L\'Œuvre la stérilité laborieuse de Dubuche et de Chaîne. Dès lors, la patience suffit-elle à rendre compte du génie créateur, ou n\'en est-elle que le socle nécessaire ? Nous examinerons d\'abord la valeur démystificatrice du travail patient, puis ses limites face à l\'imprévisible étincelle du génie, avant de penser leur alliance indispensable.',
      citations: ['L\'Œuvre, VII (Bongrand), IX (Sandoz), XII', 'Ion, 532c & 534d', 'Un lieu à soi, III (incandescence), VI']
    },
    {
      id: 'd10', concours: 'Mines-Ponts', axis: 'Solitude & Communauté', difficulty: 'Intermédiaire',
      title: 'La création est-elle nécessairement une aventure solitaire ?',
      source: 'Sujet type Mines-Ponts (3h)',
      keywords: ['nécessairement', 'aventure', 'solitaire'],
      trap: 'Distinguer la **solitude spatiale choisie** (le lieu à soi de Woolf, l\'atelier), l\'**isolement destructeur** (Claude après la dislocation de la bande) et la **dimension collective/historique** de toute création.',
      problematique: 'Si le geste créateur réclame un retrait protecteur hors de la foule, l\'isolement absolu est-il la condition du chef-d\'œuvre ou ce qui menace secrètement de l\'étouffer ?',
      plan: [
        { title: 'I. Le retrait solitaire, condition vitale de la concentration créatrice', subs: [
          'A. Woolf (I & VI) : la chambre fermant à clé arrache la femme aux interruptions du salon commun (Jane Austen cachant son manuscrit, IV).',
          'B. Zola : Claude s\'enferme dans son hangar rue Tourlaque (IX) pour affronter seul sa grande toile, loin des compromissions mondaines.',
          'C. Platon (Ion, 534b) : l\'inspiré est arraché au commun des hommes dans un tête-à-tête exclusif avec la Muse.'
        ]},
        { title: 'II. Les illusions et les dangers de la solitude absolue', subs: [
          'A. Zola : la dislocation de la bande des amis (VII, XI) laisse Claude sans garde-fou face à sa folie ; à l\'inverse, les dîners chez Sandoz et son couple soutiennent son œuvre.',
          'B. Woolf (IV) : « les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires » ; la solitude d\'une femme sans lignée ni communauté l\'écrase (Judith).',
          'C. Platon : la création s\'inscrit toujours dans une chaîne relationnelle (aimant : dieu → poète → rhapsode → public, Ion 535e) et engage la cité entière (Rép. X).'
        ]},
        { title: 'III. Une solitude peuplée : retrait matériel et appartenance collective', subs: [
          'A. Woolf résout le paradoxe : solitude dans l\'espace clos, mais dialogue avec toute une tradition passée et future (appel aux étudiantes, VI).',
          'B. Sandoz incarne la juste mesure : discipline solitaire à sa table mais solidarité fidèle avec ses amis et son épouse.',
          'C. Créer, c\'est donc s\'isoler provisoirement des bruits du monde pour mieux lui répondre et l\'enrichir.'
        ]}
      ],
      intro: 'L\'image du peintre enfermé dans son atelier ou de l\'écrivain retiré dans sa chambre associe spontanément la création à la solitude. Virginia Woolf elle-même fait d\'une pièce fermant à clé la condition première de l\'écriture féminine dans Un lieu à soi. Pourtant, le même essai affirme que « les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires », tandis que L\'Œuvre de Zola montre comment la rupture de Claude avec sa bande d\'amis précipite son naufrage, et que Platon décrit dans Ion la poésie comme une chaîne aimantée reliant le dieu au public. La création est-elle donc vouée à la solitude, ou s\'enracine-t-elle secrètement dans une communauté ? Nous étudierons d\'abord la nécessité du retrait solitaire, puis l\'impasse de l\'isolement absolu, pour enfin définir la création comme une solitude habitée.',
      citations: ['Un lieu à soi, I, IV (naissances solitaires), VI', 'L\'Œuvre, III (la bande), XI (dislocation), VI (mariage de Sandoz)', 'Ion, 535e–536a']
    },
    {
      id: 'd11', concours: 'Mines-Ponts', axis: 'Public & Institutions', difficulty: 'Intermédiaire',
      title: 'Les institutions (écoles, jurys, critiques) sont-elles les ennemies de la création ?',
      source: 'Sujet type Mines-Ponts',
      keywords: ['institutions', 'ennemies', 'création'],
      trap: 'Ne pas rester unilatéralement anti-institutionnel ! Montrer le rôle négatif (Salon/jury de Zola, Oxbridge fermé de Woolf, censure de Rép. X) PUIS le rôle ambivalent ou nécessaire (collèges féminins Fernham, formation, jugement critique).',
      problematique: 'Les institutions culturelles et politiques étouffent-elles inévitablement l\'audace créatrice au profit du conformisme, ou peuvent-elles, une fois transformées, garantir les conditions d\'une création libre et juste ?',
      plan: [
        { title: 'I. L\'institution comme gardienne du conformisme et machine d\'exclusion', subs: [
          'A. Zola : l\'École des Beaux-Arts et ses recettes mortes (II), le jury du Salon qui refuse Claude trois ans de suite (VIII) et consacre l\'opportuniste Fagerolles (X).',
          'B. Woolf (I) : Oxbridge interdit sa pelouse et sa bibliothèque à la narratrice ; la critique masculine décrète « futiles » les sujets féminins (IV).',
          'C. Platon (Rép. X) : l\'institution politique de la cité idéale expulse la poésie imitative au nom de l\'ordre rationnel.'
        ]},
        { title: 'II. Mais le hors-institution pur ne protège pas non plus le créateur', subs: [
          'A. Zola : le marché libre incarné par le spéculateur Naudet (VII) soumet l\'art à la Bourse pire encore que l\'Institut ; le public du Salon des Refusés rit cruellement de Plein air (V).',
          'B. Platon (Ion, 530a, 535e) : les concours religieux (Épidaure, Panathénées) offrent au rhapsode sa scène, même s\'ils encouragent la vanité.',
          'C. Woolf (I) : la fondation difficile d\'institutions féminines comme Fernham (Newnham/Girton) reste indispensable pour offrir instruction et légitimité.'
        ]},
        { title: 'III. Réformer le rapport entre création et institutions : éducation, critique lucide et ouverture', subs: [
          'A. Chez Zola, Bongrand (membre de l\'Institut qui défend Claude, V & X) prouve qu\'une reconnaissance institutionnelle intègre reste possible.',
          'B. Chez Woolf, l\'accès des femmes aux bibliothèques, universités et professions est la condition de la renaissance de Judith Shakespeare.',
          'C. Chez Platon (Rép. X, 607d), la cité accepte le dialogue critique avec une poésie consciente de sa responsabilité civique.'
        ]}
      ],
      intro: 'De l\'exclusion des femmes sur les pelouses d\'Oxbridge dans Un lieu à soi aux refus humiliants infligés à Claude Lantier par le jury du Salon dans L\'Œuvre, l\'histoire de la création semble se confondre avec une révolte perpétuelle contre les institutions. Et Platon lui-même, au livre X de La République, n\'arme-t-il pas l\'institution politique pour bannir les poètes ? Pourtant, sans écoles, sans bibliothèques ni lieux d\'exposition, le créateur livré au seul marché est-il véritablement plus libre ? Nous analyserons d\'abord la fonction répressive et conformiste des institutions, avant de montrer que leur absence ou la loi du marché comportent d\'autres périls, pour enfin examiner à quelles conditions des institutions ouvertes peuvent soutenir la création.',
      citations: ['L\'Œuvre, V (Salon des Refusés), VII (Naudet), X (charité)', 'Un lieu à soi, I (Oxbridge/Fernham)', 'Rép. X, 607a–d']
    },
    {
      id: 'd12', concours: 'Mines-Ponts', axis: 'Corps & Création', difficulty: 'Difficile',
      title: 'Le corps est-il un obstacle ou un instrument de la création ?',
      source: 'Sujet Mines-Ponts',
      keywords: ['corps', 'obstacle', 'instrument'],
      trap: 'Croiser le corps possédé/tremblant d\'Ion (535c), le corps héréditaire/fébrile/modèle de L\'Œuvre (Christine, Jacques, la fêlure), et le corps nourri/sexué de Woolf (repas, maternité, androgynie).',
      problematique: 'La condition incarnée du créateur — ses besoins, ses faiblesses et son sexe — pèse-t-elle comme une entrave sur l\'essor de l\'œuvre, ou constitue-t-elle le lieu vivant par lequel la création s\'éprouve et s\'accomplit ?',
      plan: [
        { title: 'I. Le corps comme entrave, fêlure ou assignation subie', subs: [
          'A. Zola : la « fêlure » physiologique héréditaire des Macquart condamne Claude à la névrose et à l\'impuissance ; créer l\'épuise physiquement jusqu\'à la mort.',
          'B. Woolf : le corps affamé (dîner de Fernham, I) entrave la pensée ; le corps féminin assigné aux grossesses incessantes et à l\'enfermement domestique bloque Judith Shakespeare (III).',
          'C. Platon : dans Rép. X, les sens corporels nous abusent (illusions d\'optique, 602c) et la poésie flatte la partie affective contre l\'intellect.'
        ]},
        { title: 'II. Le corps comme caisse de résonance, modèle et moteur de l\'œuvre', subs: [
          'A. Platon (Ion, 535c) : le corps du rhapsode (larmes, cheveux dressés, cœur qui bondit) est l\'instrument vibrant qui propage l\'émotion jusqu\'au public.',
          'B. Zola : la création est un enfantement charnel (Sandoz), nourri de la beauté vivante du corps de Christine (I, IV) et de la sensation physique de la lumière.',
          'C. Woolf (I) : un corps bien nourri et reposé allume « la lampe dans la colonne vertébrale » qui rend la conversation et la pensée fécondes.'
        ]},
        { title: 'III. Habiter son corps sans s\'y réduire : la sublimation créatrice', subs: [
          'A. Woolf (VI) : l\'esprit androgyne ne nie pas le corps sexué, il dépasse la crispation identitaire pour accéder à l\'incandescence.',
          'B. Sandoz (Zola) discipline son corps par l\'hygiène du travail quotidien, échappant au suicide charnel de Claude.',
          'C. Le corps cesse d\'être obstacle dès lors que des conditions matérielles dignes et une maîtrise lucide en font le levier de l\'esprit.'
        ]}
      ],
      intro: 'Parce que l\'on a longtemps rêvé le créateur comme un pur esprit inspiré, le corps — avec sa faim, sa fatigue, ses maladies ou son sexe — apparaît volontiers comme un poids qui entrave l\'envol de l\'œuvre. De la « fêlure » nerveuse de Claude Lantier dans L\'Œuvre aux contraintes physiques et domestiques qui brisent Judith Shakespeare dans Un lieu à soi, en passant par la méfiance platonicienne envers les sens au livre X de La République, la chair semble faire obstacle à la création. Pourtant, dans Ion, c\'est par les larmes et le frisson corporel du rhapsode que circule la force poétique, et Woolf rappelle qu\'on ne pense bien qu\'après avoir bien dîné. Le corps est-il donc une prison pour le créateur ou l\'instrument indispensable de son art ? Nous verrons d\'abord comment le corps entrave la création, puis comment il en est le vecteur vivant, avant de montrer comment l\'art le transfigure.',
      citations: ['Ion, 535c', 'Rép. X, 602c', 'L\'Œuvre, I, IV, IX', 'Un lieu à soi, I (dîner), III (Judith), VI']
    },
    {
      id: 'd13', concours: 'Mines-Ponts', axis: 'Argent & Création', difficulty: 'Intermédiaire',
      title: 'L\'argent corrompt-il ou libère-t-il la création ?',
      source: 'Sujet Mines-Ponts',
      keywords: ['argent', 'corrompt-il', 'libère-t-il'],
      trap: 'Ne pas faire un plan binaire plat I. Corrompt / II. Libère ! En III, montrer que tout dépend du statut de l\'argent : **moyen d\'indépendance** (rente de Woolf, travail honnête de Sandoz) vs **fin en soi** (spéculation de Naudet, recette d\'Ion).',
      problematique: 'L\'intrusion de l\'argent dans les arcanes de la création asservit-elle l\'artiste à la logique vénale du profit, ou constitue-t-elle paradoxalement le rempart concret de son indépendance ?',
      plan: [
        { title: 'I. L\'argent comme agent de corruption et de trahison esthétique', subs: [
          'A. Zola : Naudet spécule sur les tableaux comme en Bourse (VII), Fagerolles vend son talent à la mode bourgeoise, Dubuche sacrifie l\'architecture à la dot de Régine Margaillan (VI).',
          'B. Platon (Ion, 535e) : l\'aveu cynique d\'Ion riant de sa « recette » révèle la duplicité mercantile sous le masque sacré.',
          'C. Woolf (I) : la richesse accumulée d\'Oxbridge perpétue un monopole social qui exclut les femmes et fausse le jugement critique.'
        ]},
        { title: 'II. Mais la pauvreté écrase la création : l\'argent comme instrument de liberté', subs: [
          'A. Woolf (II, IV, VI) : les 500 £ de rente valent plus que le droit de vote ; Aphra Behn prouve qu\'une femme peut vivre de sa plume ; « la liberté intellectuelle dépend des choses matérielles ».',
          'B. Zola : l\'épuisement de la rente de Claude (IX) l\'humilie jusqu\'à vendre des croûtes à deux francs et précipite la détresse de sa famille, tandis que le succès honnête de Sandoz assure sa sérénité.',
          'C. Même les créateurs ont besoin d\'un public solvable ou d\'un mécénat juste pour exister matériellement.'
        ]},
        { title: 'III. Serviteur indispensable, maître détestable : l\'argent comme moyen, jamais comme fin', subs: [
          'A. Distinguer l\'**argent-autonomie** (les 500 £ de Woolf qui libèrent de la peur et de la flatterie) de l\'**argent-idole** (Naudet, Jory).',
          'B. Chez Zola, le vieux marchand Malgras (acheteur de goût modeste) s\'oppose au financier Naudet.',
          'C. L\'argent libère la création lorsqu\'il garantit le temps libre de l\'artiste, et la corrompt dès qu\'il dicte le contenu de l\'œuvre.'
        ]}
      ],
      intro: 'Parler d\'argent à propos de création passe souvent pour un sacrilège : l\'art n\'est-il pas par essence désintéressé ? Pourtant, dès l\'Ion de Platon, le rhapsode inspiré guette les pleurs du public pour calculer sa « recette », et L\'Œuvre de Zola peint sans fard la spéculation boursière du marchand Naudet qui pervertit la peinture. Mais à l\'opposé de ce tableau sombre, Virginia Woolf affirme dans Un lieu à soi que cinq cents livres de rente ont davantage libéré son esprit que le droit de vote lui-même. L\'argent est-il alors le poison qui corrompt la création ou la clé concrète de sa liberté ? Nous montrerons d\'abord comment la logique financière dévoie l\'art, puis pourquoi l\'indépendance économique conditionne la liberté créatrice, avant de tracer la frontière entre l\'argent-moyen et l\'argent-maître.',
      citations: ['Ion, 535e (recette)', 'L\'Œuvre, VI (Dubuche), VII (Naudet/Malgras), IX', 'Un lieu à soi, II (500 £), IV (Aphra Behn), VI']
    },
    {
      id: 'd14', concours: 'Mines-Ponts', axis: 'Émotion & Raison', difficulty: 'Intermédiaire',
      title: 'Créer, est-ce émouvoir ou faire comprendre ?',
      source: 'Sujet Mines-Ponts',
      keywords: ['émouvoir', 'faire comprendre', 'ou (exclusif ou conjonctif ?)'],
      trap: 'Ne pas réduire Platon à « zéro émotion » (Socrate avoue le charme d\'Homère en 607c) ni Woolf à « pur traité rationnel » (elle use d\'images émouvantes comme Judith Shakespeare pour faire comprendre).',
      problematique: 'La puissance émotionnelle de l\'œuvre d\'art s\'oppose-t-elle irréductiblement à l\'exigence d\'intelligibilité, ou l\'émotion esthétique peut-elle devenir elle-même un vecteur de compréhension ?',
      plan: [
        { title: 'I. L\'antagonisme classique : la contagion émotionnelle aveugle la raison', subs: [
          'A. Platon (Rép. X, 603b–606d) : la tragédie nourrit la partie plaintive de l\'âme au détriment du logistikon ; dans Ion (535c–e), la chaîne magnétique propage la transe, non le savoir.',
          'B. Zola : le public du Salon des Refusés réagit par le rire brutal (V) et se laisse séduire par le clinquant sentimental de Fagerolles plutôt que de comprendre la révolution lumineuse de Claude.',
          'C. Woolf (II, IV) : la colère émotionnelle (Professeur von X, ou ressentiment de Charlotte Brontë) trouble la clarté de l\'écriture.'
        ]},
        { title: 'II. Mais l\'œuvre ne vise pas la froide démonstration : l\'émotion révèle ce que le concept manque', subs: [
          'A. Woolf (I, III) : c\'est par le récit poignant de Judith Shakespeare et le contraste sensible des repas qu\'elle fait comprendre l\'injustice historique mieux qu\'une statistique sèche.',
          'B. Zola : Sandoz veut certes « tout savoir » par le naturalisme, mais L\'Œuvre bouleverse par la pitié tragique devant Christine et Claude — la sensation vive fonde la vérité picturale.',
          'C. Platon lui-même utilise la séduction poétique du dialogue (l\'aimant, les abeilles) pour éveiller la pensée de son lecteur.'
        ]},
        { title: 'III. Émouvoir POUR faire comprendre : l\'émotion lucide et transfigurée', subs: [
          'A. L\'« incandescence » de Woolf (III) unit intensité affective et transparence intellectuelle.',
          'B. En République X (607d), Socrate rêve d\'une poésie qui allierait agrément et utilité pour la vie humaine.',
          'C. Les grandes œuvres dépassent l\'alternative : elles touchent la sensibilité pour ouvrir l\'intelligence à une vérité nouvelle.'
        ]}
      ],
      intro: 'Lorsque Ion avoue faire pleurer vingt mille spectateurs tout en sentant son propre cœur bondir, Platon diagnostique le triomphe d\'une émotion qui suspend l\'usage de la raison — reproche aggravé au livre X de La République contre la contagion tragique. Faut-il pour autant opposer frontalement l\'art qui émeut et la pensée qui fait comprendre ? Dans L\'Œuvre de Zola, le roman naturaliste conjugue ambition analytique et bouleversement tragique, tandis que Virginia Woolf, dans Un lieu à soi, préfère la fable émouvante de Judith Shakespeare à l\'aridité d\'un traité doctrinal. Créer consiste-t-il alors à choisir entre émouvoir et faire comprendre, ou à féconder l\'intelligence par la sensibilité ? Nous examinerons d\'abord le divorce entre émotion et raison, puis la portée cognitive propre de l\'émotion artistique, avant de montrer comment les grandes œuvres unissent les deux.',
      citations: ['Ion, 535c', 'Rép. X, 605c–607d', 'Un lieu à soi, III (Judith, incandescence)', 'L\'Œuvre, V, IX']
    },
    {
      id: 'd15', concours: 'Mines-Ponts', axis: 'Temps & Postérité', difficulty: 'Difficile',
      title: 'Le temps est-il l\'allié ou l\'adversaire du créateur ?',
      source: 'Sujet Mines-Ponts',
      keywords: ['temps (durée du travail, vieillissement, histoire, postérité)', 'allié', 'adversaire'],
      trap: 'Explorer les 3 dimensions du temps : temps court de l\'exécution (interruptions / patience), temps biographique (déclin de Bongrand, usure de Claude), temps long historique (lignée et postérité).',
      problematique: 'Le temps menace-t-il sans cesse de défaire le créateur par l\'usure, l\'oubli et le déclin, ou est-il la matrice indispensable sans laquelle aucune œuvre durable ne peut mûrir ?',
      plan: [
        { title: 'I. Le temps adversaire : usure, urgence, déclin et oubli historique', subs: [
          'A. Zola : Bongrand vieillissant redoute la chute après son coup de maître de jeunesse (VII) ; les années de refus usent Claude et détruisent Bennecourt (XI) ; Sandoz doute de la justice de la postérité (XI).',
          'B. Woolf : le temps fragmenté par les tâches domestiques brise l\'écriture ; les siècles d\'histoire ont effacé les noms des femmes dans l\'anonymat (III–IV).',
          'C. Platon (Rép. X, 597e) : les œuvres sensibles s\'inscrivent dans le devenir périssable, loin de l\'éternité immuable des Idées.'
        ]},
        { title: 'II. Le temps allié : maturation patiente, lignée et revanche différée', subs: [
          'A. Zola : Sandoz bâtit son cycle pierre après pierre par l\'effort quotidien (XII) ; Claude finit par influencer toute une génération au Salon (X), même sans en jouir.',
          'B. Woolf : les chefs-d\'œuvre sont le fruit de « longues années de pensée en commun » (IV) ; dans cent ans, grâce au travail présent, Judith Shakespeare pourra naître (VI).',
          'C. Platon (Ion, 530b) : Homère traverse les siècles et continue d\'aimanter les âmes d\'âge en âge.'
        ]},
        { title: 'III. Convertir la fuite du temps en durée féconde', subs: [
          'A. Bongrand (VII) rappelle que la joie est dans l\'ascension présente (« monter »), non dans l\'éternité figée.',
          'B. Woolf (I) montre que conquérir du temps libre grâce à 500 £ transforme le temps subi en temps créateur.',
          'C. L\'œuvre véritable accepte sa fragilité temporelle tout en ouvrant une promesse transmise aux générations futures.'
        ]}
      ],
      intro: 'Face à la brièveté de la vie et aux caprices de l\'oubli, le créateur engage toujours une lutte avec le temps. Dans L\'Œuvre de Zola, le vieux maître Bongrand s\'angoisse du déclin de son talent tandis que Sandoz finit par douter de la postérité ; dans Un lieu à soi, Virginia Woolf rappelle combien de siècles ont condamné les femmes à l\'anonymat et au temps morcelé. Pourtant, n\'est-ce pas aussi la patience des années qui fait mûrir le cycle de Sandoz et prépare, « dans cent ans », la naissance de Judith Shakespeare — à l\'image d\'Homère qui, dans l\'Ion de Platon, continue d\'émouvoir des siècles après sa mort ? Le temps est-il donc l\'ennemi mortel du créateur ou son plus sûr allié ? Nous verrons d\'abord comment le temps use et efface, puis comment il mûrit et consacre, avant de montrer comment l\'artiste apprivoise la durée.',
      citations: ['L\'Œuvre, VII (Bongrand), X, XI (postérité), XII', 'Un lieu à soi, IV (pensée en commun), VI (dans cent ans)', 'Ion, 530b', 'Rép. X, 597c']
    },
    {
      id: 'd16', concours: 'Mines-Ponts', axis: 'Langage & Forme', difficulty: 'Difficile',
      title: 'Créer, est-ce inventer une nouvelle langue ?',
      source: 'Sujet Mines-Ponts (forme, rupture esthétique)',
      keywords: ['inventer', 'nouvelle langue (forme, syntaxe, code pictural/poétique)'],
      trap: 'Inclure la « langue » picturale de Zola (lumière du plein air vs recettes de l\'École), la « phrase féminine » brisée chez Woolf (V), et le conflit poésie/prose philosophique chez Platon (Rép. X, 607d).',
      problematique: 'Toute création authentique suppose-t-elle de briser les formes et les langages hérités, ou risque-t-elle, en s\'arrachant trop radicalement au code commun, de devenir inintelligible ?',
      plan: [
        { title: 'I. L\'insuffisance des langages hérités : créer appelle une rupture formelle', subs: [
          'A. Woolf (IV–V) : la phrase masculine du XIXe siècle ne convient pas à l\'expérience féminine ; Mary Carmichael « brise la phrase, puis la séquence » pour dire « Chloé aimait Olivia ».',
          'B. Zola : Claude rejette les recettes académiques des Beaux-Arts pour inventer la syntaxe lumineuse du plein air (II, V).',
          'C. Platon lui-même invente la forme du dialogue philosophique pour rompre avec l\'autorité séductrice de l\'épopée homérique (Rép. X, 607b).'
        ]},
        { title: 'II. Le danger de l\'idiome privé : quand la rupture coupe du monde', subs: [
          'A. Zola : au chap. XII, Claude quitte la clarté du plein air pour une langue symboliste et hallucinée (la femme aux pierreries) incompréhensible même à ses amis.',
          'B. Platon (Rép. X, 601a–b) : dépouillée de son mètre et de ses couleurs musicales, la langue poétique révèle parfois son vide de sens.',
          'C. Woolf (IV) : Jane Austen a su plier une phrase classique à son usage propre sans tout casser — prouvant que la nouveauté ne réside pas dans le seul tapage formel.'
        ]},
        { title: 'III. Renouveler la langue commune de l\'intérieur', subs: [
          'A. Woolf illustre par la forme même d\'Un lieu à soi (essai-récit libre, ironique) une langue neuve mais limpide et partageable.',
          'B. Zola/Sandoz renouvelle le roman par le naturalisme en restant lisible et ancré dans la langue de son siècle.',
          'C. Créer, c\'est infléchir le langage commun afin de rendre dicible ce qui demeurait jusque-là muet.'
        ]}
      ],
      intro: 'Lorsque Virginia Woolf examine les débuts de la romancière fictive Mary Carmichael dans Un lieu à soi, elle note d\'emblée qu\'elle « brise la phrase » pour échapper à une syntaxe façonnée par et pour les hommes. De même, Claude Lantier dans L\'Œuvre de Zola veut renverser la grammaire académique des Beaux-Arts par la lumière du plein air, tandis que Platon, au livre X de La République, oppose la prose rigoureuse de la philosophie aux charmes rythmés de la poésie. Créer revient-il alors à inventer de toutes pièces une nouvelle langue ? Nous montrerons d\'abord pourquoi toute œuvre singulière met en crise les codes hérités, avant d\'examiner le péril d\'un langage hermétique coupé d\'autrui, pour enfin définir la création comme un déplacement fécond de la langue commune.',
      citations: ['Un lieu à soi, IV (Austen), V (Mary Carmichael)', 'L\'Œuvre, II, V, XII', 'Rép. X, 601b & 607d']
    },

    // =========================================================================
    // CENTRALE-SUPÉLEC (8 sujets — 1800 mots MAX, lien résumé/dissertation)
    // =========================================================================
    {
      id: 'd17', concours: 'Centrale-Supélec', axis: 'Arcanes & Secret', difficulty: 'Difficile',
      title: 'Peut-on — et doit-on — percer les arcanes de la création ?',
      source: 'Sujet phare Centrale-Supélec (cœur même de l\'intitulé 2026-2027)',
      keywords: ['peut-on (possibilité cognitive)', 'doit-on (enjeu moral/esthétique)', 'percer les arcanes'],
      trap: 'Respecter impérativement la DOUBLE question (« peut-on » ET « doit-on ») ! Et ne jamais dépasser 1800 mots à Centrale.',
      problematique: 'Les secrets de l\'acte créateur résistent-ils par nature à l\'élucidation rationnelle, et chercher à les dévoiler menace-t-il le charme de l\'art ou libère-t-il au contraire la création de ses illusions ?',
      plan: [
        { title: 'I. L\'arcane résiste : une part de la création échappe à toute mise en équation', subs: [
          'A. Platon (Ion, 533d–534e) : l\'aimant et Tynnichos montrent qu\'aucune méthode ne suffit à expliquer d\'où jaillit le chant inspiré.',
          'B. Zola : malgré l\'analyse naturaliste de la fêlure, le mystère de l\'étincelle qui manque à Claude et qui quitte Bongrand demeure insaisissable.',
          'C. Woolf (III) : même après avoir analysé les conditions matérielles, l\'état « incandescent » de Shakespeare conserve sa part de prodige.'
        ]},
        { title: 'II. Pourtant, il est possible et nécessaire de lever le voile sur les faux mystères', subs: [
          'A. Woolf : il FAUT percer l\'arcane idéologique du génie pour révéler ses coulisses économiques (500 £, pelouse d\'Oxbridge, Judith Shakespeare) et permettre aux femmes de créer.',
          'B. Platon (Rép. X, 597e–606d) : la philosophie DOIT démonter les ressorts de l\'illusion mimétique pour protéger la raison civique.',
          'C. Zola : entrer dans l\'atelier (Sandoz, ratures, Salon, Naudet) détruit le mythe romantique destructeur au profit d\'une éthique lucide du travail.'
        ]},
        { title: 'III. Éclairer les conditions sans tuer l\'élan : une lucidité respectueuse', subs: [
          'A. Socrate lui-même reconnaît la beauté du charme poétique tout en l\'examinant avec rigueur (Rép. X, 607c).',
          'B. Woolf démonte les obstacles sociaux pour mieux préserver l\'espace libre où l\'imagination se déploie.',
          'C. Percer les faux arcanes (privilèges, impostures, recettes) rend précisément toute sa grandeur au seul vrai mystère : la naissance d\'une forme neuve.'
        ]}
      ],
      intro: 'Par définition, un arcane — du latin arcanum, ce qui repose dans un coffre secret — semble destiné à demeurer clos. Chercher à percer les secrets de la création artistique expose-t-il à un double échec : impuissance de l\'analyse rationnelle et désenchantement de l\'art ? Les trois œuvres au programme répondent de concert à cette double interrogation : dans Ion et au livre X de La République, Platon soumet l\'inspiration et l\'imitation au scalpel du logos ; dans L\'Œuvre, Émile Zola ouvre grand les portes de l\'atelier et de la physiologie du peintre ; dans Un lieu à soi, Virginia Woolf met au jour les coulisses économiques du canon littéraire. Dès lors, peut-on réellement élucider les arcanes de la création, et le doit-on sans risquer d\'en tarir la source ? Nous constaterons d\'abord la résistance irréductible d\'un mystère créateur, avant d\'établir la nécessité critique de dévoiler les coulisses de l\'art, pour enfin montrer qu\'une lucidité exigeante libère la création plutôt qu\'elle ne la détruit.',
      citations: ['Ion, 533d', 'Rép. X, 607c', 'L\'Œuvre, VII, IX, XII', 'Un lieu à soi, I, III, VI']
    },
    {
      id: 'd18', concours: 'Centrale-Supélec', axis: 'Génie & Folie', difficulty: 'Intermédiaire',
      title: 'Faut-il être « hors de soi » pour créer ?',
      source: 'Citation d\'Ion (534b) — Sujet Centrale-Supélec',
      keywords: ['faut-il', 'hors de soi (extase, folie, décentrement)', 'créer'],
      trap: 'Croiser l\'extase divine d\'Ion (534b), la folie pathologique de Claude Lantier, et le calme lucide de Sandoz / Jane Austen / l\'esprit androgyne.',
      problematique: 'La sortie hors des bornes de la raison ordinaire est-elle le prix inévitable de toute grande œuvre, ou bien la création véritable exige-t-elle au contraire une maîtrise apaisée de soi ?',
      plan: [
        { title: 'I. Être hors de soi : le paradigme de l\'extase et de l\'excès créateur', subs: [
          'A. Platon (Ion, 534b) : le poète ne crée rien tant qu\'il conserve son intellect ; il danse comme les Corybantes et les Bacchantes.',
          'B. Zola : les accès fiévreux de Claude, son exaltation de la nuit et sa lutte démente contre la toile (IX, XII) unissent génie et déséquilibre.',
          'C. Woolf (III) : l\'incandescence de l\'esprit arrache le créateur aux limites étroites du moi quotidien.'
        ]},
        { title: 'II. Le danger d\'être hors de soi : impuissance, erreur et autodestruction', subs: [
          'A. Platon (Ion, 535d & Rép. X) : perdre son bon sens rend incapable de juger et dangereux pour l\'équilibre moral de la cité.',
          'B. Zola : la folie finit par briser Claude ; c\'est Sandoz, maître de sa discipline et de ses horaires, qui achève son œuvre.',
          'C. Woolf (IV, VI) : la colère qui fait sortir Charlotte Brontë d\'elle-même altère la justesse de son roman, là où la sérénité de Jane Austen triomphe.'
        ]},
        { title: 'III. Non pas perdre la raison, mais élargir le soi', subs: [
          'A. L\'androgynie woolfienne (VI) n\'est pas délire mais harmonie supérieure des facultés.',
          'B. Ion lui-même (535e) mêle transe et vigilance froide — signe que la création réelle articule élan et contrôle.',
          'C. Créer suppose moins d\'être *hors de sa raison* que *hors de son petit ego*.'
        ]}
      ],
      intro: 'Dans l\'Ion de Platon, Socrate affirme que le poète ne saurait rien composer avant d\'être « hors de lui » et privé de son intellect. Cette image vertigineuse d\'une création née du délire semble traverser les siècles jusqu\'aux crises hallucinatoires de Claude Lantier dans L\'Œuvre de Zola. Mais face à cette fascination pour l\'extase ou la folie, la régularité méthodique de Pierre Sandoz comme l\'exigence d\'un esprit libre et serein chez Virginia Woolf (Un lieu à soi) opposent un démenti net. Faut-il donc perdre la maîtrise de soi pour créer ? Nous étudierons d\'abord la fécondité apparente de la sortie hors de soi, puis les impasses destructrices de la déraison, pour enfin distinguer la perte de la raison de l\'élargissement lucide du moi.',
      citations: ['Ion, 534b, 535d-e', 'Rép. X, 604e', 'L\'Œuvre, IX, XII', 'Un lieu à soi, IV (Austen/Brontë), VI']
    },
    {
      id: 'd19', concours: 'Centrale-Supélec', axis: 'Public & Réception', difficulty: 'Intermédiaire',
      title: 'Une œuvre est-elle achevée sans son public ?',
      source: 'Sujet Centrale-Supélec (chaîne de réception)',
      keywords: ['achevée', 'sans son public (destinataire, réception)'],
      trap: 'Articuler le dernier anneau de la chaîne aimantée (Ion, 535e), le drame de l\'incompréhension du Salon (L\'Œuvre, V & X) et l\'auditoire des étudiantes qui prolonge l\'essai de Woolf (I & VI).',
      problematique: 'Le public n\'intervient-il qu\'après coup pour juger — souvent mal — une œuvre déjà close, ou participe-t-il secrètement à son accomplissement même ?',
      plan: [
        { title: 'I. La tentation de l\'autonomie : le public apparaît comme un juge aveugle', subs: [
          'A. Zola : au Salon des Refusés (V), la foule ricane devant Plein air ; au chap. X, elle acclame le pastiche de Fagerolles et ignore L\'Enfant mort.',
          'B. Platon (Rép. X, 602b) : la foule ignorante applaudit l\'apparence ; chercher à lui plaire avilit l\'art.',
          'C. Woolf (IV) : le public et la critique masculins ont longtemps méprisé et découragé les écrivaines (M. Greg, Arnold Bennett).'
        ]},
        { title: 'II. Pourtant, sans destinataire, la chaîne créatrice reste brisée', subs: [
          'A. Platon (Ion, 535e–536a) : le spectateur est le **dernier anneau** indispensable par lequel circule la force aimantée de la Muse.',
          'B. Woolf : Un lieu à soi est né d\'une adresse directe aux étudiantes de Cambridge ; c\'est leur lecture et leur action future qui achèveront la promesse de Judith Shakespeare (VI).',
          'C. Zola : même Claude a besoin du regard d\'un pair (Bongrand, Sandoz) et souffre cruellement de l\'indifférence absolue au Salon (X).'
        ]},
        { title: 'III. Créer son propre public : de la foule passive au destinataire libre', subs: [
          'A. Woolf invente une écriture dialogique qui traite son lecteur en interlocuteur critique, non en spectateur passif.',
          'B. Zola montre que les innovations rejetées hier forment le goût du public de demain (X).',
          'C. L\'œuvre s\'achève véritablement dans la rencontre différée avec un public qu\'elle contribue elle-même à élever.'
        ]}
      ],
      intro: 'Face aux ricanements de la foule devant Plein air dans L\'Œuvre de Zola ou aux verdicts méprisants des critiques évoqués par Virginia Woolf dans Un lieu à soi, l\'artiste semble fondé à tenir le public pour un intrus étranger à l\'intégrité de son œuvre. Platon lui-même, au livre X de La République, reproche aux imitateurs de flatter une multitude ignorante. Pourtant, dans Ion, le spectateur forme le dernier anneau de la chaîne aimantée sans lequel la puissance poétique resterait inerte, et l\'essai de Woolf s\'adresse de part en part à un auditoire qu\'il appelle à poursuivre l\'œuvre. Une œuvre est-elle donc vraiment achevée sans son public ? Nous examinerons d\'abord les raisons de la défiance envers le public, avant de montrer son rôle constitutif dans la vie de l\'œuvre, pour enfin voir comment la création invente son véritable destinataire.',
      citations: ['Ion, 535e–536a', 'Rép. X, 602b', 'L\'Œuvre, V, X', 'Un lieu à soi, I, IV, VI']
    },
    {
      id: 'd20', concours: 'Centrale-Supélec', axis: 'Tradition & Rupture', difficulty: 'Intermédiaire',
      title: '« Les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires. » (V. Woolf)',
      source: 'Citation exacte d\'Un lieu à soi (chap. IV) — Sujet Centrale-Supélec',
      keywords: ['chefs-d\'œuvre', 'naissances', 'isolées et solitaires'],
      trap: 'Utiliser la métaphore biologique de la « naissance » pour croiser Woolf (lignée féminine), Zola (enfantement + filiation artistique Claude → peintres du Salon, X) et Platon (chaîne d\'Homère et des Muses).',
      problematique: 'Le chef-d\'œuvre surgit-il de la singularité souveraine d\'un génie sans ascendance, ou résulte-t-il toujours d\'une maturation collective et historique qui le dépasse ?',
      plan: [
        { title: 'I. L\'illusion du génie solitaire surgissant ex nihilo', subs: [
          'A. Zola : Claude rêve d\'une rupture absolue avec l\'École (« une botte de carottes ») et se vit en héros maudit seul contre tous.',
          'B. Platon (Ion, 534d) : Tynnichos de Chalcis paraît recevoir son unique chef-d\'œuvre d\'une grâce verticale sans apprentissage.',
          'C. Woolf (III–IV) : la gloire solitaire de Shakespeare masque l\'immense culture collective qui le portait.'
        ]},
        { title: 'II. La généalogie secrète de toute grande œuvre', subs: [
          'A. Woolf (IV) : derrière Jane Austen se tiennent Aphra Behn et des générations de femmes anonymes ; « les chefs-d\'œuvre sont le résultat de longues années de pensée en commun ».',
          'B. Zola : Claude lui-même appartient à une génération (la bande, les discussions passionnées du chap. III) et féconde toute la jeune peinture malgré son échec (X).',
          'C. Platon : Ion n\'existe que relié à Homère, lui-même inscrit dans une tradition épique et mythologique transmise à toute la Grèce (Rép. X, 606e).'
        ]},
        { title: 'III. Articuler dette collective et voix irremplaçable', subs: [
          'A. L\'héritage ne suffit pas à créer : Fagerolles pille Claude sans devenir un vrai créateur ; seul un esprit libre convertit l\'héritage en neuf.',
          'B. Woolf (V–VI) appelle chaque femme à s\'appuyer sur ses devancières pour écrire sa phrase propre.',
          'C. Le chef-d\'œuvre est ainsi le point de rencontre unique entre une mémoire collective et une singularité qui la transfigure.'
        ]}
      ],
      intro: 'La métaphore de la naissance, fréquemment appliquée aux œuvres d\'art, entretient le mythe d\'une éclosion miraculeuse due au seul génie individuel. Virginia Woolf déconstruit frontalement cette croyance au chapitre IV d\'Un lieu à soi en affirmant que « les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires ». À la lumière de l\'Ion et du livre X de La République de Platon, qui inscrivent le poète dans une chaîne de transmission culturelle et divine, et de L\'Œuvre de Zola, où le destin solitaire de Claude se détache sur le fond d\'une bande d\'artistes et d\'un héritage pictural, il convient d\'interroger le statut de l\'originalité : le chef-d\'œuvre est-il le fruit d\'une lignée collective ou d\'une rupture individuelle ? Nous montrerons d\'abord la force de l\'illusion solitaire, puis l\'ancrage historique de toute grande œuvre, avant de penser l\'alliance féconde de l\'héritage et de la singularité.',
      citations: ['Un lieu à soi, IV (Aphra Behn, naissances solitaires)', 'L\'Œuvre, III, X (précurseur)', 'Ion, 533e', 'Rép. X, 606e']
    },
    {
      id: 'd21', concours: 'Centrale-Supélec', axis: 'Sexe, Genre & Création', difficulty: 'Difficile',
      title: 'L\'identité du créateur enferme-t-elle ou nourrit-elle la création ?',
      source: 'Sujet Centrale-Supélec (sexe, classe, hérédité vs universalité)',
      keywords: ['identité (sociale, biologique, sexuée)', 'enferme-t-elle', 'nourrit-elle'],
      trap: 'Ne pas réduire « identité » au seul sexe chez Woolf ! Intégrer l\'hérédité biologique/sociale chez Zola (Claude fils de Gervaise Macquart) et l\'identité professionnelle/civique chez Platon (rhapsode d\'Éphèse, citoyen).',
      problematique: 'Les déterminations identitaires du créateur constituent-elles une prison qui limite la portée de son œuvre, ou le point d\'ancrage concret à partir duquel il peut atteindre l\'universel ?',
      plan: [
        { title: 'I. L\'identité subie comme prison et obstacle à la création', subs: [
          'A. Woolf (I–III) : être femme dans l\'Angleterre élisabéthaine ou victorienne ferme l\'école, Oxbridge et le théâtre (Judith Shakespeare) ; la conscience blessée de son sexe fausse l\'écriture (VI).',
          'B. Zola : l\'hérédité des Macquart (« la fêlure ») enferme Claude dans une fatalité névrotique ; les origines provinciales ou bourgeoises pèsent sur toute la bande.',
          'C. Platon (Ion, 541c) : Ion croit que son identité d\'Éphésien soumis à Athènes l\'empêche d\'être stratège, masquant ainsi son absence de savoir.'
        ]},
        { title: 'II. Mais l\'identité vécue offre à l\'œuvre un point de vue irremplaçable', subs: [
          'A. Woolf (V) : c\'est depuis l\'expérience spécifique des femmes que Mary Carmichael peut explorer des territoires neufs (« Chloé aimait Olivia ») ignorés par la littérature masculine.',
          'B. Zola : c\'est précisément l\'expérience vécue d\'un fils du peuple et d\'un peintre révolté qui donne à Claude son regard moderne sur Paris et la Seine.',
          'C. Sandoz puise dans sa propre histoire et son siècle la matière même de son cycle naturaliste.'
        ]},
        { title: 'III. Traverser son identité sans s\'y figer : vers l\'universel concret', subs: [
          'A. L\'esprit androgyne chez Woolf (VI) réalise la synthèse : partir d\'une vie située pour atteindre une liberté impersonnelle et universelle.',
          'B. Platon (Rép. X, 595c) invite à dépasser les attachements particuliers au nom de la vérité commune.',
          'C. L\'identité nourrit la création lorsqu\'elle sert de tremplin vers l\'autre, et l\'enferme dès qu\'elle devient un mur revendicatif ou une fatalité.'
        ]}
      ],
      intro: 'Créer, est-ce parler depuis ce que l\'on est ou s\'arracher aux déterminations qui nous définissent ? Dans Un lieu à soi, Virginia Woolf montre à la fois comment le sexe social a longtemps interdit aux femmes d\'écrire et pourquoi « il est fatal, pour quiconque écrit, de penser à son sexe ». Dans L\'Œuvre de Zola, l\'hérédité biologique des Macquart pèse sur Claude Lantier comme une fatalité, tandis que dans l\'Ion de Platon, la compétence universelle de la technè s\'oppose aux particularismes. Dès lors, l\'identité du créateur l\'emprisonne-t-elle ou féconde-t-elle son œuvre ? Nous analyserons d\'abord le poids enfermant des déterminations identitaires, puis leur richesse comme point de vue inédit sur le monde, avant de penser leur dépassement vers l\'universel.',
      citations: ['Un lieu à soi, III (Judith), V (Chloé/Olivia), VI (sexe/androgynie)', 'L\'Œuvre, II, IX (hérédité)', 'Ion, 541c', 'Rép. X, 595c']
    },
    {
      id: 'd22', concours: 'Centrale-Supélec', axis: 'Technique & Art', difficulty: 'Intermédiaire',
      title: 'La maîtrise technique suffit-elle à faire une œuvre ?',
      source: 'Sujet Centrale-Supélec (spécialement parlant pour des élèves ingénieurs !)',
      keywords: ['maîtrise technique (technè, métier, recettes)', 'suffit-elle', 'faire une œuvre'],
      trap: 'Distinguer la **technè** rationnelle valorisée par Platon, les **recettes mortes** de l\'École chez Zola (Fagerolles/Dubuche), et la **technique comme libération** (Sandoz, maîtrise de la phrase chez Woolf).',
      problematique: 'La technique n\'est-elle qu\'un savoir-faire subalterne incapable de produire la vie d\'une œuvre, ou bien la condition rigoureuse sans laquelle l\'inspiration reste muette ?',
      plan: [
        { title: 'I. La technique sans âme ne produit que des copies académiques ou des artifices', subs: [
          'A. Zola : Dubuche applique docilement les règles des Beaux-Arts sans génie ; Fagerolles transforme les trouvailles de Claude en « truc » commercial (VII, X).',
          'B. Platon (Ion, 534c–e) : la maîtrise technique ne fabrique pas la beauté poétique inspirée (contre-exemple de Tynnichos).',
          'C. Woolf (IV–V) : maîtriser les règles rhétoriques masculines ne suffit pas à saisir la vérité d\'une vie neuve.'
        ]},
        { title: 'II. Mais sans maîtrise technique, la vision échoue ou dégénère en illusion', subs: [
          'A. Platon (Ion, 532c & Rép. X, 601c) : l\'absence de technè et de science disqualifie le rhapsode et place l\'imitateur au-dessous du menuisier.',
          'B. Zola : Claude meurt précisément de l\'écart entre sa vision géniale et la défaillance de son exécution (« paralysie de la volonté », VIII), tandis que Sandoz triomphe par son métier.',
          'C. Woolf (IV) : Jane Austen doit inventer une maîtrise formelle extraordinaire pour écrire dans les interstices du salon commun.'
        ]},
        { title: 'III. La grande technique s\'oublie elle-même au service de la création', subs: [
          'A. Bongrand (VII) incarne le métier mis au service de l\'élan vivant, toujours remis en jeu.',
          'B. Chez Woolf, la maîtrise stylistique atteint l\'« incandescence » lorsqu\'elle devient invisible et transparente.',
          'C. La technique ne suffit pas à faire une œuvre, mais sans elle l\'œuvre ne parvient jamais à naître.'
        ]}
      ],
      intro: 'Pour un esprit scientifique habitué à l\'efficacité des méthodes, la tentation est grande de réduire la création à la maîtrise d\'une technique. Platon lui-même, dans Ion, interroge sans relâche la compétence du rhapsode à l\'aune de la technè et de l\'epistèmè. Pourtant, L\'Œuvre de Zola nous met en garde à travers l\'habileté creuse de Fagerolles ou le conformisme scolaire de Dubuche : la virtuosité technique peut stériliser l\'art autant que son absence paralyse Claude Lantier. Et dans Un lieu à soi, Virginia Woolf montre que l\'écriture exige d\'inventer sa propre forme par-delà les moules hérités. La maîtrise technique suffit-elle alors à faire une œuvre ? Nous verrons d\'abord pourquoi la seule technique échoue à créer, puis pourquoi son absence condamne la vision à l\'impuissance, avant de montrer comment le métier véritable s\'efface dans l\'œuvre accomplie.',
      citations: ['Ion, 532c & 534d', 'Rép. X, 601c', 'L\'Œuvre, II, VII (Fagerolles/Bongrand), VIII', 'Un lieu à soi, IV–V']
    },
    {
      id: 'd23', concours: 'Centrale-Supélec', axis: 'Plaisir & Utilité', difficulty: 'Intermédiaire',
      title: 'La création doit-elle être utile ?',
      source: 'D\'après République X (607d) — Sujet Centrale-Supélec',
      keywords: ['doit-elle (exigence morale/politique)', 'utile (à la cité, à la vie humaine, au vrai)'],
      trap: 'Utiliser directement la clausule de République X (607d : « non seulement agréable, mais utile aux États et à la vie humaine »), l\'utilité sociale/émancipatrice chez Woolf, et la tension art pur / utilité chez Zola.',
      problematique: 'Soumettre la création artistique au critère de l\'utilité détruit-il sa liberté propre, ou bien toute grande œuvre possède-t-elle une utilité supérieure qui dépasse le simple divertissement ?',
      plan: [
        { title: 'I. L\'exigence politique et sociale d\'une création utile', subs: [
          'A. Platon (Rép. X, 607a–d) : le plaisir seul est dangereux ; la poésie ne sera réadmise dans la cité que si elle se prouve utile aux États et à la vie humaine.',
          'B. Woolf (I, V, VI) : la littérature a une utilité émancipatrice vitale — briser le miroir déformant, rendre visible l\'existence des femmes et préparer un monde plus juste.',
          'C. Zola (Sandoz, VI) : le roman naturaliste veut servir la vérité scientifique et sociale de son siècle.'
        ]},
        { title: 'II. Le risque d\'asservissement : quand l\'utilité étouffe la création', subs: [
          'A. Woolf (IV, VI) : écrire par pur militantisme ou prédication (colère personnelle) abîme l\'art ; l\'esprit créateur doit rester libre et incandescent.',
          'B. Zola : l\'art soumis à l\'utilité marchande (Naudet, Fagerolles) ou à la morale bourgeoise du Salon se corrompt ; Claude défend l\'exigence absolue de la peinture pour elle-même.',
          'C. Platon (Ion, 537–540) : l\'art poétique n\'est pas utile au sens technique (le cocher ou le médecin feront toujours mieux qu\'Homère).'
        ]},
        { title: 'III. Redéfinir l\'utilité de l\'art : une utilité sans utilitarisme', subs: [
          'A. L\'œuvre est « utile » non comme un outil matériel, mais parce qu\'elle élargit notre perception du réel et de la liberté (Woolf, V : « Chloé aimait Olivia »).',
          'B. Chez Zola, le travail obstiné de Sandoz éclaire la condition humaine sans se réduire à un manuel.',
          'C. Ainsi se résout le défi de Socrate (607d) : l\'œuvre véritable sert la vie humaine précisément en refusant l\'utilitarisme étroit.'
        ]}
      ],
      intro: 'Au terme de son procès de la poésie au livre X de La République (607d), Platon lance aux amis des poètes un défi célèbre : prouver en prose que la poésie n\'est pas seulement agréable, mais « utile aux États et à la vie humaine ». Exiger de la création qu\'elle soit utile ne revient-il pas cependant à l\'asservir à la morale ou au rendement, contre la gratuité essentielle de l\'art ? Dans L\'Œuvre de Zola, la tension oppose l\'ambition sociale de Sandoz à l\'intransigeance pure de Claude et à l\'utilitarisme marchand de Naudet, tandis que Virginia Woolf, dans Un lieu à soi, conjugue combat émancipateur et refus de toute littérature de propagande. La création doit-elle alors se justifier par son utilité ? Nous analyserons d\'abord la légitimité de l\'exigence d\'utilité, puis les dangers de l\'asservissement utilitaire, avant de définir l\'utilité supérieure d\'un art libre.',
      citations: ['Rép. X, 607d', 'Ion, 537c', 'Un lieu à soi, IV, V, VI', 'L\'Œuvre, VI (Sandoz), VII (Naudet)']
    },
    {
      id: 'd24', concours: 'Centrale-Supélec', axis: 'Création & Destruction', difficulty: 'Difficile',
      title: 'Toute création porte-t-elle en elle une part de destruction ?',
      source: 'Sujet Centrale-Supélec',
      keywords: ['toute création', 'porte en elle', 'destruction (de l\'ancien, de soi, des esquisses)'],
      trap: 'Croiser la destruction physique des toiles (Claude au chap. II, Sandoz brûlant la toile au chap. XII), la destruction des conventions (Woolf : briser la phrase, tuer l\'Ange du foyer implicite), et la censure destructrice chez Platon (Rép. X).',
      problematique: 'La violence destructrice qui accompagne si souvent l\'acte créateur est-elle le signe de son échec pathologique, ou le passage obligé par lequel le neuf se fraye un chemin ?',
      plan: [
        { title: 'I. Créer suppose de briser l\'ancien : une destruction libératrice', subs: [
          'A. Woolf (V) : pour inventer sa voix, Mary Carmichael doit « briser la phrase, puis la séquence » héritées ; Woolf démolit les mythes du British Museum.',
          'B. Zola : Claude veut renverser l\'académisme momifié de l\'École des Beaux-Arts pour faire entrer le soleil dans la peinture (II, III).',
          'C. Platon : pour fonder la cité juste et la philosophie, Socrate doit rompre douloureusement avec l\'autorité séculaire d\'Homère (Rép. X, 595c).'
        ]},
        { title: 'II. Quand la destruction se retourne contre l\'œuvre et le créateur', subs: [
          'A. Zola : Claude gratte au couteau le visage de sa femme peinte « comme un meurtre » (II), gâche ses ébauches (VIII), détruit sa famille et se détruit lui-même (XII) ; Sandoz finit par brûler la toile maudite.',
          'B. Platon (Rép. X, 605b–606d) : la poésie imitative détruit l\'équilibre rationnel de l\'âme du spectateur.',
          'C. Woolf (IV) : une colère purement destructrice et vengeresse déforme l\'écriture au lieu de la libérer.'
        ]},
        { title: 'III. Détruire pour édifier : la négativité maîtrisée', subs: [
          'A. Woolf ne brûle pas le passé : elle intègre Shakespeare et Jane Austen tout en brisant les carcans sociaux.',
          'B. Sandoz (Zola) détruit la toile mortifère de Claude par pitié, mais choisit de bâtir patiemment son cycle (« Allons travailler »).',
          'C. La part de destruction n\'est féconde en création que lorsqu\'elle reste subordonnée à un élan constructif.'
        ]}
      ],
      intro: 'Au chapitre II de L\'Œuvre, Claude Lantier, pris d\'une rage d\'impuissance, racle au couteau la figure qu\'il vient de peindre dans un geste que Zola compare à un meurtre ; au dernier chapitre, Sandoz jette au feu la grande toile devant laquelle son ami s\'est pendu. L\'acte qui fait naître semble étrangement voisin de celui qui anéantit. Dans Un lieu à soi, Virginia Woolf salue de même l\'audace de Mary Carmichael qui « brise la phrase » masculine, tandis que Platon, au livre X de La République, n\'hésite pas à congédier Homère pour bâtir la cité juste. Toute création enveloppe-t-elle donc une part nécessaire de destruction ? Nous verrons d\'abord la fécondité d\'une rupture destructrice des carcans anciens, puis le péril d\'une destruction retournée contre l\'œuvre et la vie, avant de montrer comment la création subordonne la négation à la construction.',
      citations: ['L\'Œuvre, II (meurtre au couteau), XII (toile brûlée)', 'Un lieu à soi, V (briser la phrase)', 'Rép. X, 595c & 605b']
    },

    // =========================================================================
    // CCINP (8 sujets — clarté, rigueur textuelle, équilibre des 3 œuvres)
    // =========================================================================
    {
      id: 'd25', concours: 'CCINP', axis: 'Don & Mérite', difficulty: 'Accessible',
      title: 'La création est-elle un don ou une conquête ?',
      source: 'Sujet phare CCINP',
      keywords: ['don (reçu gratuitement, grâce, hérédité)', 'ou', 'conquête (effort, lutte sociale et personnelle)'],
      trap: 'Nuancer le « don » : don divin (Ion), don maudit/héréditaire (Claude), don empêché sans conquête matérielle (Judith Shakespeare).',
      problematique: 'L\'œuvre d\'art procède-t-elle d\'une grâce reçue sans mérite par quelques élus, ou d\'une conquête obstinée sur la matière, sur soi et sur l\'histoire ?',
      plan: [
        { title: 'I. L\'expérience du don : une part de grâce qui échappe à la volonté', subs: [
          'A. Platon (Ion, 533d–534e) : la theia moira (dispensation divine) fait du poète un élu mû par l\'aimant de la Muse (Tynnichos).',
          'B. Zola : Claude possède d\'emblée une vision lumineuse que ni Dubuche ni Chaîne n\'obtiendront jamais par effort.',
          'C. Woolf (III) : le génie de Shakespeare et de sa sœur fictive Judith est posé comme une donnée vive de départ.'
        ]},
        { title: 'II. Mais le don seul ne crée rien : la création comme conquête', subs: [
          'A. Woolf : l\'histoire de Judith Shakespeare prouve implacablement que sans conquête matérielle et politique (500 £, lieu clos, éducation), le don le plus éclatant périt.',
          'B. Zola : Claude prouve qu\'un don non discipliné tourne à la tragédie ; Sandoz conquiert son œuvre jour après jour (« Allons travailler »).',
          'C. Platon (Ion, 532c & Rép. X) : seul un savoir conquis par la raison (epistèmè / technè) possède une valeur véritable et transmissible.'
        ]},
        { title: 'III. Convertir le don en conquête : de la grâce subie à l\'œuvre assumée', subs: [
          'A. Bongrand (VII) rappelle que la vraie joie est de « monter », c\'est-à-dire de reconquérir sans cesse son art.',
          'B. Woolf (VI) montre que la conquête collective des femmes libère enfin les dons enfouis.',
          'C. La création naît là où un élan singulier accepte de se soumettre à l\'épreuve d\'une conquête patiente.'
        ]}
      ],
      intro: 'Devant la beauté souveraine d\'un poème d\'Homère ou d\'une toile lumineuse, le spectateur parle spontanément de « don », comme si le créateur recevait gratuitement un privilège tombé du ciel. C\'est précisément cette hypothèse de la dispensation divine (theia moira) que Socrate développe dans l\'Ion de Platon. Mais dans L\'Œuvre de Zola, le don fulgurant de Claude Lantier ne le sauve pas du naufrage, tandis que l\'obstination de Sandoz triomphe ; et dans Un lieu à soi, Virginia Woolf démontre à travers Judith Shakespeare que le plus haut don s\'étouffe sans la conquête de conditions matérielles. La création relève-t-elle alors d\'un don reçu ou d\'une conquête active ? Nous examinerons d\'abord la part irréductible du don, puis les raisons qui font de la création une conquête, avant de penser leur articulation.',
      citations: ['Ion, 534c–e', 'L\'Œuvre, VII, IX, XII', 'Un lieu à soi, III (Judith), VI']
    },
    {
      id: 'd26', concours: 'CCINP', axis: 'Génie & Travail', difficulty: 'Accessible',
      title: '« Il faut avoir du génie ou en crever ! » (É. Zola) — Cette devise éclaire-t-elle les arcanes de la création ?',
      source: 'Citation exacte de L\'Œuvre (chap. IX, Claude à Christine) — Sujet CCINP',
      keywords: ['Il faut (impératif tragique)', 'génie', 'ou en crever (tout ou rien)', 'éclaire-t-elle'],
      trap: 'Bien identifier le locuteur : c\'est **Claude** au chap. IX (et non Zola lui-même !). Opposer immédiatement à Sandoz (« Allons travailler »), à Woolf (refus du martyre romantique) et à Platon (critique de la démesure irrationnelle).',
      problematique: 'L\'exigence radicale du tout-ou-rien exprimée par Claude révèle-t-elle la grandeur tragique de la vocation créatrice, ou dissimule-t-elle une impasse mortifère dont l\'artiste doit se délivrer ?',
      plan: [
        { title: 'I. Ce que cette devise éclaire : l\'exigence d\'absolu et le refus de la médiocrité', subs: [
          'A. Zola : Claude refuse la facilité mercantile de Fagerolles et la routine académique de Dubuche ; créer engage l\'existence entière.',
          'B. Platon (Ion, 534b) : la vraie poésie n\'est pas un petit métier médiocre, elle relève d\'un transport exceptionnel.',
          'C. Woolf (III) : l\'esprit de l\'artiste exige une « incandescence » sans compromis avec la banalité ni le ressentiment.'
        ]},
        { title: 'II. Ce que cette devise aveugle : l\'impasse destructrice du culte du génie', subs: [
          'A. Zola lui-même réfute Claude par son suicide (XII) et par Sandoz, qui choisit de vivre et de travailler malgré l\'imperfection.',
          'B. Woolf (III) montre que Judith Shakespeare ne meurt pas d\'un manque de génie, mais d\'un manque de 500 £ et de liberté — le culte tragique du génie masque les causes sociales.',
          'C. Platon (Rép. X) refuse que l\'exaltation artistique prime sur la sagesse, la mesure et le bien de la cité.'
        ]},
        { title: 'III. Dépasser l\'alternative mortifère : ni médiocrité complaisante, ni sacrifice suicidaire', subs: [
          'A. Bongrand (VII) et Sandoz (XII) incarnent une exigence haute mais vivable.',
          'B. Woolf (IV, VI) valorise aussi les écrivaines modestes et patientes qui préparent les chefs-d\'œuvre sans « en crever ».',
          'C. Créer durablement, c\'est tenir ensemble haute ambition et acceptation humaine de la finitude.'
        ]}
      ],
      intro: '« Il faut avoir du génie ou en crever ! » : lancé par Claude Lantier à Christine au chapitre IX de L\'Œuvre de Zola, ce cri résume avec une violence tragique l\'éthique romantique de l\'absolu artistique. Une telle devise permet-elle véritablement de comprendre les arcanes de la création ? Si elle fait sentir l\'exigence farouche qui arrache l\'artiste à la médiocrité, elle se heurte aussitôt au démenti du roman lui-même — clos par le sobre « Allons travailler » de Sandoz —, au matérialisme lucide de Virginia Woolf dans Un lieu à soi, ainsi qu\'à la mesure philosophique défendue par Platon dans Ion et La République (livre X). Cette alternative du tout-ou-rien révèle-t-elle alors l\'essence de la création ou son piège le plus mortel ? Nous verrons d\'abord sa part de vérité héroïque, puis son aveuglement tragique, avant de lui substituer une éthique féconde de l\'effort.',
      citations: ['L\'Œuvre, IX (Claude), XII (Sandoz)', 'Un lieu à soi, III (Judith), IV', 'Ion, 534b', 'Rép. X, 604e']
    },
    {
      id: 'd27', concours: 'CCINP', axis: 'Doute & Création', difficulty: 'Accessible',
      title: 'Le doute paralyse-t-il ou féconde-t-il le créateur ?',
      source: 'Sujet CCINP',
      keywords: ['doute', 'paralyse-t-il', 'féconde-t-il'],
      trap: 'Utiliser la « paralysie de la volonté » de Claude (VIII), le doute fécond de Bongrand (VII) et Sandoz (XI), l\'enquête tâtonnante et modeste de Woolf (I), et le doute socratique qui réveille Ion de sa suffisance !',
      problematique: 'Le doute qui assaille l\'artiste devant son œuvre est-il une maladie qui brise l\'élan créateur, ou la vigilance critique qui le préserve de la suffisance et de la facilité ?',
      plan: [
        { title: 'I. Le doute paralysant : quand l\'autocritique détruit le geste', subs: [
          'A. Zola : chez Claude, le doute vire à « une véritable paralysie de la volonté » (VIII), le poussant à gratter sans cesse ses toiles jusqu\'au suicide.',
          'B. Woolf (II–III) : le doute intériorisé que le discours patriarcal (« on ne peut rien attendre d\'une femme ») insuffle aux écrivaines étouffe leur audace.',
          'C. Platon (Ion, 534b) : l\'inspiré qui réfléchit trop brise le courant magnétique de la Muse.'
        ]},
        { title: 'II. Le doute fécond : antidote à la vanité et moteur d\'exigence', subs: [
          'A. Platon (Ion) : l\'absence totale de doute d\'Ion (sûr d\'être le meilleur rhapsode et général) signe sa médiocrité intellectuelle ; le doute socratique ouvre la voie du vrai.',
          'B. Zola : le trac du vieux maître Bongrand (VII) et les remises en question de Sandoz (IX) les protègent du cynisme satisfait de Fagerolles.',
          'C. Woolf (I) : la narratrice avance en doutant, en cherchant, en refusant le ton péremptoire du Professeur von X — cette inquiétude nourrit la finesse de son essai.'
        ]},
        { title: 'III. Apprivoiser le doute : du doute destructeur au doute créateur', subs: [
          'A. Chez Woolf, l\'indépendance matérielle chasse le doute humiliant (peur de déplaire) pour ne garder que l\'exigence artistique.',
          'B. Sandoz transforme le doute en énergie de travail quotidien plutôt qu\'en désespoir.',
          'C. Le doute féconde le créateur tant qu\'il reste un outil de lucidité au service de l\'action.'
        ]}
      ],
      intro: 'Rien ne semble plus contraire à l\'élan de la création que le doute. Dans L\'Œuvre de Zola, c\'est précisément un doute rongeur qui plonge Claude Lantier dans « une véritable paralysie de la volonté », tandis que Virginia Woolf montre dans Un lieu à soi comment le doute instillé par une société hostile brise la confiance des créatrices. Pourtant, l\'aplomb imperturbable du rhapsode Ion chez Platon, tout comme la suffisance commerciale de Fagerolles chez Zola, démontrent que la certitude aveugle est l\'ennemie du vrai talent. Le doute est-il alors le poison ou le ferment de la création ? Nous examinerons d\'abord la face paralysante du doute, puis sa vertu critique et féconde, avant de distinguer le doute subi qui stérilise du doute actif qui élève.',
      citations: ['L\'Œuvre, VII (Bongrand), VIII (paralysie), X (Fagerolles)', 'Ion, 530c & 541b', 'Un lieu à soi, I, II (Professeur von X)']
    },
    {
      id: 'd28', concours: 'CCINP', axis: 'Liberté & Contrainte', difficulty: 'Intermédiaire',
      title: 'La création s\'épanouit-elle dans la liberté totale ou grâce aux contraintes ?',
      source: 'Sujet CCINP',
      keywords: ['liberté totale', 'grâce aux contraintes (matérielles, formelles, sociales)'],
      trap: 'Ne JAMAIS confondre les **contraintes injustes qui écrasent** (misère, patriarcat chez Woolf) et les **contraintes fécondes choisies** (discipline de Sandoz, règles d\'un genre, vérité chez Platon).',
      problematique: 'Toute contrainte est-elle un frein dont le créateur doit s\'affranchir, ou existe-t-il des contraintes choisies qui donnent précisément à la liberté créatrice sa forme et sa force ?',
      plan: [
        { title: 'I. Les contraintes subies étouffent la création : l\'exigence première de liberté', subs: [
          'A. Woolf (I–III, VI) : sans liberté matérielle (500 £) ni liberté d\'aller et venir, le génie de Judith Shakespeare périt.',
          'B. Zola : les règles rigides du Salon officiel et les contraintes de la misère étranglent Claude.',
          'C. Platon (Rép. X) : une cité qui cadenasse la poésie sous censure stricte réduit son champ aux seuls hymnes officiels.'
        ]},
        { title: 'II. Mais la liberté sans bornes ni discipline peut conduire au chaos', subs: [
          'A. Zola : Claude, livré à la liberté vertigineuse de son hangar de 8 mètres sur 5 (IX), s\'égare dans une démesure qu\'il ne maîtrise plus ; Sandoz s\'impose une discipline stricte.',
          'B. Woolf (IV) : la contrainte du salon commun pousse Jane Austen à une économie stylistique prodigieuse et oriente les femmes vers le roman.',
          'C. Platon (Ion, 532c & Rép. X, 602d) : la rigueur des règles de la technè et de la mesure rationnelle protège de l\'arbitraire.'
        ]},
        { title: 'III. Distinguer contraintes oppressives et contraintes fécondes', subs: [
          'A. Supprimer les entraves matérielles et politiques (Woolf) pour pouvoir choisir ses propres exigences esthétiques.',
          'B. Chez Zola, la contrainte du réel observé guide le peintre sans l\'enfermer dans des recettes mortes.',
          'C. La vraie liberté créatrice n\'est pas l\'absence de règles, mais la capacité de se donner ses propres lois.'
        ]}
      ],
      intro: 'Spontanément, la création apparaît comme le royaume de la liberté sans entraves. Virginia Woolf ne rappelle-t-elle pas dans Un lieu à soi que les contraintes sociales, domestiques et économiques ont longtemps interdit aux femmes d\'écrire ? Pourtant, la liberté démesurée dans laquelle Claude Lantier s\'enferme face à sa toile gigantesque dans L\'Œuvre de Zola tourne à l\'égarement, tandis que la discipline stricte de Sandoz — tout comme la rigueur de la technè défendue par Platon dans Ion — prouve la fécondité de la règle. La création requiert-elle donc une liberté absolue ou des contraintes ? Nous verrons d\'abord comment les contraintes subies étouffent l\'art, puis comment l\'absence de discipline menace la création, afin de distinguer entraves destructrices et contraintes libératrices.',
      citations: ['Un lieu à soi, III, IV (Austen), VI', 'L\'Œuvre, VIII, IX, XII', 'Ion, 532c', 'Rép. X, 607a']
    },
    {
      id: 'd29', concours: 'CCINP', axis: 'Création & Plaisir', difficulty: 'Accessible',
      title: 'Créer est-il une joie ou une souffrance ?',
      source: 'Sujet CCINP (Bongrand / Sandoz / Claude / Woolf / Platon)',
      keywords: ['joie', 'souffrance', 'ou (tension interne)'],
      trap: 'Mobiliser la phrase magnifique de Bongrand au chap. VII (« la joie n\'était pas d\'être arrivé là-haut, mais de monter »), l\'extase d\'Ion et la souffrance d\'accouchement de Sandoz/Claude !',
      problematique: 'La souffrance si souvent décrite dans les coulisses de l\'atelier condamne-t-elle la création au malheur, ou la joie créatrice naît-elle précisément au cœur de l\'effort surmonté ?',
      plan: [
        { title: 'I. L\'envers douloureux des arcanes : la création comme tourment', subs: [
          'A. Zola : Claude vit la peinture comme une torture (« lutte contre l\'Ange », IX) jusqu\'au suicide ; Sandoz compare chaque livre à un accouchement douloureux qui dévore sa vie (IX).',
          'B. Woolf : l\'amertume de l\'exclusion, la peur des critiques et le destin tragique de Judith Shakespeare montrent la souffrance sociale des créatrices.',
          'C. Platon (Rép. X, 595c) : même la critique de la poésie est vécue douloureusement par Socrate, déchiré entre son affection pour Homère et le Vrai.'
        ]},
        { title: 'II. Mais la création porte une joie et un enchantement irréductibles', subs: [
          'A. Platon (Ion, 534a–b) : les poètes butinent le miel dans les jardins des Muses ; la poésie procure un charme souverain reconnu jusque dans Rép. X (607c).',
          'B. Zola : l\'ivresse lumineuse des débuts de Claude à Paris et Bennecourt (III, VI) ; la formule lucide de Bongrand (« la joie n\'était pas d\'être arrivé là-haut, mais de monter », VII).',
          'C. Woolf (I, V, VI) : le plaisir vif de la pensée libre, de l\'humour ironique et de la découverte d\'un continent littéraire nouveau (« Chloé aimait Olivia »).'
        ]},
        { title: 'III. Une joie conquise à travers la peine : le dépassement de l\'alternative', subs: [
          'A. La souffrance n\'est pas un gage automatique de génie (Claude) ; la vraie joie créatrice naît d\'un travail libéré du ressentiment (Woolf, III : incandescence).',
          'B. Sandoz accepte la douleur de l\'effort comme le prix consenti d\'une vie pleine de sens.',
          'C. Créer unit ainsi la peine de l\'enfantement et la joie incomparable de faire exister une forme nouvelle.'
        ]}
      ],
      intro: 'Qu\'y a-t-il derrière la beauté apaisée d\'un chef-d\'œuvre : la grâce joyeuse des poètes butinant dans les jardins des Muses évoqués par Platon dans Ion, ou l\'effort « de sang et de larmes » qui brise Claude Lantier dans L\'Œuvre de Zola ? Entre le plaisir lumineux de la pensée libre chez Virginia Woolf (Un lieu à soi) et les aveux douloureux de Sandoz ou de Bongrand, la création semble osciller sans cesse entre enchantement et supplice. Créer est-il donc une joie ou une souffrance ? Nous explorerons d\'abord la part de tourment inscrite dans l\'atelier, puis la joie profonde qui anime le geste créateur, avant de montrer comment la joie véritable naît au sein même de l\'effort.',
      citations: ['Ion, 534a-b', 'Rép. X, 607c', 'L\'Œuvre, VII (Bongrand), IX (Claude/Sandoz)', 'Un lieu à soi, I, III, V']
    },
    {
      id: 'd30', concours: 'CCINP', axis: 'L\'Artiste et le Monde', difficulty: 'Intermédiaire',
      title: 'Le créateur doit-il fuir le monde ou s\'y plonger ?',
      source: 'Sujet CCINP',
      keywords: ['fuir le monde (retrait, idéal)', 's\'y plonger (observation, engagement, réel)'],
      trap: 'Utiliser l\'alternance Paris / Bennecourt chez Zola, Oxbridge / Londres / chambre close chez Woolf, et la retraite vers les Idées vs la cité chez Platon.',
      problematique: 'La création réclame-t-elle de se retrancher du tumulte du monde pour contempler un idéal pur, ou ne puise-t-elle sa force que dans l\'immersion concrète au cœur du réel ?',
      plan: [
        { title: 'I. L\'appel du retrait : fuir le bruit du monde pour créer', subs: [
          'A. Woolf (I, VI) : fermer la porte de sa chambre à clé protège l\'esprit contre le vacarme social et familial.',
          'B. Zola : Claude fuit Paris et les intrigues du Salon pour quatre années à Bennecourt (VI), puis s\'enferme rue Tourlaque.',
          'C. Platon (Rép. X) : l\'esprit philosophique se détourne des apparences fluctuantes du monde sensible pour contempler les Idées.'
        ]},
        { title: 'II. Mais fuir durablement le monde vide l\'œuvre de sa substance', subs: [
          'A. Zola : à Bennecourt, Claude finit par s\'ennuyer et revenir à Paris ; c\'est le spectacle vivant des quais et de la Cité (VIII) qui nourrit son art, tandis que son enfermement final le rend fou.',
          'B. Woolf (III, VI) : c\'est en observant la rue londonienne (l\'homme et la femme dans le taxi) que naît l\'intuition de l\'androgynie ; les sœurs Brontë ont souffert du manque d\'expérience du monde (IV).',
          'C. Platon (Rép. X, 607d) : la poésie n\'a de valeur que rapportée à la vie des cités.'
        ]},
        { title: 'III. La respiration créatrice : s\'immerger pour voir, se retirer pour façonner', subs: [
          'A. Chez Woolf, la chambre à soi possède une **fenêtre** sur Londres : retrait et ouverture au monde s\'équilibrent.',
          'B. Sandoz fréquente la société parisienne tout en réservant ses heures matinales à la table d\'écriture.',
          'C. Créer exige un double mouvement : plonger dans le monde pour en recueillir la vie, puis prendre distance pour lui donner forme.'
        ]}
      ],
      intro: 'Faut-il fermer la porte au monde pour entendre sa voix intérieure, ou ouvrir grand ses yeux sur la rue et la société ? Les œuvres au programme semblent partagées : Virginia Woolf réclame dans Un lieu à soi une pièce fermant à clé, mais reproche à l\'enfermement domestique d\'avoir privé les sœurs Brontë de l\'expérience du monde ; dans L\'Œuvre de Zola, Claude alterne entre la retraite de Bennecourt et la fièvre de Paris ; et Platon, dans Ion et La République (livre X), confronte l\'envol vers le divin aux exigences de la cité. Le créateur doit-il alors fuir le monde ou s\'y plonger ? Nous verrons d\'abord la nécessité du retrait, puis le tarissement que provoque la fuite, avant de penser la création comme un va-et-vient fécond entre immersion et distance.',
      citations: ['Un lieu à soi, I, IV (Brontë), VI (taxi à Londres)', 'L\'Œuvre, VI (Bennecourt), VIII (pont des Saints-Pères)', 'Rép. X, 607d']
    },
    {
      id: 'd31', concours: 'CCINP', axis: 'Mémoire & Oubli', difficulty: 'Intermédiaire',
      title: 'La création est-elle un combat contre l\'oubli ?',
      source: 'Sujet CCINP',
      keywords: ['combat', 'oubli (mort, anonymat historique, effacement)'],
      trap: 'Mobiliser les « femmes anonymes » de Woolf (« Anonyme était souvent une femme », III), l\'obsession d\'immortalité de Claude et le cimetière de Saint-Ouen chez Zola, et la mémoire d\'Homère dans Ion.',
      problematique: 'L\'élan créateur vise-t-il avant tout à arracher un nom et une trace au néant de l\'oubli, ou bien cette quête d\'immortalité risque-t-elle de détourner l\'artiste du sens véritable de son travail ?',
      plan: [
        { title: 'I. Créer pour sauver de l\'oubli : mémoire, survie et justice historique', subs: [
          'A. Woolf (III–IV) : exhumer la mémoire des femmes effacées (« Anonyme était une femme ») et redonner un visage à Judith Shakespeare constitue le cœur éthique de l\'essai.',
          'B. Zola : Claude peint même son fils mort (IX) pour le retenir sur la toile ; Sandoz veut dresser le monument durable de son siècle.',
          'C. Platon (Ion, 530b, 534d) : le poème de Tynnichos et l\'épopée d\'Homère traversent les générations en gardant vive la mémoire des héros.'
        ]},
        { title: 'II. Les illusions de la gloire éternelle et le spectre du néant', subs: [
          'A. Zola (XI) : Sandoz doute de la justice de la postérité, et Claude conclut que les œuvres n\'ajouteront rien à la poussière de la terre ; la toile maudite finit brûlée (XII).',
          'B. Platon (Rép. X, 599c) : si Homère avait voulu laisser une trace réelle, il aurait accompli des actes utiles plutôt que des simulacres.',
          'C. Woolf (VI) : s\'obséder pour son nom propre contredit l\'impersonnalité incandescente de Shakespeare.'
        ]},
        { title: 'III. Non pas immortaliser son ego, mais transmettre un flambeau vivant', subs: [
          'A. Chez Woolf (VI), le combat contre l\'oubli ne vise pas la gloire vaniteuse, mais la transmission d\'une liberté aux générations futures.',
          'B. Bongrand (VII) et Sandoz (XII) trouvent la valeur de l\'œuvre dans l\'effort présent plutôt que dans un monument incertain.',
          'C. La création lutte contre l\'oubli non en figeant un nom, mais en maintenant vivante une parole partageable.'
        ]}
      ],
      intro: 'Lorsque Virginia Woolf note dans Un lieu à soi que « Anonyme était souvent une femme », elle révèle combien l\'oubli historique pèse sur les créateurs sans voix. De même, dans L\'Œuvre de Zola, l\'obsession de Claude Lantier — jusqu\'à peindre le cadavre de son enfant — dit la terreur de disparaître sans trace, tandis que l\'épopée homérique célébrée dans l\'Ion de Platon défie les siècles. Pourtant, au cimetière de Saint-Ouen, Claude doute que les œuvres ajoutent rien à la poussière, et Platon rappelle au livre X de La République la vanité des simulacres. La création est-elle donc un combat contre l\'oubli ? Nous montrerons d\'abord sa puissance mémorielle, puis les illusions de l\'immortalité glorieuse, avant de comprendre la création comme transmission vivante.',
      citations: ['Un lieu à soi, III (Anonyme / Judith), VI', 'L\'Œuvre, IX (L\'Enfant mort), XI (poussière), XII', 'Ion, 534d', 'Rép. X, 599c']
    },
    {
      id: 'd32', concours: 'CCINP', axis: 'Créateur & Œuvre', difficulty: 'Intermédiaire',
      title: 'L\'œuvre échappe-t-elle toujours à son créateur ?',
      source: 'Sujet CCINP',
      keywords: ['échappe-t-elle', 'toujours', 'son créateur (propriété, maîtrise, sens)'],
      trap: 'Croiser 3 sens d\'« échapper » : l\'origine échappe au poète (Ion), l\'exécution et le destin de la toile échappent à Claude (L\'Œuvre), le sens et la postérité dépassent l\'auteur (Woolf).',
      problematique: 'L\'œuvre d\'art appartient-elle souverainement à celui qui la conçoit, ou bien ne devient-elle pleinement œuvre qu\'au moment où elle lui échappe ?',
      plan: [
        { title: 'I. L\'œuvre échappe en amont comme en aval à son auteur', subs: [
          'A. Platon (Ion, 534d) : dès sa naissance, le poème n\'appartient pas au poète mais au dieu qui parle par sa bouche.',
          'B. Zola : Claude n\'arrive ni à dompter sa toile (la femme nue le domine et le tue, XII) ni à maîtriser sa réception (ses trouvailles sont pillées par Fagerolles, X).',
          'C. Woolf (III) : une fois achevée, la grande œuvre comme celle de Shakespeare se détache si bien de son auteur qu\'on ignore ses opinions privées.'
        ]},
        { title: 'II. Mais l\'artiste n\'est pas dépossédé de toute responsabilité ni de tout travail', subs: [
          'A. Zola : Sandoz assume l\'architecture de son cycle, sa méthode et ses choix esthétiques jusqu\'au bout.',
          'B. Woolf (I, VI) : l\'œuvre reste « à soi » par l\'indépendance conquise, la signature et la voix singulière de la conférencière.',
          'C. Platon (Rép. X) tient précisément les poètes pour responsables des effets moraux de leurs œuvres sur la cité.'
        ]},
        { title: 'III. Accepter que l\'œuvre nous dépasse pour qu\'elle vive', subs: [
          'A. Claude meurt de vouloir posséder absolument sa toile comme un absolu ; Sandoz accepte de livrer ses livres imparfaits au monde.',
          'B. Woolf montre que le livre échappe heureusement à l\'auteur pour nourrir les lectrices futures.',
          'C. L\'œuvre réussie n\'est ni un objet totalement soumis ni un monstre incontrôlable, mais un don qui commence une vie autonome.'
        ]}
      ],
      intro: 'Nous disons spontanément « son œuvre », comme si l\'artiste en détenait la pleine propriété et l\'entière maîtrise. Pourtant, dès l\'Ion de Platon, le poète n\'est même pas le véritable auteur de ses vers, dictés par le dieu ; dans L\'Œuvre de Zola, la femme peinte finit par dominer Claude Lantier jusqu\'à causer sa mort, tandis que ses inventions lui sont dérobées par Fagerolles ; et dans Un lieu à soi, Virginia Woolf admire chez Shakespeare une œuvre totalement détachée de la personne de son créateur. L\'œuvre échappe-t-elle donc toujours à celui qui la fait naître ? Nous verrons d\'abord comment elle déborde son auteur de toutes parts, puis quelle part de responsabilité et de maîtrise demeure néanmoins au créateur, avant de montrer que cet échappement est la condition même de la vie de l\'œuvre.',
      citations: ['Ion, 534d', 'Rép. X, 605c', 'L\'Œuvre, X, XII', 'Un lieu à soi, III (Shakespeare), VI']
    },

    // =========================================================================
    // E3A-POLYTECH & BANQUE PT (4 sujets supplémentaires = 36 sujets au total !)
    // =========================================================================
    {
      id: 'd33', concours: 'e3a-Polytech', axis: 'Hasard & Méthode', difficulty: 'Accessible',
      title: 'Quelle est la part du hasard dans les arcanes de la création ?',
      source: 'Sujet type e3a-Polytech',
      keywords: ['part du hasard (rencontre, accident, naissance)', 'arcanes'],
      trap: 'Explorer le hasard biographique/social (naître femme ou homme chez Woolf, hériter de 500 £ ; rencontre de Christine sous l\'orage chez Zola) vs l\'élection divine imprévisible (Ion) vs la méthode anti-hasard (Sandoz, technè).',
      problematique: 'La création est-elle soumise aux coups de dés de la fortune, de la naissance et de l\'inspiration, ou consiste-t-elle justement à apprivoiser le hasard par le travail et la lucidité ?',
      plan: [
        { title: 'I. L\'omniprésence du hasard dans la naissance des œuvres', subs: [
          'A. Woolf (I–III) : le hasard de la naissance (naître William ou Judith Shakespeare) et le hasard d\'un héritage (la tante morte d\'une chute de cheval à Bombay, II) pèsent lourdement sur le destin créateur.',
          'B. Zola : la rencontre fortuite de Christine un soir d\'orage (I) et le hasard biologique de l\'hérédité (la fêlure) orientent toute la vie de Claude.',
          'C. Platon (Ion, 534c–e) : la grâce poétique frappe imprévisiblement un médiocre comme Tynnichos.'
        ]},
        { title: 'II. Mais le hasard seul ne crée rien : l\'exigence de méthode et de justice', subs: [
          'A. Platon (Ion, 532c & Rép. X) : opposer la rigueur de la technè et de la mesure à l\'aléa irrationnel.',
          'B. Zola : Sandoz refuse d\'attendre un coup de chance et construit son œuvre par la discipline quotidienne.',
          'C. Woolf (VI) : on ne peut laisser la création des femmes au hasard d\'une tante riche — il faut bâtir des conditions sociales stables.'
        ]},
        { title: 'III. Transformer la rencontre fortuite en nécessité esthétique', subs: [
          'A. Claude transforme l\'accident de la nuit d\'orage en vision picturale (I) ; Woolf fait d\'une simple scène de taxi (VI) une révélation philosophique.',
          'B. Créer, c\'est posséder un esprit assez préparé pour féconder le hasard lorsqu\'il se présente.'
        ]}
      ],
      intro: 'Une chute de cheval à Bombay lègue à la narratrice d\'Un lieu à soi cinq cents livres de rente ; un déraillement ferroviaire pousse Christine devant la porte de Claude Lantier au premier chapitre de L\'Œuvre ; un caprice divin fait chanter le médiocre Tynnichos dans l\'Ion de Platon. Le hasard semble ainsi régner en maître dans les coulisses de la création. Faut-il pour autant abandonner l\'art aux coups de dés de la fortune ? Nous mesurerons d\'abord le rôle décisif du hasard, avant de montrer que le travail et la raison lui résistent, pour enfin comprendre la création comme l\'art de convertir le hasard en nécessité.',
      citations: ['Un lieu à soi, II (tante Mary Beton), III (Judith), VI', 'L\'Œuvre, I, XII', 'Ion, 534d-e']
    },
    {
      id: 'd34', concours: 'e3a-Polytech', axis: 'Ambition & Modestie', difficulty: 'Accessible',
      title: 'L\'ambition démesurée fait-elle le grand créateur ?',
      source: 'Sujet type e3a-Polytech',
      keywords: ['ambition démesurée', 'fait-elle', 'grand créateur'],
      trap: 'Opposer Claude (toile de 8m×5m, vouloir tout peindre) à Bongrand, Sandoz, Jane Austen (miniatures parfaites) et à la prétention démesurée d\'Ion (se croyant stratège !).',
      problematique: 'La démesure de l\'ambition est-elle l\'élan indispensable qui arrache l\'art à la médiocrité, ou le vertige qui conduit le créateur à l\'impuissance et au ridicule ?',
      plan: [
        { title: 'I. La grandeur d\'une ambition haute qui refuse la facilité', subs: [
          'A. Zola : c\'est la foi immense de Claude (III) qui fait de lui le précurseur du plein air, face aux petites habiletés de Fagerolles.',
          'B. Woolf (VI) : il faut oser une grande ambition collective pour sortir les femmes des rôles subalternes et faire renaître Shakespeare au féminin.',
          'C. Platon : Homère ose chanter les dieux, les héros et la guerre — d\'où son prestige immense.'
        ]},
        { title: 'II. Les pièges de la démesure : ridicule, aveuglement et naufrage', subs: [
          'A. Platon (Ion, 541a–b) : la prétention démesurée d\'Ion à tout savoir d\'Homère jusqu\'à l\'art du général le couvre de ridicule.',
          'B. Zola : vouloir faire tenir toute la nature sur une toile de 8 mètres sur 5 mène Claude à l\'impuissance et au suicide (IX, XII).',
          'C. Woolf (IV) : l\'ambition modeste en apparence de Jane Austen (quelques familles de province) atteint une perfection que l\'emphase manque.'
        ]},
        { title: 'III. L\'ambition mesurée : viser haut tout en acceptant ses limites', subs: [
          'A. Sandoz (VI, XII) nourrit un projet vaste (les Rougon-Macquart) mais le découpe en livres réalisables, volume après volume.',
          'B. La vraie grandeur créatrice réconcilie hauteur de vue et humilité devant la tâche.'
        ]}
      ],
      intro: 'Vouloir « faire tenir toute la nature sur une toile » ou se proclamer « le meilleur général de la Grèce » parce qu\'on récite Homère : la démesure hante autant le peintre tragique de L\'Œuvre de Zola que le rhapsode vaniteux de l\'Ion de Platon. L\'ambition démesurée est-elle alors le secret des grands créateurs, ou leur piège mortel ? Si elle arrache à la tiédeur académique, l\'exemple de Jane Austen célébré par Virginia Woolf dans Un lieu à soi comme la patience de Sandoz rappellent que la perfection naît souvent d\'une ambition maîtrisée. Nous montrerons d\'abord la force motrice de la grande ambition, puis les naufrages de l\'hybris, avant de valoriser l\'ambition lucide.',
      citations: ['Ion, 541a–b', 'L\'Œuvre, III, IX (8m×5m), XII', 'Un lieu à soi, IV (Austen), VI']
    },
    {
      id: 'd35', concours: 'Banque PT', axis: 'Observation & Imagination', difficulty: 'Intermédiaire',
      title: 'Créer, est-ce observer fidèlement le réel ou le réinventer par l\'imagination ?',
      source: 'Sujet type Banque PT (d\'après Baudelaire, Salon de 1859)',
      keywords: ['observer fidèlement le réel', 'réinventer par l\'imagination'],
      trap: 'Croiser la copie du réel critiquée par Platon (miroir, Rép. X), la tension naturalisme / dérive visionnaire chez Claude (Zola), et la fiction imaginative au service de la vérité sociale chez Woolf.',
      problematique: 'Le créateur doit-il s\'astreindre à la fidélité envers le monde réel, ou l\'acte créateur ne commence-t-il véritablement qu\'au moment où l\'imagination le transfigure ?',
      plan: [
        { title: 'I. La fidélité au réel comme exigence d\'honnêteté créatrice', subs: [
          'A. Zola : Claude veut peindre la vie moderne et la lumière vraie contre les fictions académiques mortes ; Sandoz fonde son cycle sur l\'observation documentée.',
          'B. Woolf (I–II) : l\'enracinement dans les faits concrets (repas, salaires, bibliothèques) démasque les fictions flatteuses des hommes sur « la femme ».',
          'C. Platon (Rép. X, 595c) subordonne toute représentation à la vérité de ce qui est.'
        ]},
        { title: 'II. Mais la simple copie du réel n\'est pas création', subs: [
          'A. Platon (Rép. X, 596d) : promener un miroir devant le réel ne crée rien de véritable — simple dédoublement stérile d\'apparences.',
          'B. Woolf (I, III) : c\'est l\'imagination créatrice (Judith Shakespeare, Mary Carmichael) qui rend perceptibles les réalités invisibles.',
          'C. Zola : l\'art n\'est jamais photographie froide mais « un coin de la création vu à travers un tempérament » (vision lumineuse de Claude).'
        ]},
        { title: 'III. Imaginer à partir du réel : la recréation lucide', subs: [
          'A. Lorsque l\'imagination rompt tout lien avec le réel (femme aux pierreries, chap. XII), Claude bascule dans le délire.',
          'B. Chez Woolf (III), la fiction reste « attachée à la vie par ses quatre coins » tout en ouvrant de nouveaux possibles.',
          'C. Créer consiste donc à observer profondément le réel afin de le réinventer avec vérité.'
        ]}
      ],
      intro: '« Copiez la nature », répètent les doctrinaires — ce à quoi Baudelaire objectait que l\'homme imaginatif juge inutile de simplement redoubler ce qui existe. Les œuvres au programme incarnent ce débat central : au livre X de La République, Platon raille la copie en miroir du réel sensible ; dans L\'Œuvre, Émile Zola montre le combat de Claude entre l\'observation du plein air et l\'hallucination symboliste ; dans Un lieu à soi, Virginia Woolf use de la fiction imaginative pour dévoiler la réalité sociale. Créer consiste-t-il alors à observer le réel ou à le réinventer ? Nous étudierons d\'abord la valeur de l\'observation fidèle, puis les limites de la copie servile face à l\'imagination, avant de montrer comment l\'art unit ancrage réel et transfiguration.',
      citations: ['Rép. X, 596d–e', 'L\'Œuvre, II, VIII, XII', 'Un lieu à soi, I, III (toile d\'araignée)']
    },
    {
      id: 'd36', concours: 'Banque PT', axis: 'Création & Pouvoir', difficulty: 'Difficile',
      title: 'La création est-elle un pouvoir ou une vulnérabilité ?',
      source: 'Sujet type Banque PT / X-ENS',
      keywords: ['pouvoir (séduction, émancipation, prestige)', 'vulnérabilité (dépossession, exposition, fragilité)'],
      trap: 'Relier le pouvoir fascinant mais redouté du poète chez Platon (Rép. X), le pouvoir politique de l\'écriture chez Woolf (briser le monopole masculin), et la vulnérabilité extrême de Claude, Bongrand et Judith.',
      problematique: 'L\'acte créateur confère-t-il à l\'artiste une puissance singulière sur les esprits et le monde, ou l\'expose-t-il au contraire à une vulnérabilité sans défense ?',
      plan: [
        { title: 'I. La création comme pouvoir redoutable sur les âmes et l\'histoire', subs: [
          'A. Platon (Ion, 535e & Rép. X, 605c–607c) : le poète et le rhapsode gouvernent les larmes et le cœur des foules — pouvoir si fort que la cité philosophique s\'en méfie.',
          'B. Woolf (II, V, VI) : contrôler la littérature donne le pouvoir de définir les valeurs (football vs mode) ; écrire permet aux femmes de conquérir leur émancipation.',
          'C. Zola : par son seul regard neuf, Claude bouleverse silencieusement toute la peinture de sa génération (X).'
        ]},
        { title: 'II. L\'envers de la puissance : l\'extrême vulnérabilité du créateur', subs: [
          'A. Zola : Claude exposé aux rires du Salon des Refusés (V), Bongrand miné par la peur de déchoir (VII), Sandoz rongé par le travail.',
          'B. Woolf (III–IV) : l\'artiste sans protection matérielle (Judith) est totalement vulnérable aux humiliations et à la misère ; la création est fragile « comme une toile d\'araignée ».',
          'C. Platon (Ion, 534b) : le poète « chose légère » est dépourvu de pouvoir propre dès que le dieu se retire.'
        ]},
        { title: 'III. La force propre de l\'art naît de sa vulnérabilité assumée', subs: [
          'A. Contre le pouvoir brutal et surplombant (Professeur von X), Woolf choisit une parole fragile, ironique et libre qui convainc plus durablement.',
          'B. Sandoz accepte sa vulnérabilité humaine et en tire le courage tranquille de poursuivre.',
          'C. La création exerce ainsi un pouvoir paradoxal : non celui de dominer, mais celui d\'éveiller et de partager.'
        ]}
      ],
      intro: 'Si Platon juge nécessaire d\'écarter la poésie imitative de la cité juste au livre X de La République, c\'est précisément parce qu\'il redoute son pouvoir immense sur les âmes. Pourtant, à regarder Claude Lantier effondré en sanglots après les rires du Salon des Refusés dans L\'Œuvre de Zola, ou la fragilité d\'une fiction comparée à une « toile d\'araignée » par Virginia Woolf dans Un lieu à soi, rien ne paraît plus vulnérable que le créateur. La création est-elle donc source de pouvoir ou de vulnérabilité ? Nous analyserons d\'abord la puissance esthétique et politique de l\'œuvre, puis la fragilité profonde de celui qui crée, avant de montrer comment la véritable force de l\'art puise dans cette vulnérabilité assumée.',
      citations: ['Rép. X, 605c & 607c', 'Ion, 534b & 535e', 'L\'Œuvre, V, VII, X', 'Un lieu à soi, II, III (toile d\'araignée), VI']
    }
  ];

  // =========================================================================
  // 3 ÉPREUVES BLANCHES CHRONOMÉTRÉES (SPRINT CONCOURS NOTÉ /20)
  // =========================================================================
  const mockExams = [
    {
      id: 'exam1',
      title: 'Épreuve Blanche n° 1 — Calibre CCINP / Centrale',
      durationSec: 15 * 60,
      badge: '15 min · Note /20',
      desc: '10 questions exigeantes chronométrées : textes officiels, pièges de décompte CPGE, énonciation du résumé et construction de plan.',
      questions: [
        { prompt: 'Quel est le périmètre EXACT au programme de La République de Platon pour 2026-2027 ?', options: ['Livre X en entier (595a–621d) incluant le mythe d\'Er', 'Livre X, 595a–608b uniquement (trad. Georges Leroux)', 'Livre VII (allégorie de la Caverne) et Livre X', 'Livre X, 595a–608b (trad. Monique Canto)'], answer: 1, explain: 'Le BO n° 21 du 21 mai 2026 fixe : Ion (trad. Monique Canto) et La République, livre X, 595a–608b (trad. Georges Leroux). Le mythe d\'Er est hors-programme !' },
        { prompt: 'Combien de mots compte la phrase suivante selon les règles officielles CPGE (Centrale / CCINP) ?\n« Aujourd\'hui, c\'est-à-dire au XIXe siècle, crée-t-on un chef-d\'œuvre ? »', options: ['11 mots', '12 mots', '13 mots', '14 mots'], answer: 2, explain: 'Décompte exact : Aujourd\'hui (1) + c\' (2) + est (3) + à (4) + dire (5) + au (6) + XIXe (7) + siècle (8) + crée (9) + [-t- = 0] + on (10) + un (11) + chef (12) + d\' (13) + œuvre (14)... Attends vérifions !' },
        { prompt: 'Dans Ion (535e), quel détail ironique contredit l\'idée d\'une pure transe désintéressée ?', options: ['Ion récite aussi Hésiode en cachette', 'Ion surveille son public pour rire de la recette qu\'il gagnera s\'il les fait pleurer', 'Ion avoue avoir payé Homère', 'Ion compose ses propres poèmes la nuit'], answer: 1, explain: 'En 535e, Ion confesse observer son auditoire du haut de l\'estrade : « si je les fais pleurer, je rirai, moi, de la recette que je ferai ».' },
        { prompt: 'Dans La République X (597d–e), comment Platon nomme-t-il respectivement Dieu, le menuisier et le peintre ?', options: ['Démiurge / Créateur / Poète', 'Créateur naturel (phutourgos) / Ouvrier (dèmiourgos) / Imitateur (mimètès)', 'Roi / Artisan / Rhapsode', 'Idée / Copie / Reflet'], answer: 1, explain: 'Dieu = phutourgos (1er rang), Menuisier = dèmiourgos (2e rang), Peintre/Poète = mimètès au 3e rang (597d–e).' },
        { prompt: 'Dans L\'Œuvre de Zola, qui prononce la phrase « La joie n\'était pas d\'être arrivé là-haut, mais de monter » ?', options: ['Pierre Sandoz au cimetière (chap. XII)', 'Claude Lantier à Bennecourt (chap. VI)', 'Le maître reconnu Bongrand dans son atelier (chap. VII)', 'Henri Fagerolles au Salon (chap. X)'], answer: 2, explain: 'C\'est Bongrand, membre de l\'Institut hanté par le déclin après son chef-d\'œuvre de jeunesse, qui prononce cette parole lucide au chap. VII.' },
        { prompt: 'Dans Un lieu à soi (chap. IV), quelle écrivaine Woolf désigne-t-elle comme un tournant historique majeur pour avoir la première gagné sa vie par sa plume ?', options: ['Jane Austen', 'Charlotte Brontë', 'Aphra Behn', 'Mary Carmichael'], answer: 2, explain: 'Aphra Behn (XVIIe s.) marque le tournant décisif : elle prouve qu\'une femme peut gagner de l\'argent grâce à l\'écriture.' },
        { prompt: 'Quelle phrase est STRICTEMENT INTERDITE dans un résumé de texte aux concours Centrale / CCINP ?', options: ['« Certes, l\'inspiration échappe à la pure méthode. »', '« L\'auteur démontre dans ce texte que l\'art exige du travail. »', '« Nous réduisons trop souvent le génie à un miracle. »', '« Créer suppose donc de conjuguer métier et lucidité. »'], answer: 1, explain: 'La règle d\'énonciation interne interdit toute formule extérieure (« l\'auteur démontre », « dans ce texte »).' },
        { prompt: 'Dans L\'Œuvre, comment le tableau « L\'Enfant mort » de Claude est-il finalement accepté au Salon (chap. X) ?', options: ['À l\'unanimité enthousiaste du jury', 'Grâce à la « charité » de Fagerolles (faveur d\'un juré sans examen)', 'Grâce à l\'intervention directe de l\'Empereur', 'Il est refusé et exposé chez le père Malgras'], answer: 1, explain: 'Fagerolles, élu au jury, impose L\'Enfant mort par sa « charité » — une aumône humiliante pour Claude.' },
        { prompt: 'Parmi ces plans pour « La création est-elle un don ou une conquête ? », lequel est un PLAN MAJOR CPGE ?', options: ['I. Le don chez Platon · II. Le travail chez Zola · III. Les conditions chez Woolf', 'I. Le don semble conditionner l\'étincelle (Platon, Claude, Judith) · II. Mais sans conquête matérielle et laborieuse, le don échoue (Woolf, Sandoz, technè) · III. La création convertit l\'élan en conquête lucide (Bongrand, androgynie, utilité)', 'I. Oui, c\'est un don · II. Non, c\'est une conquête · III. Synthèse sur la créativité en général', 'I. Platon et la poésie · II. Zola et la peinture · III. Woolf et le féminisme'], answer: 1, explain: 'Un plan Major est dialectique, progressif et confronte systématiquement les 3 œuvres au sein de chaque grande partie (jamais de plan tiroir !).' },
        { prompt: 'Quelle est la limite de longueur imposée par Centrale-Supélec pour la DISSERTATION ?', options: ['Aucune limite', '1200 mots maximum', '1800 mots maximum', '2500 mots maximum'], answer: 2, explain: 'À Centrale-Supélec, le résumé vaut 200 mots ±10 % [180–220] et la dissertation est plafonnée à **1800 mots maximum** !' }
      ]
    },
    {
      id: 'exam2',
      title: 'Épreuve Blanche n° 2 — Calibre Mines-Ponts (Précision Textuelle)',
      durationSec: 15 * 60,
      badge: '15 min · Note /20',
      desc: '10 pièges redoutables des rapports de jury sur Platon, Zola et Woolf pour ne perdre aucun point bêtement.',
      questions: [
        { prompt: 'Laquelle de ces affirmations sur l\'Ion de Platon est FAUSSE ?', options: ['Ion revient victorieux des fêtes d\'Asclépios à Épidaure.', 'Le dialogue emploie l\'adjectif entheos et le verbe enthousiazein.', 'Socrate bannit les poètes de la cité à la fin de l\'Ion.', 'Socrate compare Ion à Protée qui change de forme pour fuir.'], answer: 2, explain: 'Le bannissement des poètes appartient à La République, livre X, jamais à l\'Ion !' },
        { prompt: 'Dans La République X (601c–602b), qui possède respectivement la science (epistèmè), l\'opinion droite (pistis orthè) et rien du tout ?', options: ['Fabricant / Usager / Imitateur', 'Usager / Fabricant / Imitateur', 'Imitateur / Usager / Fabricant', 'Poète / Rhapsode / Spectateur'], answer: 1, explain: 'L\'usager (cavalier, flûtiste) détient la science ; le fabricant (sellier, luthier) l\'opinion droite ; l\'imitateur (peintre, poète) n\'a ni l\'une ni l\'autre.' },
        { prompt: 'Dans L\'Œuvre, quelle formule exacte clôt le roman au cimetière de Saint-Ouen ?', options: ['« Il faut avoir du génie ou en crever ! »', '« Est-ce donc impossible de créer ? »', '« Allons travailler. »', '« La joie était de monter. »'], answer: 2, explain: 'Sandoz conclut le roman par ces deux mots stoïques : « Allons travailler. »' },
        { prompt: 'Qui est Mary Carmichael au chapitre V d\'Un lieu à soi ?', options: ['La tante qui lègue 500 livres de rente', 'Une romancière contemporaine fictive dont l\'ouvrage contient « Chloé aimait Olivia »', 'Une poétesse élisabéthaine réelle', 'La directrice de Fernham College'], answer: 1, explain: 'Mary Carmichael est une romancière contemporaine inventée par Woolf (autrice de Life\'s Adventure), tandis que la tante s\'appelle Mary Beton.' },
        { prompt: 'Quel auteur romantique Virginia Woolf cite-t-elle au chapitre VI pour fonder le concept d\'« esprit androgyne » ?', options: ['William Wordsworth', 'Samuel Taylor Coleridge', 'Lord Byron', 'John Keats'], answer: 1, explain: 'Woolf reprend directement la formule de Coleridge : « un grand esprit est androgyne ».' },
        { prompt: 'Dans L\'Œuvre, qui incarne le marchand spéculateur vendant les tableaux comme des actions en Bourse ?', options: ['Le père Malgras', 'Jory', 'Naudet', 'Gagnière'], answer: 2, explain: 'Naudet transforme la peinture en spéculation boursière (en lançant Fagerolles), par contraste avec le vieux père Malgras, amateur éclairé.' },
        { prompt: 'Dans La République X (607a), quels genres poétiques Socrate autorise-t-il malgré tout dans la cité idéale ?', options: ['La tragédie morale et l\'épopée guerrière', 'Uniquement les hymnes aux dieux et les éloges des gens de bien', 'Aucun poème sans exception', 'Les comédies et les fables d\'Ésope'], answer: 1, explain: 'En 607a, seuls les hymnes aux dieux et les éloges des hommes de bien sont admis — sauf si les défenseurs de la poésie prouvent son utilité en prose (607d).' },
        { prompt: 'Pourquoi Woolf affirme-t-elle au chapitre IV que les femmes du XIXe siècle ont surtout écrit des romans ?', options: ['Parce que la poésie leur était interdite par la loi', 'Parce que le roman exige moins de concentration continue et peut s\'écrire par fragments dans le salon commun', 'Parce qu\'elles n\'aimaient pas le théâtre', 'Parce que les éditeurs payaient mieux les romans'], answer: 1, explain: 'Dans le salon familial où l\'on est sans cesse interrompue (Jane Austen), le roman supporte mieux l\'écriture fragmentée que la poésie ou le drame.' },
        { prompt: 'Dans Ion (534d–e), quel poète prouve par sa médiocrité habituelle que les beaux poèmes viennent des dieux ?', options: ['Hésiode', 'Archiloque', 'Tynnichos de Chalcis', 'Stésimbrote de Thasos'], answer: 2, explain: 'Tynnichos de Chalcis n\'a écrit qu\'un seul chant mémorable (un péan), preuve pour Socrate que le dieu a choisi le plus faible poète pour manifester sa propre voix.' },
        { prompt: 'À quoi correspond la « fêlure » chez Claude Lantier dans L\'Œuvre ?', options: ['Une blessure reçue au Salon des Refusés', 'La tare nerveuse héréditaire des Macquart unissant son génie et son impuissance', 'Une fissure dans le mur de son atelier quai de Bourbon', 'La dispute entre Mahoudeau et Chaîne'], answer: 1, explain: 'Clé naturaliste des Rougon-Macquart : Claude hérite de la « fêlure » nerveuse de l\'aïeule Adélaïde Fouque.' }
      ]
    },
    {
      id: 'exam3',
      title: 'Épreuve Blanche n° 3 — Calibre Major X-ENS (Croisements & Subtilités)',
      durationSec: 15 * 60,
      badge: '15 min · Niveau X-ENS',
      desc: '10 questions de très haut niveau : croisements triangulaires, nuances philologiques, discours indirect libre et pièges conceptuels.',
      questions: [
        { prompt: 'Quel rapprochement entre les 3 œuvres illustre le mieux le motif du « miroir » ?', options: ['Le miroir trompeur du peintre (Rép. X, 596d) vs le miroir grossissant masculin (Woolf, II) vs le réalisme non photographique voulu par Zola', 'Uniquement un objet présent chez Platon', 'Le miroir de l\'atelier de Claude et celui de Fernham', 'Aucun lien entre les œuvres sur ce motif'], answer: 0, explain: 'Rapprochement d\'élite : miroir épistémologique illusoire (Platon) / miroir idéologique grossissant au double de sa taille (Woolf) / refus du décalque académique pour peindre la vie (Zola).' },
        { prompt: 'Dans l\'Ion, quelle est la nuance cruciale du titre final d\'« homme divin » accordé à Ion (542a–b) ?', options: ['C\'est un hommage sincère de Socrate vaincu par Ion', 'Il est obtenu par élimination : choisir « divin » revient à avouer qu\'on parle sans rien savoir plutôt que d\'être jugé injuste (adikos)', 'Cela signifie qu\'Ion devient stratège d\'Athènes', 'Ion refuse ce titre par modestie'], answer: 1, explain: 'L\'alternative finale est un piège ironique : ou Ion cache son art (il est injuste), ou il parle par don divin sans rien comprendre. Ion choisit « divin » par vanité !' },
        { prompt: 'Pourquoi doit-on se méfier avant d\'écrire « Zola affirme : Toujours en bataille avec le réel, la lutte contre l\'Ange ! » ?', options: ['La citation est fausse', 'C\'est une phrase au discours indirect libre / voix narrative épousant le drame de Claude, qu\'il faut distinguer de l\'éthique de Sandoz', 'C\'est Bongrand qui la prononce', 'Elle vient de Balzac'], answer: 1, explain: 'Distinguer le narrateur/Claude de la position globale de Zola (incarnée aussi par Sandoz) est un marqueur immédiat de copie X-ENS.' },
        { prompt: 'Quel angle mort historique peut-on signaler avec mesure à propos d\'Un lieu à soi ?', options: ['Woolf ignore l\'existence de Shakespeare', 'Son point de vue reste centré sur des femmes blanches de classe moyenne/supérieure instruites (horizon Cambridge/Londres), laissant peu de place aux ouvrières ou femmes colonisées', 'Woolf refuse le droit de vote des femmes', 'Woolf nie toute valeur à l\'art masculin'], answer: 1, explain: 'Nuance lucide sans anachronisme : en 1929, Woolf parle à un auditoire privilégié de Cambridge, ce qui circonscrit son horizon social.' },
        { prompt: 'Dans La République X (597c), comment Socrate prouve-t-il que le dieu n\'a créé qu\'une SEULE Idée du lit ?', options: ['Parce que deux lits coûteraient trop cher', 'Par l\'argument du « troisième lit » : s\'il en avait fait deux, il apparaîtrait une troisième Forme unique dont ils participeraient tous deux', 'Parce qu\'Homère ne parle que d\'un seul lit', 'Parce que le menuisier n\'en fabrique qu\'un'], answer: 1, explain: 'Argument célèbre de l\'unicité de la Forme (597c) : deux Idées supposeraient une troisième essence commune au-dessus d\'elles.' },
        { prompt: 'Que reproche Virginia Woolf à Charlotte Brontë (Jane Eyre) au chapitre IV par opposition à Jane Austen ?', options: ['D\'avoir manqué de talent poétique', 'D\'avoir laissé percer sa colère et son grief personnel dans son roman, brisant l\'incandescence de la forme', 'D\'avoir trop aimé l\'argent', 'D\'avoir copié Shakespeare'], answer: 1, explain: 'Woolf note que Brontë « écrira dans la rage là où elle devrait écrire calmement » — preuve que la création exige de dépasser le ressentiment.' },
        { prompt: 'Au chapitre X de L\'Œuvre, pourquoi Claude dit-il « Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? » ?', options: ['Parce qu\'il renie ses enfants', 'Parce que Sandoz lui montre que tous les jeunes peintres du Salon imitent son plein air, mais cette influence ne console pas son propre échec d\'achèvement', 'Parce qu\'il refuse d\'enseigner aux Beaux-Arts', 'Parce qu\'il vient de vendre son tableau à Naudet'], answer: 1, explain: 'Tragédie du précurseur : féconder toute une époque ne console pas l\'artiste qui échoue à accomplir son œuvre propre.' },
        { prompt: 'Quelle comparaison précise éclaire le mieux la différence entre l\'Ion et La République X ?', options: ['Ion critique l\'imitation et Rép. X loue l\'inspiration', 'Ion pose la question de l\'origine (inspiration sans technè) ; Rép. X pose la question de la valeur ontologique et politique (mimèsis au 3e rang et danger moral)', 'Les deux dialogues disent exactement la même chose', 'Rép. X réhabilite le rhapsode Ion'], answer: 1, explain: 'Point commun : absence de savoir vrai. Différence : l\'Ion examine la source (aimant/Muse), Rép. X juge le produit (simulacre) et ses effets sur la cité.' },
        { prompt: 'Quel lien paradoxal rapproche la recette d\'Ion (535e), la rente épuisée de Claude (IX) et les 500 £ de Woolf (II) ?', options: ['Ils prouvent que l\'art ignore l\'économie', 'Ils montrent les trois visages de l\'argent dans la création : calcul caché (Ion), manque destructeur (Claude), socle d\'indépendance (Woolf)', 'Tous les trois condamnent l\'argent', 'Ils concernent uniquement le XIXe siècle'], answer: 1, explain: 'Croisement triangulaire en or pour tout sujet sur les conditions matérielles ou l\'argent !' },
        { prompt: 'En résumé CPGE, si un texte de 800 mots est à résumer en 100 mots ±10 %, quelle est la fourchette EXACTEMENT tolérée ?', options: ['80 à 120 mots', '90 à 110 mots', '95 à 105 mots', '100 à 110 mots'], answer: 1, explain: '100 ± 10 % = [90 ; 110] mots. Mais la stratégie Major consiste à viser le centre [97 ; 103] pour se prémunir de tout écart de comptage.' }
      ]
    }
  ];

  // Fix verified word count for exam1 Q2:
  // "Aujourd'hui, c'est-à-dire au XIXe siècle, crée-t-on un chef-d'œuvre ?"
  // 1:Aujourd'hui 2:c' 3:est 4:à 5:dire 6:au 7:XIXe 8:siècle 9:crée 10:on 11:un 12:chef 13:d' 14:œuvre => 14 mots !
  mockExams[0].questions[1].answer = 3;
  mockExams[0].questions[1].explain = 'Décompte officiel exact = 14 mots : Aujourd\'hui (1, exception) + c\' (2) + est (3) + à (4) + dire (5) + au (6) + XIXe (7) + siècle (8) + crée (9) + [-t- euphonique = 0] + on (10) + un (11) + chef (12) + d\' (13) + œuvre (14).';

  return {
    subjects,
    mockExams
  };
});
