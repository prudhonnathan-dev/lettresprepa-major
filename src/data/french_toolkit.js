// LettresPrépa Major — Boîte à Outils « Réussir Partout en Français »
// 24 Figures de Style + 8 Catégories de Connecteurs + 24 Upgrades de Style Major
// + Top 20 Fautes d'Orthographe & Syntaxe CPGE + Quiz Langue & Style (16 questions)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FRENCH_TOOLKIT = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    // -------------------------------------------------------------------------
    // 1. 24 FIGURES DE STYLE INDISPENSABLES (AVEC EFFET ANALYTIQUE MAJOR)
    // -------------------------------------------------------------------------
    figures: [
      { id: 'fg1', name: 'Métaphore', family: 'Analogie', def: 'Rapprochement direct et sans outil comparatif entre deux réalités partageant un point commun.', example: 'La « chaîne des anneaux aimantés » (Platon, Ion) ; « la lampe dans la colonne vertébrale » (Woolf).', effect: 'En analyse : ne dis pas juste « c\'est une métaphore ». Explique ce qu\'elle matérialise (ici : la passivité conductrice du poète ou l\'ancrage corporel de la pensée).' },
      { id: 'fg2', name: 'Comparaison', family: 'Analogie', def: 'Mise en relation explicite de deux termes grâce à un outil comparatif (comme, tel, semblable à).', example: '« Chaque rire le frappait comme un soufflet en plein visage » (Zola, L\'Œuvre).', effect: 'Rend sensible une abstraction (la violence morale du ridicule public devient choc physique) tout en gardant l\'écart entre comparé et comparant.' },
      { id: 'fg3', name: 'Allégorie', family: 'Analogie', def: 'Représentation concrète et souvent personnifiée d\'une idée abstraite (souvent filée sur tout un passage).', example: 'La « lutte contre l\'Ange » (Zola) ou le mythe de Judith Shakespeare (Woolf).', effect: 'Élève une situation particulière au rang d\'archétype universel et donne une force dramatique à une thèse philosophique.' },
      { id: 'fg4', name: 'Personnification', family: 'Analogie', def: 'Attribution de traits, sentiments ou actions humaines à un objet, un animal ou une abstraction.', example: '« La peinture reprenait son homme, jalouse et impitoyable » (Zola).', effect: 'Transforme l\'art en puissance autonome rivale de la femme réelle (Christine) et accentue l\'impuissance du créateur dominé.' },
      { id: 'fg5', name: 'Prosopopée', family: 'Analogie', def: 'Faire parler un être absent, un mort, un animal ou une entité abstraite.', example: 'Les lois parlant dans le Criton de Platon, ou Socrate prêtant voix à la poésie bannie si elle se défend en prose.', effect: 'Théâtralise le débat d\'idées et confère une solennité dramatique à l\'argumentation.' },
      { id: 'fg6', name: 'Antithèse', family: 'Opposition', def: 'Rapprochement de deux termes ou idées de sens opposé dans une même phrase ou un même paragraphe.', example: '« La joie n\'était pas d\'être arrivé là-haut, mais de monter » (Bongrand, Zola).', effect: 'Cristallise une tension dialectique (ici : le mouvement créateur vivant opposé à la gloire figée).' },
      { id: 'fg7', name: 'Oxymore', family: 'Opposition', def: 'Alliance immédiate, dans un même groupe syntaxique, de deux mots radicalement contradictoires.', example: '« Une obscure clarté » (Corneille) ; « génie incomplet » (Zola sur Claude) ; « muraille de peinture » (Balzac).', effect: 'Traduit un paradoxe irréductible au cœur même de l\'objet (grandeur et faille indissociables).' },
      { id: 'fg8', name: 'Chiasme', family: 'Opposition', def: 'Disposition croisée en miroir de quatre éléments selon le schéma A-B / B-A.', example: '« Si je les fais pleurer, je rirai de l\'argent ; si je les fais rire, je pleurerai l\'argent perdu » (Ion, 535e).', effect: 'Souligne un renversement symétrique ou une ironie mordante : ici, le cynisme vénal inverse exactement l\'émotion du public.' },
      { id: 'fg9', name: 'Antiphrase (Ironie)', family: 'Opposition', def: 'Dire exactement le contraire de ce que l\'on pense tout en laissant entendre sa véritable intention par le contexte.', example: 'Socrate feignant d\'envier le « merveilleux savoir » d\'Ion, ou le narrateur de Woolf louant la « sagesse » du Pr Von X.', effect: 'Disqualifie l\'adversaire sans violence frontale en créant une connivence critique avec le lecteur.' },
      { id: 'fg10', name: 'Paradoxe', family: 'Opposition', def: 'Énoncé qui heurte l\'opinion commune (doxa) tout en révélant une vérité plus profonde.', example: '« La vie imite l\'art bien plus que l\'art n\'imite la vie » (Wilde) ; « Il est fatal de penser à son sexe » (Woolf).', effect: 'Secoue les certitudes naïves du lecteur et relance immédiatement la problématisation.' },
      { id: 'fg11', name: 'Anaphore', family: 'Insistance', def: 'Répétition d\'un même mot ou groupe de mots en début de phrases, de vers ou de propositions successives.', example: '« Il est fatal pour quiconque écrit… Il est fatal d\'être un homme ou une femme tout court… » (Woolf, Ch. VI).', effect: 'Crée un effet de martèlement solennel, d\'urgence oratoire ou d\'obsession intérieure.' },
      { id: 'fg12', name: 'Gradation', family: 'Insistance', def: 'Succession de termes ordonnés par intensité croissante (crescendo) ou décroissante.', example: '« Chose légère, ailée et sacrée » (Platon, Ion) ; « clameur, gaieté montante, emplir la salle entière » (Zola).', effect: 'Amplifie progressivement l\'émotion ou l\'enjeu jusqu\'à un sommet (climax) avant un éventuel renversement.' },
      { id: 'fg13', name: 'Parallélisme', family: 'Insistance', def: 'Reprise d\'une même structure syntaxique dans deux propositions qui se répondent.', example: '« On ne peut bien penser, bien aimer, bien dormir si l\'on n\'a pas bien dîné » (Woolf, Ch. I).', effect: 'Donne à la phrase une force d\'évidence aphoristique et mémorable (allure de vérité générale).' },
      { id: 'fg14', name: 'Énumération / Accumulation', family: 'Insistance', def: 'Juxtaposition rapide d\'éléments appartenant au même champ lexical ou au même registre.', example: '« Les gares, les halles, les mairies, les marchés, les boulevards… » (Claude, Zola).', effect: 'Traduit l\'ivresse totalisante, le trop-plein ou la saturation (ici, le désir démesuré d\'étreindre tout Paris).' },
      { id: 'fg15', name: 'Hyperbole', family: 'Amplification', def: 'Exagération volontaire destinée à frapper l\'imagination.', example: '« J\'égorgerais père et mère » (Claude, Ch. I) ; « des lieues de murailles » (Ch. III).', effect: 'Révèle la démesure passionnelle (hybris) ou l\'absurdité comique d\'une situation.' },
      { id: 'fg16', name: 'Litote', family: 'Atténuation', def: 'Dire moins pour suggérer beaucoup plus (souvent via une tournure négative).', example: '« Ce n\'est pas un mince grief » ; « Il n\'est pas facile de contenir la partie plaintive » (Platon, Rép. X).', effect: 'Marque la retenue élégante, l\'ironie feutrée ou la gravité d\'un constat d\'autant plus fort qu\'il reste sobre.' },
      { id: 'fg17', name: 'Euphémisme', family: 'Atténuation', def: 'Adoucissement d\'une réalité brutale, choquante ou taboue.', example: 'Parler de « congédier couronné de bandelettes » le poète (Rép. III/X) pour désigner son exil civique.', effect: 'Voile la dureté d\'une décision par politesse respectueuse ou ironie cruelle.' },
      { id: 'fg18', name: 'Prétérition', family: 'Atténuation', def: 'Annoncer que l\'on ne parlera pas d\'un sujet tout en l\'évoquant aussitôt.', example: '« Je ne rappellerai même pas l\'arrogance des professeurs du British Museum… » (ton typique de Woolf).', effect: 'Permet de glisser un argument incisif tout en feignant la modération ou l\'élégance.' },
      { id: 'fg19', name: 'Métonymie', family: 'Substitution', def: 'Remplacer un terme par un autre lié par un rapport logique (contenant/contenu, cause/effet, instrument/activité).', example: '« Vivre de sa plume » (l\'écriture) ; « l\'École » (l\'institution académique des Beaux-Arts chez Zola).', effect: 'Condense le sens avec vivacité et ancre une abstraction dans son instrument matériel.' },
      { id: 'fg20', name: 'Synecdoque', family: 'Substitution', def: 'Cas particulier de métonymie : désigner le tout par la partie (ou inversement).', example: '« Un toit », « une toile », ou « un pied vivant » (Balzac) résumant toute la perfection d\'un corps absent.', effect: 'Focalise le regard du lecteur sur le détail décisif porteur de tout le drame.' },
      { id: 'fg21', name: 'Périphrase', family: 'Substitution', def: 'Remplacer un mot simple par une expression descriptive plus développée qui le caractérise.', example: '« Le premier maître et guide de tous ces beaux poètes tragiques » (Platon désignant Homère).', effect: 'Met en lumière une qualité précise de l\'objet (ici, l\'autorité culturelle d\'Homère que Socrate va pourtant contester).' },
      { id: 'fg22', name: 'Hypallage', family: 'Construction', def: 'Attribuer à un mot de la phrase un qualificatif qui convient logiquement à un autre mot voisin.', example: '« Des poses glacées », « une salle hilare », « un atelier désespéré ».', effect: 'Projette l\'état d\'âme du personnage sur le décor matériel, fusionnant intériorité et espace.' },
      { id: 'fg23', name: 'Zeugme', family: 'Construction', def: 'Rattacher grammaticalement deux compléments de nature hétérogène (concret + abstrait) à un même verbe.', example: '« Il posa son pinceau et ses illusions » ; « Vêtu de probité candide et de lin blanc » (Hugo).', effect: 'Crée un raccourci frappant, souvent ironique ou poétique, qui met sur le même plan matériel et spirituel.' },
      { id: 'fg24', name: 'Hypotypose', family: 'Construction', def: 'Description si vive, animée et sensorielle que le lecteur croit voir la scène sous ses yeux.', example: 'La description de l\'atelier de Claude ou du festin d\'Oxbridge (soles à la crème, perdreaux, vins) chez Woolf.', effect: 'Immerge sensoriellement le lecteur pour rendre une idée philosophique immédiatement palpable.' }
    ],

    // -------------------------------------------------------------------------
    // 2. CONNECTEURS LOGIQUES & FORMULES ACADÉMIQUES + 24 UPGRADES DE STYLE
    // -------------------------------------------------------------------------
    connectors: [
      { role: 'Amorcer & Poser un paradoxe', items: ['À première vue… pourtant…', 'Tout porte à croire que… Or…', 'S\'il est vrai que…, il n\'en demeure pas moins que…', 'Loin d\'aller de soi, la notion de… recèle une tension féconde :'] },
      { role: 'Problématiser', items: ['Dès lors, une question centrale s\'impose :', 'Comment dès lors concilier… et… ?', 'Faut-il en conclure que…, ou ne convient-il pas plutôt de… ?', 'Dans quelle mesure… sans pour autant… ?'] },
      { role: 'Introduire un argument', items: ['En premier lieu / Tout d\'abord', 'Force est de constater que…', 'Plus profondément encore…', 'À cet égard, l\'analyse de… est éclairante :'] },
      { role: 'Confronter les 3 œuvres', items: ['À l\'inverse de Platon qui…, Zola montre que…', 'Un même constat traverse… et…, quoique déplacé sur un autre terrain :', 'Là où… privilégie…, … fait surgir…', 'Ce dialogue souterrain trouve son prolongement chez Woolf lorsque…'] },
      { role: 'Concéder & Nuancer (indispensable !)', items: ['Certes…, mais…', 'S\'il est indéniable que…, encore faut-il préciser que…', 'Sans doute… ; toutefois…', 'Pour autant, il serait réducteur d\'en déduire que…'] },
      { role: 'Opposer & Retourner (Transition II / III)', items: ['Cependant / Néanmoins / En revanche', 'Pourtant, une telle conception se heurte à une limite décisive :', 'Bien plus, on peut retourner l\'argument :', 'Dès lors, l\'apparente opposition entre… et… demande à être dépassée :'] },
      { role: 'Introduire & Commenter une citation', items: ['Comme l\'affirme Socrate dans l\'Ion (534b) : « … »', 'L\'expression « … » révèle toute l\'ambiguïté de…', 'Le choix du terme « … » n\'est pas anodin : il signale que…', 'Par cette formule frappante, l\'auteur déplace l\'enjeu vers…'] },
      { role: 'Conclure & Ouvrir', items: ['Au terme de cette réflexion, il apparaît que…', 'Ainsi, loin de se réduire à…, la création…', 'En définitive / En dernière analyse…', 'Cette exigence résonne singulièrement à l\'heure où…'] }
    ],

    styleUpgrades: [
      { weak: 'L\'auteur dit que / parle de…', strong: 'Platon récuse / problématise / met en lumière / soutient que…', why: '« Dire » et « parler de » sont vides : utilise un verbe d\'action intellectuelle précis.' },
      { weak: 'Ça montre que…', strong: 'Cet épisode révèle / atteste / manifeste / corrobore l\'idée que…', why: 'Bannis absolument « ça » (registre oral) en copie de concours !' },
      { weak: 'Faire un tableau / faire une œuvre', strong: 'Exécuter / façonner / enfanter / composer une œuvre', why: '« Faire » est le verbe passe-partout qui appauvrit une copie scientifique.' },
      { weak: 'Il y a beaucoup de…', strong: 'On observe une profusion de… / Ce passage recèle…', why: 'Évite les présentatifs mous (« il y a », « c\'est… qui »).' },
      { weak: 'Claude a des problèmes avec son art', strong: 'Claude se heurte à l\'impuissance créatrice / à une fêlure irréductible', why: 'Remplace le mot vague « problème » par le concept exact du texte.' },
      { weak: 'Platon est contre la poésie', strong: 'Platon instruit le procès ontologique et civique de la mimèsis poétique', why: 'Précision doctrinale immédiate (+2 points d\'impression jury).' },
      { weak: 'Woolf dit que les femmes n\'ont pas d\'argent', strong: 'Woolf met au jour l\'exclusion économique qui entrave l\'émancipation créatrice des femmes', why: 'Élève la phrase du fait divers au niveau conceptuel.' },
      { weak: 'C\'est très important pour le sujet', strong: 'Cet enjeu constitue le pivot dialectique de notre interrogation', why: 'Bannis « très important », « très intéressant », « super ».' },
      { weak: 'En effet… (employé à tort pour ajouter une idée)', strong: 'De surcroît / En outre / Plus encore (réserve « en effet » à la justification !)', why: 'Les jurys sanctionnent l\'emploi abusif de « en effet » comme simple cheville.' },
      { weak: 'Au final…', strong: 'En définitive / Finalement / Au terme de l\'analyse', why: '« Au final » est familier et rejeté par l\'Académie française.' },
      { weak: 'Malgré que Claude travaille…', strong: 'Bien que Claude travaille… / Malgré l\'acharnement de Claude…', why: '« Malgré que » + subjonctif est une faute de syntaxe grave (sauf « malgré qu\'il en ait »).' },
      { weak: 'Suite à cet échec…', strong: 'À la suite de cet échec… / Consécutivement à ce revers…', why: '« Suite à » appartient au style administratif télégraphique, pas à la prose littéraire.' }
    ],

    // -------------------------------------------------------------------------
    // 3. TOP 20 FAUTES D'ORTHOGRAPHE & SYNTAXE QUI COÛTENT -2 PTS EN CPGE
    // -------------------------------------------------------------------------
    grammarTraps: [
      { id: 'gr1', rule: 'Pallier quelque chose (jamais « pallier à »)', wrong: 'Le travail permet de pallier à l\'absence d\'inspiration.', right: 'Le travail permet de pallier l\'absence d\'inspiration.', tip: 'Pallier est transitif DIRECT (= compenser, atténuer). Même règle pour « se rappeler quelque chose » (et non « se rappeler de »).' },
      { id: 'gr2', rule: 'Après que + INDICATIF (jamais subjonctif !)', wrong: 'Après que Claude ait exposé Plein air, la foule rit.', right: 'Après que Claude a exposé Plein air, la foule rit.', tip: 'Avant que = fait incertain → subjonctif. Après que = fait accompli et réel → INDICATIF ! Les jurys adorent repérer cette maîtrise.' },
      { id: 'gr3', rule: 'Malgré que (à bannir !)', wrong: 'Malgré qu\'Ion soit couronné, Socrate le réfute.', right: 'Bien qu\'Ion soit couronné, Socrate le réfute.', tip: 'Remplace toujours « malgré que » par « bien que » ou « quoique » (+ subjonctif), ou « malgré » + nom.' },
      { id: 'gr4', rule: 'Quoique vs Quoi que', wrong: 'Quoiqu\'en dise Ion, il ignore la technè.', right: 'Quoi qu\'en dise Ion, il ignore la technè.', tip: 'Quoique (en 1 mot) = « bien que ». Quoi que (en 2 mots) = « quelle que soit la chose que ».' },
      { id: 'gr5', rule: 'Quelque / Quel que', wrong: 'Quelque soient les obstacles matériels…', right: 'Quels que soient les obstacles matériels…', tip: 'Devant « être » (soit/soient), écris toujours « quel(s)/quelle(s) que » en 2 mots accordé avec le sujet !' },
      { id: 'gr6', rule: 'Censé vs Sensé', wrong: 'Le poète est sensé posséder un savoir divin.', right: 'Le poète est censé posséder un savoir divin.', tip: 'Censé (avec C) = supposé devoir faire. Sensé (avec S) = qui a du bon sens.' },
      { id: 'gr7', rule: 'Davantage vs D\'avantage', wrong: 'Woolf réclame d\'avantage de liberté matérielle.', right: 'Woolf réclame davantage de liberté matérielle.', tip: 'Davantage (en 1 mot) = « plus ». « D\'avantage » ne s\'écrit qu\'avec le nom « avantage » (« je n\'y vois pas d\'avantage »).' },
      { id: 'gr8', rule: 'Voire vs Voir', wrong: 'La création est difficile, voir impossible pour Claude.', right: 'La création est difficile, voire impossible pour Claude.', tip: 'Voire (avec un E) = « et même » (sans jamais écrire « voire même », qui est un pléonasme !).' },
      { id: 'gr9', rule: 'Plutôt vs Plus tôt', wrong: 'Platon préfère la vérité plus tôt que le plaisir.', right: 'Platon préfère la vérité plutôt que le plaisir.', tip: 'Plutôt (1 mot) = préférence. Plus tôt (2 mots) = antériorité temporelle (contraire de plus tard).' },
      { id: 'gr10', rule: 'Se succéder / Se plaire / Se nuire (Participe INVARIABLE)', wrong: 'Les générations d\'écrivaines se sont succédées.', right: 'Les générations d\'écrivaines se sont succédé.', tip: 'On succède À quelqu\'un (COI, pas de COD) → participe passé INVARIABLE ! (Idem : elles se sont plu, parlé, nui, souri).' },
      { id: 'gr11', rule: 'Fait + infinitif (Participe INVARIABLE)', wrong: 'La toile qu\'il s\'est faite refuser au Salon…', right: 'La toile qu\'il s\'est fait refuser au Salon…', tip: '« Fait » suivi d\'un infinitif est TOUJOURS invariable !' },
      { id: 'gr12', rule: 'Leur (pronom) vs Leur(s) (déterminant)', wrong: 'Socrate leurs démontre leur ignorance.', right: 'Socrate leur démontre leur ignorance.', tip: 'Devant un VERBE, « leur » est un pronom personnel invariable — JAMAIS de S !' },
      { id: 'gr13', rule: 'Second vs Deuxième', wrong: 'Le second lit (alors qu\'il y en a trois !).', right: 'Le deuxième lit (parmi les trois lits de Platon).', tip: 'Second s\'emploie quand il n\'y a que 2 éléments ; deuxième quand il y en a au moins 3 (comme les 3 lits ou la 2e guerre mondiale).' },
      { id: 'gr14', rule: 'Alternative (1 choix entre 2 options)', wrong: 'Sandoz propose une autre alternative à Claude.', right: 'Sandoz incarne l\'autre branche de l\'alternative (ou : une autre voie).', tip: 'En français académique strict, une alternative désigne le choix global entre deux possibilités (non une seule option).' },
      { id: 'gr15', rule: 'Avatar (métamorphose, pas simple mésaventure)', wrong: 'Malgré cet avatar au Salon des Refusés…', right: 'Cet avatar moderne du mythe de Pygmalion…', tip: 'Sens exact : incarnation ou métamorphose successive d\'une même figure (et non « problème/accident »).' },
      { id: 'gr16', rule: 'Tout + adjectif féminin commençant par consonne/h aspiré', wrong: 'La toile est tout entière détruite / tout honteuse.', right: 'La toile est tout entière détruite, mais toute honteuse / toute brûlante.', tip: 'Adverbe « tout » (= tout à fait) reste invariable devant voyelle (tout entière), mais s\'accorde par euphonie devant consonne ou h aspiré féminin (toute brûlante) !' },
      { id: 'gr17', rule: 'Différend vs Différent', wrong: 'L\'antique différent entre philosophie et poésie.', right: 'L\'antique différend entre philosophie et poésie.', tip: 'Un différend (avec D) = un conflit, une querelle (Rép. X, 607b). Différent (avec T) = l\'adjectif.' },
      { id: 'gr18', rule: 'Tâche vs Tache', wrong: 'La tache quotidienne de Sandoz.', right: 'La tâche quotidienne de Sandoz (accent circonflexe !).', tip: 'Tâche (avec ^) = travail, mission. Tache (sans ^) = salissure, marque de couleur sur une toile.' },
      { id: 'gr19', rule: 'En terme de → En termes de (toujours pluriel)', wrong: 'Penser la création en terme d\'inspiration.', right: 'Penser la création en termes d\'inspiration.', tip: 'Dans cette locution, « termes » prend toujours un S (encore mieux : remplace par « sous l\'angle de »).' },
      { id: 'gr20', rule: 'Accentuation des majuscules & noms propres du programme', wrong: 'L\'oeuvre, Emile Zola, la Republique, la techne, Ion d\'Ephese.', right: 'L\'Œuvre, Émile Zola, La République, la technè, Ion d\'Éphèse, Un lieu à soi.', tip: 'En français, les majuscules s\'accentuent (É, À, Œ) et les titres d\'œuvres se soulignent à la main (italique imprimé) !' }
    ],

    // -------------------------------------------------------------------------
    // 4. QUIZ LANGUE, FIGURES DE STYLE & SYNTAXE (16 QUESTIONS DUOLINGO)
    // -------------------------------------------------------------------------
    toolkitQuiz: [
      {
        type: 'mcq',
        prompt: 'Quelle figure de style structure la célèbre phrase d\'Ion (535e) : « si je les fais pleurer, je rirai de l\'argent ; si je les fais rire, je pleurerai l\'argent perdu » ?',
        options: ['Une périphrase', 'Un chiasme (A-B / B-A)', 'Une synecdoque', 'Une litote'],
        answer: 1,
        explain: 'Disposition croisée en miroir (pleurer / rire — rire / pleurer) : le chiasme souligne le cynisme vénal d\'Ion.'
      },
      {
        type: 'mcq',
        prompt: 'Laquelle de ces phrases est grammaticalement IRREPROCHABLE en copie CPGE ?',
        options: [
          'Malgré qu\'il travaille, Claude échoue à pallier à sa fêlure.',
          'Bien qu\'il travaille avec acharnement, Claude ne parvient pas à pallier sa fêlure.',
          'Après que Claude ait peint sa toile, il s\'est rappelé de son rêve.',
          'Les artistes se sont succédés et leurs œuvres se sont faites admirer.'
        ],
        answer: 1,
        explain: '« Bien que » + subjonctif (jamais « malgré que ») et « pallier » transitif direct (jamais « pallier à ») !'
      },
      {
        type: 'mcq',
        prompt: 'Complète correctement : « Après que le jury _____ refusé Plein air, Claude l\'expose au Salon des Refusés. »',
        options: ['ait (subjonctif)', 'a (indicatif)', 'eût', 'soit'],
        answer: 1,
        explain: '« Après que » introduit un fait accompli et exige l\'INDICATIF (« après que le jury a refusé »).'
      },
      {
        type: 'mcq',
        prompt: 'Quelle orthographe est exacte pour la querelle évoquée par Platon en République X (607b) ?',
        options: ['L\'antique différent entre philosophie et poésie', 'L\'antique différend entre philosophie et poésie', 'L\'antique différen entre philosophie et poésie', 'L\'antique différends'],
        answer: 1,
        explain: 'Un « différend » (avec un D) désigne un conflit ou un litige.'
      },
      {
        type: 'mcq',
        prompt: 'Quelle figure de style consiste à unir deux termes contradictoires dans un même syntagme (ex. : « une obscure clarté », « une muraille de peinture ») ?',
        options: ['Une anaphore', 'Un oxymore', 'Une hypotypose', 'Un euphémisme'],
        answer: 1,
        explain: 'L\'oxymore accole immédiatement deux termes antinomiques pour exprimer un paradoxe condensé.'
      },
      {
        type: 'mcq',
        prompt: 'Repère la phrase SANS faute d\'accord du participe passé :',
        options: [
          'Les écrivaines se sont succédées depuis Aphra Behn.',
          'Les écrivaines se sont succédé depuis Aphra Behn.',
          'Elles se sont faites entendre au British Museum.',
          'Socrate leurs a parlé d\'Homère.'
        ],
        answer: 1,
        explain: '« Se succéder » est transitif indirect (succéder À quelqu\'un) : son participe passé est toujours invariable !'
      },
      {
        type: 'mcq',
        prompt: 'Dans la phrase de Woolf : « Il est fatal pour quiconque écrit de penser à son sexe. Il est fatal d\'être un homme ou une femme tout court », quelle figure est employée ?',
        options: ['Une anaphore', 'Une métonymie', 'Une prétérition', 'Un zeugme'],
        answer: 0,
        explain: 'La répétition de « Il est fatal… » en tête de phrase est une anaphore qui martèle une loi esthétique.'
      },
      {
        type: 'mcq',
        prompt: 'Complète : « _____ soient les obstacles sociaux, Judith Shakespeare n\'aurait pu écrire ses pièces. »',
        options: ['Quelque', 'Quel que', 'Quels que', 'Quelques'],
        answer: 2,
        explain: 'Devant « soient » (verbe être), on écrit « quels que » en deux mots, accordé au masculin pluriel avec « obstacles ».'
      },
      {
        type: 'mcq',
        prompt: 'Quelle figure utilise Balzac quand le « pied vivant » résume toute la femme absente sous la peinture ?',
        options: ['Une synecdoque (la partie pour le tout)', 'Une antiphrase', 'Une hyperbole', 'Une prétérition'],
        answer: 0,
        explain: 'La synecdoque désigne le tout (le corps vivant de la femme) par une de ses parties (le pied).'
      },
      {
        type: 'mcq',
        prompt: 'Choisis la phrase correcte :',
        options: [
          'L\'artiste est sensé maîtriser sa technè, voir la théoriser.',
          'L\'artiste est censé maîtriser sa technè, voire la théoriser.',
          'L\'artiste est censé maîtriser sa technè, voire même la théoriser.',
          'L\'artiste est sensé maîtriser sa technè, voire la théoriser.'
        ],
        answer: 1,
        explain: '« Censé » (= supposé) et « voire » (= et même ; « voire même » est un pléonasme fautif !).'
      },
      {
        type: 'mcq',
        prompt: 'Comment s\'appelle la figure par laquelle on rattache un élément concret et un élément abstrait au même verbe (« Il posa son pinceau et ses illusions ») ?',
        options: ['Un zeugme', 'Une prosopopée', 'Une litote', 'Un parallélisme'],
        answer: 0,
        explain: 'Le zeugme rapproche deux compléments hétérogènes sous un seul verbe pour un effet de raccourci frappant.'
      },
      {
        type: 'mcq',
        prompt: 'Quel verbe remplace avantageusement la formule faible « L\'auteur dit que la mimèsis est mauvaise » ?',
        options: ['L\'auteur fait voir que c\'est nul', 'Platon récuse la légitimité ontologique de la mimèsis', 'Ça prouve que Platon n\'aime pas ça', 'Il y a un problème avec la mimèsis'],
        answer: 1,
        explain: 'Verbe analytique précis (« récuse ») + concept exact (« légitimité ontologique ») : c\'est le ton d\'une copie à 18/20.'
      },
      {
        type: 'mcq',
        prompt: 'Dans La République X, puisque Platon distingue TROIS lits, comment désigne-t-on rigoureusement le lit du menuisier ?',
        options: ['Le second lit', 'Le deuxième lit', 'Le tiers lit', 'Le dernier lit'],
        answer: 1,
        explain: '« Deuxième » s\'emploie lorsqu\'il y a au moins trois éléments ; « second » lorsqu\'il n\'y en a que deux.'
      },
      {
        type: 'mcq',
        prompt: 'Quelle figure de style définit la règle d\'or suivante : « Dire moins pour suggérer beaucoup plus » ?',
        options: ['L\'hyperbole', 'La litote', 'L\'hypotypose', 'La gradation'],
        answer: 1,
        explain: 'La litote (souvent par tournure négative, « ce n\'est pas un mince grief ») renforce le propos par retenue.'
      },
      {
        type: 'mcq',
        prompt: 'Complète sans faute : « _____ qu\'en dise l\'évêque, une femme dispose du même potentiel créateur, _____ l\'histoire l\'ait longtemps entravée. »',
        options: ['Quoique / quoi que', 'Quoi que / quoique', 'Quoique / quoique', 'Quoi que / quoi que'],
        answer: 1,
        explain: '« Quoi que » (= quelle que soit la chose que) en 2 mots ; « quoique » (= bien que) en 1 mot !'
      },
      {
        type: 'mcq',
        prompt: 'Quelle est LA règle d\'or en analyse de texte lorsqu\'on repère une figure de style (métaphore, anaphore, chiasme…) ?',
        options: [
          'Se contenter de lister son nom technique pour montrer son vocabulaire',
          'Toujours lier le procédé repéré à son EFFET DE SENS et à la problématique du texte (nommer sans interpréter = 0 point)',
          'Éviter complètement de nommer les figures de style',
          'Inventer des figures même s\'il n\'y en a pas'
        ],
        answer: 1,
        explain: 'Un procédé stylistique n\'est jamais une fin en soi : il est une preuve au service d\'une interprétation.'
      }
    ]
  };
});
