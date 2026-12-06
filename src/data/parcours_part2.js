// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 2 : Section 2 — Unités 5 à 7)
// Platon, La République, livre X (595a–608b, trad. Georges Leroux) & Synthèse Platon
// 3 Unités · 18 Leçons + 3 Coffres · 72 Questions variées

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART2 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 5 — RÉPUBLIQUE X (595a–598d) : MIROIR & TROIS LITS
    // =========================================================================
    {
      id: 'u5',
      num: 5,
      section: 2,
      sectionTitle: 'Section 2 · Platon : La République (Livre X)',
      title: 'Les Trois Lits, le Miroir et la Mimèsis',
      subtitle: 'De 595a à 598d : amour d\'Homère contre vérité, ontologie des 3 rangs et simulacre.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch3',
      nodes: [
        {
          id: 'u5_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Homère ou la Vérité ? (595a–596e)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Avec qui Socrate dialogue-t-il au livre X de La République (595a–608b) ?',
              options: ['Ion d\'Éphèse', 'Glaucon (frère de Platon)', 'Thrasymaque', 'Alcibiade'],
              answer: 1,
              explain: 'Socrate rapporte l\'entretien et dialogue avec **Glaucon**, auditeur docile mais exigeant dans la fondation de la cité juste.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'aveu douloureux de Socrate en 595c avant de critiquer Homère :',
              textBefore: 'Malgré l\'affection et le respect que j\'éprouve pour Homère depuis l\'enfance, « on ne doit pas estimer un homme plus que ',
              textAfter: ' ».',
              ref: 'République X, 595c',
              choices: ['la vérité', 'la beauté', 'la gloire', 'la richesse'],
              answer: 'la vérité',
              explain: 'Phrase en or ! Elle détruit le cliché d\'un Platon « ennemi haineux » de la poésie : sa condamnation est un **sacrifice lucide au nom du Vrai**.'
            },
            {
              type: 'mcq',
              prompt: 'Quel objet quotidien Socrate imagine-t-il de promener partout en 596d–e pour « créer » instantanément le soleil, les dieux et soi-même ?',
              options: ['Un pinceau magique', 'Un miroir', 'Une lanterne', 'Une pierre aimantée'],
              answer: 1,
              explain: 'L\'expérience du **miroir** (596d–e) démystifie la prétendue toute-puissance de l\'artiste : il ne fabrique que « des objets apparents, sans aucune réalité » (*phainomena*).'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la réponse de Glaucon à l\'expérience du miroir (596e) :',
              answer: ['Oui, dit Glaucon,', 'tu produirais des objets apparents,', 'mais sans aucune', 'réalité véritable.'],
              distractors: ['qui surpassent la nature divine.'],
              explain: 'Dès 596e, la frontière ontologique est posée : **apparence (phainomenon) ≠ réalité (être)**.'
            }
          ]
        },
        {
          id: 'u5_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'La hiérarchie des Trois Lits (597a–598d)', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque niveau des Trois Lits (597b–e) à son auteur et à son nom grec :',
              pairs: [
                ['1er rang : La Forme / Idée unique du lit', 'Le Dieu — Créateur naturel (phutourgos)'],
                ['2e rang : Le lit matériel en bois', 'Le Menuisier — Ouvrier (dèmiourgos)'],
                ['3e rang : Le lit peint sur la toile', 'Le Peintre / Poète — Imitateur (mimètès)'],
                ['Objet du peintre (598b)', 'L\'apparence (phantasma), non l\'être']
              ],
              explain: 'Tableau indispensable ! Retiens les 3 termes grecs : **phutourgos** (Dieu) > **dèmiourgos** (artisan) > **mimètès** (artiste).'
            },
            {
              type: 'mcq',
              prompt: 'Comment Socrate démontre-t-il en 597c que le Dieu n\'a créé qu\'UNE SEULE Idée du lit ?',
              options: [
                'Parce que deux lits prendraient trop de place dans le ciel',
                'Par l\'argument du « troisième lit » : s\'il en avait fait deux, il en surgirait une troisième Idée unique dont ces deux-là partageraient la forme',
                'Parce que Glaucon refuse les nombres pairs',
                'Parce que le menuisier copie toujours le même modèle en bois'
              ],
              answer: 1,
              explain: 'Raisonnement logique rigoureux (597c) : la multiplicité suppose toujours une unité supérieure commune — donc l\'Idée est par essence **unique**.'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre condamnation du poète tragique en 597e :',
              textBefore: 'L\'imitateur est l\'auteur d\'un produit éloigné de la nature de trois degrés ; le poète tragique se trouve donc « de ',
              textAfter: ' après le roi et la vérité ».',
              ref: 'République X, 597e',
              choices: ['trois rangs', 'deux rangs', 'dix rangs', 'mille rangs'],
              answer: 'trois rangs',
              explain: 'Attention au comptage inclusif grec ! 1 = Idée (roi/vérité), 2 = objet fabriqué par l\'artisan, 3 = œuvre peinte/poétique → **troisième rang** (597e).'
            },
            {
              type: 'mcq',
              prompt: 'En 598a–c, qu\'imite exactement le peintre qui peint un lit vu de côté ou de face ?',
              options: [
                'L\'Idée éternelle du lit',
                'L\'objet en bois tel qu\'il est en lui-même',
                'L\'objet tel qu\'il **paraît** sous un seul angle — autrement dit un simulacre (*phantasma*) qui trompe de loin les enfants et les sots',
                'La méthode mathématique du menuisier'
              ],
              answer: 2,
              explain: 'Double dégradation ! Non seulement le lit en bois est déjà copie de l\'Idée, mais le peintre ne copie même pas le lit tel qu\'il est : il copie son **apparence perspectiviste**.'
            }
          ]
        },
        {
          id: 'u5_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Trois Lits', xp: 25, gems: 20
        },
        {
          id: 'u5_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges sur la mimèsis et l\'artisan', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase FAUSSE concernant la hiérarchie de République X (597b–598d) :',
              lines: [
                'Chez Platon, le menuisier qui fabrique un lit en bois est ontologiquement supérieur au peintre qui peint ce lit.',
                'Le peintre est appelé phutourgos car il crée librement une nouvelle nature sur sa toile.',
                'Socrate reconnaît avec affection qu\'Homère est le premier maître des poètes tragiques.',
                'Promener un miroir permet de fabriquer rapidement des apparences dépourvues de réalité.'
              ],
              answer: 1,
              explain: 'Contresens total ! **Phutourgos** (créateur naturel) désigne exclusivement le **Dieu** (597d). Le peintre est seulement un **imitateur** (*mimètès*) au 3e rang !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la supériorité du menuisier sur le peintre choque-t-elle nos habitudes modernes héritées du romantisme ?',
              options: [
                'Parce que Platon méprise les artisans manuels',
                'Parce que nous valorisons l\'artiste comme créateur sublime au-dessus de l\'artisan, alors que Platon valorise l\'artisan qui regarde vers l\'Idée et produit un objet réel et utile',
                'Parce que les Grecs ne connaissaient pas la peinture',
                'Parce que le menuisier écrit des tragédies'
              ],
              answer: 1,
              explain: 'Remarque précieuse en dissertation ! Platon **renverse** la hiérarchie moderne artiste > artisan.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« L\'imitateur n\'engendre-t-il pas un simulacre éloigné du vrai ? »',
              sample: 'L\'imitateur n\'engendre-t-il pas un simulacre éloigné du vrai ?',
              options: [10, 11, 12, 13],
              answer: 11,
              explain: '**11 mots** : L\' (1) imitateur (2) n\' (3) engendre (4) [-t- = 0] il (5) pas (6) un (7) simulacre (8) éloigné (9) du (10) vrai (11).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 30 mots, résume la différence ontologique entre le Dieu, le menuisier et le peintre dans République X (597b–e).',
              sourceExcerpt: 'Trois lits : le Dieu crée l\'Idée unique, le menuisier fabrique un lit particulier d\'après l\'Idée, le peintre imite l\'apparence du lit au 3e rang.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: 'Dieu / Idée', words: ['dieu', 'idee', 'forme', 'essence', 'phutourgos'] },
                { concept: 'menuisier / artisan', words: ['menuisier', 'artisan', 'ouvrier', 'demiourgos', 'bois'] },
                { concept: 'peintre / apparence / 3e rang', words: ['peintre', 'imitateur', 'apparence', 'simulacre', 'trois', '3e'] }
              ],
              modelAnswer: 'Le Dieu crée l\'Idée unique du lit, le menuisier en fabrique une copie matérielle, et le peintre n\'imite qu\'une apparence, éloignée de trois rangs de la vérité.',
              explain: 'Synthèse cristalline directement exploitable en introduction ou paragraphe !'
            }
          ]
        },
        {
          id: 'u5_n4', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Le Miroir de Platon face à Zola et Woolf', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Compare le rapport à l\'imitation et au miroir dans les 3 œuvres :',
              pairs: [
                ['Miroir de Socrate (Rép. X, 596d)', 'Reproduit mécaniquement des apparences sans vérité'],
                ['Miroir grossissant (Woolf, chap. II)', 'Fonction sociale imposée aux femmes pour doubler la taille de l\'ego masculin'],
                ['Naturalisme de Zola (L\'Œuvre)', 'Observer le réel non en miroir froid, mais à travers un tempérament vivant'],
                ['Pastiche de Fagerolles (chap. X)', 'Imitation édulcorée qui flatte la foule ignorante']
              ],
              explain: 'Ce motif transversal du **miroir** est une véritable arme secrète pour relier les trois œuvres !'
            },
            {
              type: 'mcq',
              prompt: 'Dans quel passage d\'Un lieu à soi Woolf retourne-t-elle frontalement le procès platonicien de la fiction mensongère ?',
              options: [
                'Quand elle exclut Shakespeare d\'Oxbridge',
                'Dès le chap. I (« des mensonges vont couler de mes lèvres, mais peut-être s\'y mêlera-t-il un peu de vérité ») et chap. III (Judith Shakespeare)',
                'Quand elle loue le Professeur von X',
                'Quand elle interdit le roman'
              ],
              answer: 1,
              explain: 'Opposition directe : pour Platon, la fiction est dégradation de l\'être ; pour Woolf, la fiction assumée dévoile des vérités historiques invisibles.'
            },
            {
              type: 'mcq',
              prompt: 'Dans L\'Œuvre de Zola, quel aspect du travail de Claude confirme paradoxalement l\'inquiétude de Platon devant le simulacre ?',
              options: [
                'Quand Claude peint des carottes',
                'Quand la femme nue peinte sur la toile de la Cité devient une idole hallucinée qui supplante la femme réelle (Christine) et pousse Claude au suicide (XII)',
                'Quand Claude vend un tableau au père Malgras',
                'Quand Claude épouse Christine à la mairie'
              ],
              answer: 1,
              explain: 'Rapprochement stupéfiant ! Le simulacre peint devient plus puissant que le réel vivant et finit par dévorer le créateur lui-même.'
            },
            {
              type: 'fill',
              prompt: 'Complète cette référence philosophique de prolongement (niveau X-ENS) :',
              textBefore: 'Contre la condamnation platonicienne de la mimèsis au livre X, ',
              textAfter: ' réhabilitera l\'imitation dans sa Poétique comme un plaisir naturel de connaissance et de catharsis.',
              choices: ['Aristote', 'Descartes', 'Spinoza', 'Épicure'],
              answer: 'Aristote',
              explain: 'Indispensable à connaître comme contrepoint bref à X-ENS (sans jamais remplacer les 3 œuvres au programme !).'
            }
          ]
        },
        {
          id: 'u5_n5', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Du peintre au poète tragique (598d–599b)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Comment Socrate passe-t-il en 598d–e du peintre de lit au poète tragique et à Homère ?',
              options: [
                'Par simple analogie : comme le peintre imite un cordonnier sans connaître la cordonnerie, Homère imite toutes les vertus et tous les arts sans posséder aucun savoir vrai',
                'En affirmant qu\'Homère était aussi peintre',
                'En démontrant que la peinture est supérieure à la poésie',
                'En excluant la peinture de son raisonnement'
              ],
              answer: 0,
              explain: 'Le peintre sert de **paradigme visible** (facile à comprendre) pour juger le poète tragique et épique : tous deux sont des imitateurs au 3e rang !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle illusion d\'optique sociale Socrate dénonce-t-il en 598c–d ?',
              options: [
                'Un enfant ou un sot trompé de loin par le portrait peint d\'un charpentier peut croire voir un vrai charpentier — de même un naïf croit qu\'Homère sait tout',
                'Les miroirs déforment les couleurs',
                'Les poètes portent des masques d\'or',
                'Les menuisiers trompent leurs clients'
              ],
              answer: 0,
              explain: 'Socrate explique pourquoi le public tombe dans le piège : l\'illusionniste séduit ceux qui ne savent pas distinguer science et imitation.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la hiérarchie ontologique décroissante de Platon (du plus réel au moins réel) :',
              answer: ['1. L\'Idée / Forme unique (Dieu)', '2. L\'objet sensible fabriqué (Menuisier)', '3. L\'apparence imitée (Peintre / Poète)'],
              distractors: ['0. Le rêve du spectateur'],
              explain: 'Trois étages clairs : **Être → Copie sensible → Simulacre d\'apparence**.'
            },
            {
              type: 'mcq',
              prompt: 'Dans la traduction officielle prescrite pour La République, livre X, quel est le traducteur ?',
              options: ['Monique Canto', 'Georges Leroux', 'Marie Darrieussecq', 'Émile Chambry'],
              answer: 1,
              explain: '**Georges Leroux** (GF Flammarion) pour *La République*, livre X (595a–608b).'
            }
          ]
        },
        {
          id: 'u5_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 5', xp: 40,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS — Relie chaque mot grec de République X (595a–598d) à sa définition :',
              pairs: [
                ['phutourgos', 'Créateur naturel de l\'Idée (le Dieu)'],
                ['dèmiourgos', 'Ouvrier/artisan fabriquant l\'objet sensible'],
                ['mimètès', 'Imitateur au troisième rang (peintre/poète)'],
                ['phantasma', 'Apparence trompeuse / simulacre']
              ],
              explain: 'Vocabulaire ontologique de Platon 100 % verrouillé !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète l\'avertissement de Socrate en 595c :',
              textBefore: '« On doit plus d\'égards à ',
              textAfter: ' qu\'à un homme. »',
              ref: 'République X, 595c',
              choices: ['la vérité', 'Homère', 'l\'art', 'la cité'],
              answer: 'la vérité',
              explain: 'Citation parfaite pour introduire le conflit entre admiration esthétique et exigence de vérité.'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Pourquoi le poète tragique est-il dit « éloigné de trois rangs du roi et de la vérité » (597e) ?',
              options: [
                'Parce qu\'il vit hors de la ville',
                'Parce qu\'il imite des objets sensibles qui ne sont eux-mêmes que des copies particulières de l\'Idée unique',
                'Parce qu\'il a perdu trois concours à Épidaure',
                'Parce qu\'il refuse de travailler'
              ],
              answer: 1,
              explain: 'Double éloignement par rapport à l\'essence : Idée (1) → objet matériel (2) → imitation d\'apparence (3).'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule affirmation FAUSSE :',
              lines: [
                'Au livre X, Socrate dialogue avec Glaucon.',
                'L\'expérience du miroir (596d–e) montre qu\'il est facile de produire des apparences sans réalité.',
                'Selon Platon, le peintre connaît mieux le lit que le menuisier puisqu\'il en saisit la beauté.',
                'L\'argument du « troisième lit » (597c) prouve l\'unicité de l\'Idée du lit.'
              ],
              answer: 2,
              explain: 'C\'est l\'exact inverse : le menuisier l\'emporte sur le peintre en réalité comme en savoir !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 6 — RÉPUBLIQUE X (598d–606d) : USAGER & PSYCHOLOGIE DES PASSIONS
    // =========================================================================
    {
      id: 'u6',
      num: 6,
      section: 2,
      sectionTitle: 'Section 2 · Platon : La République (Livre X)',
      title: 'Usager, Fabricant & Procès des Passions',
      subtitle: 'De 598d à 606d : l\'épreuve d\'Homère, la triade du savoir et la corruption de l\'âme.',
      color: '#0099E5',
      colorDark: '#0077B5',
      chapterId: 'ch3',
      nodes: [
        {
          id: 'u6_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Le procès historique d\'Homère (598d–601b)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel argument pragmatique Socrate oppose-t-il à ceux qui font d\'Homère l\'éducateur suprême de la Grèce (599b–600e) ?',
              options: [
                'Homère n\'a laissé aucune cité réformée (comme Lycurgue ou Solon), aucune guerre gagnée, aucune invention technique (comme Thalès), ni aucune école de vie (comme Pythagore)',
                'Homère écrivait dans une langue étrangère',
                'Homère refusait d\'être lu en public',
                'Homère était un disciple secret de Socrate'
              ],
              answer: 0,
              explain: 'Si Homère avait possédé la vraie science de la vertu et de la politique, il aurait préféré **agir réellement** (être loué) plutôt que de fabriquer des images (louer autrui, 599b) !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque figure historique citée par Socrate (599d–600b) à son accomplissement réel opposé à Homère :',
              pairs: [
                ['Lycurgue / Solon / Charondas', 'Législateurs ayant réellement réformé des cités'],
                ['Thalès de Milet / Anacharsis', 'Inventeurs ingénieux dans les arts et sciences'],
                ['Pythagore', 'Maître ayant fondé une véritable manière de vivre'],
                ['Créophyle', 'Compagnon qui négligea Homère vivant — preuve qu\'Homère ne fut pas un vrai éducateur']
              ],
              explain: 'Érudition imparable ! Citer Lycurgue, Solon ou Pythagore face à Homère montre une lecture fine du livre X.'
            },
            {
              type: 'mcq',
              prompt: 'Que reste-t-il des vers des poètes lorsqu\'on les dépouille des « couleurs de la musique » (mètre, rythme, harmonie — 601a–b) ?',
              options: [
                'Une démonstration géométrique rigoureuse',
                'Ils ressemblent aux visages de jeunes gens qui n\'étaient beaux que par la fleur de l\'âge une fois celle-ci fanée : un charme vidé de substance',
                'Une loi utile à la cité',
                'Un traité d\'histoire'
              ],
              answer: 1,
              explain: 'Métaphore saisissante (601b) : la forme musicale masque la pauvreté cognitive du propos poétique !'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'alternative posée par Socrate en 599b :',
              textBefore: 'Celui qui pourrait produire à la fois l\'objet réel et son simulacre choisirait de laisser de belles actions réelles plutôt que des ',
              textAfter: '.',
              ref: 'République X, 599b',
              choices: ['imitations / simulacres', 'hymnes aux dieux', 'lois justes', 'dialogues'],
              answer: 'imitations / simulacres',
              explain: 'Argument psychologique redoutable : personne ne se contenterait de peindre un héros s\'il pouvait en être un.'
            }
          ]
        },
        {
          id: 'u6_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'La triade du savoir : Usager, Fabricant, Imitateur (601c–602b)', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque acteur (ex. rênes/mors ou flûte, 601c–602a) à son degré de connaissance :',
              pairs: [
                ['L\'usager (cavalier, joueur de flûte)', 'Possède la science (epistèmè)'],
                ['Le fabricant (sellier, fabricant de flûtes)', 'Possède une croyance / opinion droite (pistis orthè)'],
                ['L\'imitateur (peintre, poète)', 'Ne possède ni science ni opinion droite'],
                ['Critère de l\'imitateur (602b)', 'Imite ce qui paraît beau à la foule ignorante']
              ],
              explain: 'Seconde triade majeure du livre X (épistémologique, après la triade ontologique des 3 lits) !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi le fabricant (ex. le luthier) possède-t-il une « opinion droite » et non la science complète ?',
              options: [
                'Parce qu\'il imite un tableau',
                'Parce qu\'il s\'en remet aux indications de l\'usager (le flûtiste) qui, seul, éprouve à l\'usage ce qui est bon ou mauvais',
                'Parce qu\'il est possédé par une Muse',
                'Parce qu\'il travaille la nuit'
              ],
              answer: 1,
              explain: 'L\'usage fonde la science (*epistèmè*) ; le fabricant écoute l\'usager (*pistis orthè*) ; l\'imitateur n\'écoute ni l\'un ni l\'autre !'
            },
            {
              type: 'fill',
              prompt: 'Complète la conclusion tranchante de Socrate en 602b :',
              textBefore: '« L\'imitateur ne sait rien qui vaille la peine sur ce qu\'il imite ; l\'imitation est un ',
              textAfter: ' et non une chose sérieuse. »',
              ref: 'République X, 602b',
              choices: ['jeu (paidia)', 'art divin', 'travail sacré', 'savoir utile'],
              answer: 'jeu (paidia)',
              explain: 'Contraste brutal avec Zola ! Ce que Platon relègue au rang de « jeu sans sérieux » (602b) devient chez Claude Lantier une « lutte contre l\'Ange » où l\'on joue sa vie !'
            },
            {
              type: 'order',
              prompt: 'Classe ces trois acteurs du plus savant au plus ignorant selon République X (601c–602b) :',
              answer: ['1. L\'usager (epistèmè)', '2. Le fabricant (pistis orthè)', '3. L\'imitateur (ni science ni opinion droite)'],
              distractors: ['0. Le rhapsode inspiré'],
              explain: 'Triade épistémologique imparable à ressortir face à tout sujet sur art, technique et savoir !'
            }
          ]
        },
        {
          id: 'u6_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Logistikon', xp: 25, gems: 20
        },
        {
          id: 'u6_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Illusions optiques et division de l\'âme (602c–605b)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel exemple d\'illusion d\'optique Socrate convoque-t-il en 602c pour montrer la faiblesse de nos sens ?',
              options: [
                'Un bâton qui paraît brisé lorsqu\'il est plongé dans l\'eau (et les objets paraissant plus grands de près que de loin)',
                'Un arc-en-ciel au-dessus d\'Athènes',
                'L\'ombre d\'un cheval au galop',
                'Le reflet d\'un miroir brisé'
              ],
              answer: 0,
              explain: 'La peinture en trompe-l\'œil (skiagraphia) exploite exactement la même faille sensorielle que le bâton dans l\'eau !'
            },
            {
              type: 'mcq',
              prompt: 'Quels remèdes rationnels corrigent ces illusions et révèlent la partie supérieure de l\'âme (*logistikon*, 602d–e) ?',
              options: [
                'L\'imagination et les larmes',
                'La mesure, le calcul et la pesée',
                'L\'inspiration des Muses',
                'Le vote du public au théâtre'
              ],
              answer: 1,
              explain: 'Clin d\'œil magnifique pour un élève de MPSI ! Chez Platon, **mesurer, compter et peser** relèvent du *logistikon* (partie rationnelle de l\'âme).'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre condamnation de l\'alliance entre imitation et partie irrationnelle de l\'âme (603b) :',
              textBefore: '« ',
              textAfter: ', l\'imitation n\'engendre que du médiocre. »',
              ref: 'République X, 603b',
              choices: ['Médiocre accouplée à médiocre', 'Divine unie à humaine', 'Savante mêlée à poétique', 'Utile jointe à belle'],
              answer: 'Médiocre accouplée à médiocre',
              explain: 'Commente la métaphore biologique de l\'**accouplement** et de l\'**engendrement** : la mimèsis (éloignée du vrai) s\'unit à la partie basse de l\'âme pour enfanter du médiocre !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la poésie imitative préfère-t-elle représenter un caractère irritable et changeant plutôt qu\'un homme sage et calme (604e–605a) ?',
              options: [
                'Parce que les sages n\'existent pas',
                'Parce qu\'un caractère calme et égal à lui-même est difficile à imiter et peu spectaculaire pour une foule diverse au théâtre',
                'Parce que la loi interdit de représenter les sages',
                'Parce que les acteurs refusent les rôles calmes'
              ],
              answer: 1,
              explain: 'Analyse géniale de la psychologie du spectacle : la tragédie a besoin d\'excès et de crises pour captiver la foule — donc elle cultive structurellement la démesure !'
            }
          ]
        },
        {
          id: 'u6_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'La contagion tragique et comique (605c–606d)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel est le « grief le plus grave » (605c) que Socrate adresse à la poésie imitative ?',
              options: [
                'Elle coûte trop cher à la cité',
                'Elle est capable de corrompre même les hommes de bien (à quelques rares exceptions près)',
                'Elle ne respecte pas la grammaire',
                'Elle ennuie les enfants'
              ],
              answer: 1,
              explain: 'Le danger n\'est pas réservé aux naïfs : même les meilleurs d\'entre nous prennent plaisir à compatir aux lamentations d\'un héros tragique !'
            },
            {
              type: 'mcq',
              prompt: 'Par quel mécanisme psychologique (606a–b) pleurer sur les malheurs fictifs d\'autrui nous nuit-il dans la vie réelle ?',
              options: [
                'On oublie ses amis réels',
                'On croit qu\'il n\'y a pas de honte à louer et pleurer les maux d\'un étranger fictif, mais en nourrissant ainsi la partie plaintive de notre âme, il devient difficile de la contenir dans nos propres malheurs',
                'On devient aveugle à force de pleurer',
                'On cesse de travailler'
              ],
              answer: 1,
              explain: 'C\'est l\'exact opposé de la *catharsis* d\'Aristote ! Chez Platon, l\'émotion fictive ne **purge** pas la passion : elle la **nourrit et l\'entraîne**.'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase FAUSSE dans ce résumé de 605c–606d :',
              lines: [
                'Le grief le plus grave contre la poésie est qu\'elle peut corrompre même les gens honnêtes.',
                'La tragédie affaiblit la raison en nous faisant jouir des lamentations d\'autrui.',
                'La comédie échappe totalement à cette critique car le rire fortifie toujours la partie rationnelle de l\'âme.',
                'En 606c–d, Socrate étend la même analyse au comique, aux désirs amoureux et à la colère.'
              ],
              answer: 2,
              explain: 'Attention (606c) ! Socrate applique le **même** raisonnement au comique : à rire des bouffonneries qu\'on aurait honte de faire soi-même, on devient soi-même bouffon dans la vie !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Aujourd\'hui encore, la tragédie nourrit-elle nos passions au lieu de les purger ? »',
              sample: 'Aujourd\'hui encore, la tragédie nourrit-elle nos passions au lieu de les purger ?',
              options: [12, 13, 14, 15],
              answer: 13,
              explain: '**13 mots** : Aujourd\'hui (1, exception) encore (2) la (3) tragédie (4) nourrit (5) elle (6) nos (7) passions (8) au (9) lieu (10) de (11) les (12) purger (13).'
            }
          ]
        },
        {
          id: 'u6_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Émotions & Raison : Platon face à Zola et Woolf', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel écho inattendu rapproche la méfiance de Platon envers les passions troubles (603b–606d) et le jugement de Virginia Woolf sur Charlotte Brontë (chap. IV) ?',
              options: [
                'Tous deux souhaitent bannir les romans',
                'Tous deux soulignent qu\'une émotion brute et non maîtrisée (lamentation chez Platon, colère/rancœur chez Woolf) altère la rectitude de l\'esprit et de l\'œuvre',
                'Woolf approuve la censure de la poésie',
                'Platon admire Jane Eyre'
              ],
              answer: 1,
              explain: 'Rapprochement d\'une finesse rare ! Bien sûr leurs projets diffèrent, mais chez Woolf aussi la passion brute (colère) nuit à la clarté de l\'esprit incandescent.'
            },
            {
              type: 'mcq',
              prompt: 'Dans L\'Œuvre de Zola, comment la réaction du public au Salon des Refusés (chap. V) dialogue-t-elle avec 602b (le goût de la foule) ?',
              options: [
                'La foule applaudit immédiatement l\'audace de Claude',
                'Comme chez Platon, la foule ignorante juge selon ses habitudes superficielles : elle rit de Plein air et acclame ensuite le simulacre affadi de Fagerolles',
                'La foule suit les conseils de Bongrand',
                'Le Salon est réservé aux philosophes'
              ],
              answer: 1,
              explain: 'Zola confirme empiriquement la méfiance platonicienne envers le jugement esthétique de la foule non éduquée.'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 32 mots, oppose la critique platonicienne de la tragédie (606a–b) à la réhabilitation de la catharsis chez Aristote.',
              sourceExcerpt: 'Platon : pleurer au théâtre nourrit la partie plaintive et affaiblit la maîtrise réelle. Aristote : la tragédie purge (catharsis) les passions.',
              minWords: 12,
              maxWords: 32,
              requiredGroups: [
                { concept: 'Platon / nourrir / affaiblir', words: ['platon', 'nourri', 'affaibli', 'plaintive', 'corromp', 'excite'] },
                { concept: 'Aristote / catharsis / purger', words: ['aristote', 'catharsis', 'purg', 'epur', 'libere'] }
              ],
              modelAnswer: 'Alors qu\'Aristote attribuera à la tragédie une catharsis qui purge les passions, Platon soutient au livre X (606a–b) qu\'elle nourrit la partie plaintive et affaiblit notre maîtrise réelle.',
              explain: 'Parfaite maîtrise de la tension philosophique !'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque référence Stephanus (599b–606d) à son idée maîtresse :',
              pairs: [
                ['599c–600e', 'Homère n\'a réformé aucune cité ni remporté aucune guerre'],
                ['601c–602b', 'Hiérarchie usager / fabricant / imitateur'],
                ['602c–603b', 'Bâton dans l\'eau, mesure/calcul et « médiocre accouplée à médiocre »'],
                ['605c–606d', 'Corruption des hommes de bien par la tragédie et la comédie']
              ],
              explain: 'Toute la partie centrale du livre X est désormais gravée dans ta mémoire.'
            }
          ]
        },
        {
          id: 'u6_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 6', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Selon 601d–602a, qui détient la science (*epistèmè*) au sujet d\'une flûte ?',
              options: ['Le fabricant de flûtes', 'Le joueur de flûte (l\'usager)', 'Le peintre qui peint la flûte', 'Le poète qui chante la flûte'],
              answer: 1,
              explain: 'L\'**usager** détient la science ; le fabricant détient l\'opinion droite ; l\'imitateur ne possède ni l\'une ni l\'autre.'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète l\'énoncé des trois outils du logistikon contre l\'illusion optique (602d) :',
              textBefore: 'La partie rationnelle corrige les illusions des sens grâce à la mesure, au ',
              textAfter: ' et à la pesée.',
              ref: 'République X, 602d',
              choices: ['calcul', 'charme', 'mythe', 'théâtre'],
              answer: 'calcul',
              explain: 'Mesurer, calculer, peser : les armes rationnelles contre le trompe-l\'œil.'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Pourquoi Socrate qualifie-t-il l\'imitation de « jeu sans sérieux » (602b) ?',
              options: [
                'Parce qu\'elle ne repose ni sur la science ni sur l\'opinion droite et flatte les apparences',
                'Parce que les acteurs ne sont pas payés',
                'Parce que seuls les enfants vont au théâtre',
                'Parce qu\'elle n\'a aucun effet sur l\'âme'
              ],
              answer: 0,
              explain: 'Attention au paradoxe : « jeu sans sérieux » sur le plan du **savoir**, mais danger très sérieux sur le plan **moral et politique** !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Trouve l\'affirmation FAUSSE sur 598d–606d :',
              lines: [
                'Homère n\'est cité comme législateur d\'aucune cité, à la différence de Solon ou Lycurgue.',
                'Le fabricant de mors tient son opinion droite des instructions du cavalier qui les utilise.',
                'Pour Platon, un caractère calme et rationnel est le sujet le plus facile et le plus populaire à mettre en scène.',
                'La formule « médiocre accouplée à médiocre » (603b) vise l\'union de l\'art imitatif et de la partie irrationnelle de l\'âme.'
              ],
              answer: 2,
              explain: 'Exactement l\'inverse (604e) : le caractère sage est **difficile à imiter** et peu compréhensible pour la foule théâtrale !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 7 — RÉPUBLIQUE X (606e–608b) & SYNTHÈSE PLATON (ION VS RÉP. X)
    // =========================================================================
    {
      id: 'u7',
      num: 7,
      section: 2,
      sectionTitle: 'Section 2 · Platon : La République (Livre X)',
      title: 'La Querelle Philosophie/Poésie & Synthèse Platon',
      subtitle: 'De 606e à 608b : bannissement nuancé, porte ouverte (607d) et comparaison complète Ion / République X.',
      color: '#E53935',
      colorDark: '#B71C1C',
      chapterId: 'ch3',
      nodes: [
        {
          id: 'u7_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'L\'ancienne querelle & la porte entrouverte (606e–608b)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Dans la cité juste (607a), quelles sont les SEULES formes de poésie autorisées sans condition ?',
              options: [
                'Les tragédies historiques et les comédies',
                'Les hymnes aux dieux et les éloges des gens de bien',
                'Les poèmes d\'amour et les épopées guerrières',
                'Aucune poésie d\'aucune sorte'
              ],
              answer: 1,
              explain: 'Retiens cette exception exacte (607a) : **hymnes aux dieux** et **éloges des gens de bien** — toute poésie de plaisir/imitation risquerait d\'installer le plaisir et la douleur comme rois à la place de la loi.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'expression célèbre de 607b par laquelle Socrate s\'excuse de paraître sévère :',
              textBefore: 'Il existe depuis longtemps une « ancienne ',
              textAfter: ' entre la philosophie et la poésie ».',
              ref: 'République X, 607b',
              choices: ['querelle / brouille', 'alliance', 'confiance', 'identité'],
              answer: 'querelle / brouille',
              explain: 'Platon cite même des brocards anciens des poètes contre les philosophes (« chienne qui aboie contre son maître ») pour montrer que la rivalité est réciproque.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle porte entrouverte décisive Socrate laisse-t-il en 607d avant de clore le passage ?',
              options: [
                'La poésie pourra revenir si elle paie un impôt à la cité',
                'La poésie (ou ses amis non poètes) pourra présenter en prose une défense prouvant qu\'elle est non seulement agréable, mais **utile aux États et à la vie humaine**',
                'Homère reviendra dès qu\'Ion gagnera les Panathénées',
                'La poésie reviendra secrètement la nuit'
              ],
              answer: 1,
              explain: 'Passage indispensable pour une 3e partie de dissertation ! Platon ne ferme pas dogmatiquement le débat : il exige une **justification rationnelle en prose** de l\'utilité de l\'art.'
            },
            {
              type: 'mcq',
              prompt: 'À quelle expérience intime Socrate compare-t-il son arrachement à la poésie en 607e–608a ?',
              options: [
                'À un guerrier triomphant sans regret',
                'À des amoureux qui s\'arrachent douloureusement à un amour qu\'ils savent nuisible, tout en se répétant l\'argument philosophique comme une incantation protectrice',
                'À un marchand qui liquide un stock inutile',
                'À un voyageur fatigué'
              ],
              answer: 1,
              explain: 'Beauté littéraire inouïe de Platon ! Pour résister à l\'incantation poétique, la philosophie forge sa propre **contre-incantation** rationnelle (608a).'
            }
          ]
        },
        {
          id: 'u7_n2', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Comparer Ion et La République X', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Oppose précisément la démarche d\'Ion et celle de La République X :',
              pairs: [
                ['Question centrale d\'Ion', 'D\'où vient le don du poète/rhapsode ? (origine)'],
                ['Question centrale de République X', 'Que vaut l\'œuvre imitée face au Vrai et à la Cité ? (valeur)'],
                ['Statut du poète dans Ion', 'Vase inspiré traversé par une force divine (aimant)'],
                ['Statut du poète dans République X', 'Imitateur de simulacres au 3e rang, corrupteur de l\'âme']
              ],
              explain: 'Maîtriser cette symétrie entre les deux textes de Platon te donne une longueur d\'avance considérable.'
            },
            {
              type: 'mcq',
              prompt: 'Quel est le POINT COMMUN fondamental qui unit l\'Ion et le livre X de La République malgré leur différence d\'approche ?',
              options: [
                'Les deux textes affirment que le poète est inspiré par la pierre d\'Héraclée',
                'Dans les deux textes, l\'artiste (poète ou rhapsode) est dépourvu de tout savoir véritable (ni technè ni epistèmè)',
                'Les deux textes bannissent Homère de la cité',
                'Les deux textes réhabilitent la tragédie'
              ],
              answer: 1,
              explain: 'Le fil rouge absolu de Platon : que l\'art vienne d\'en haut (inspiration) ou d\'en bas (imitation d\'apparences), **il reste étranger au savoir vrai**.'
            },
            {
              type: 'pairs',
              prompt: 'Compare le traitement d\'Homère et du public dans les deux dialogues :',
              pairs: [
                ['Le vrai juge dans Ion', 'L\'homme de métier (cocher, médecin, pêcheur, devin)'],
                ['Le vrai juge dans République X', 'L\'usager (cavalier, joueur de flûte)'],
                ['Le test d\'Homère dans Ion', 'Ion prétend avoir appris l\'art du général dans Homère'],
                ['Le test d\'Homère dans République X', 'Quelle guerre Homère a-t-il réellement conduite ? Aucune !']
              ],
              explain: 'Ces parallèles précis enrichissent spectaculairement tes paragraphes sur Platon.'
            },
            {
              type: 'fill',
              prompt: 'Complète la borne finale du programme dans La République :',
              textBefore: 'En 608b, Socrate conclut qu\'il ne faut pas prendre au sérieux cette poésie comme si elle atteignait la vérité ; le passage prescrit s\'arrête exactement avant la preuve de l\'',
              textAfter: ' et le mythe d\'Er.',
              choices: ['immortalité de l\'âme', 'existence des Muses', 'guerre de Troie', 'démocratie athénienne'],
              answer: 'immortalité de l\'âme',
              explain: 'Vigilance absolue sur la borne **608b** !'
            }
          ]
        },
        {
          id: 'u7_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de l\'Académie', xp: 25, gems: 20
        },
        {
          id: 'u7_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux pièges du jury sur Platon', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase contenant une erreur de périmètre ou d\'interprétation :',
              lines: [
                'Dans République X (607a), seuls les hymnes aux dieux et les éloges des gens de bien restent admis.',
                'Socrate avoue ressentir lui-même le charme d\'Homère, comme un amoureux qui s\'arrache à une passion dangereuse (607c–e).',
                'Platon clôt l\'extrait au programme par le mythe d\'Er pour montrer la récompense des poètes après la mort.',
                'La porte reste entrouverte en 607d si les amis de la poésie démontrent en prose son utilité civique.'
              ],
              answer: 2,
              explain: 'Le mythe d\'Er (614b–621d) est **hors-programme** (le BO coupe en 608b) et ne récompense pas les poètes imitateurs !'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase qui caricature grossièrement Platon :',
              lines: [
                'Platon ne nie pas la beauté envoûtante des vers d\'Homère : c\'est justement ce charme qui les rend redoutables.',
                'Platon déteste l\'art parce qu\'il le juge laid, ennuyeux et totalement dépourvu de pouvoir sur les spectateurs.',
                'Le paradoxe de Platon est d\'être lui-même un immense écrivain qui utilise des métaphores (aimant, miroir, amoureux) pour critiquer la poésie.',
                'Entre Ion et République X, la constance est le refus d\'accorder au poète un savoir rationnel.'
              ],
              answer: 1,
              explain: 'Contresens majeur ! C\'est précisément parce que la poésie est **charmeuse et toute-puissante sur les âmes** que Platon la redoute.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase de résumé ?\n« La poésie peut-elle prouver qu\'elle est utile aux États et à la vie humaine ? »',
              sample: 'La poésie peut-elle prouver qu\'elle est utile aux États et à la vie humaine ?',
              options: [14, 15, 16, 17],
              answer: 16,
              explain: '**16 mots** : La (1) poésie (2) peut (3) elle (4) prouver (5) qu\' (6) elle (7) est (8) utile (9) aux (10) États (11) et (12) à (13) la (14) vie (15) humaine (16).'
            },
            {
              type: 'mcq',
              prompt: 'Quel paradoxe réflexif rend la critique platonicienne particulièrement féconde en dissertation (niveau X-ENS) ?',
              options: [
                'Platon ne savait pas écrire',
                'Pour bannir la poésie séductrice, Platon écrit des dialogues dramatiques d\'une beauté poétique saisissante (images de l\'aimant, des abeilles, de l\'amour brisé)',
                'Platon fait l\'éloge de la tragédie en 606a',
                'Platon était lui-même menuisier'
              ],
              answer: 1,
              explain: 'Platon incarne en acte la « querelle » : il met les ressources littéraires du dialogue au service du *logos* philosophique !'
            }
          ]
        },
        {
          id: 'u7_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Atelier Rédaction & Nuances sur Platon', xp: 25,
          questions: [
            {
              type: 'mini_redact',
              prompt: 'En 14 à 34 mots, montre que la condamnation de la poésie au livre X (595c, 607c–d) n\'est pas un rejet dogmatique mais un choix douloureux et nuancé.',
              sourceExcerpt: 'Socrate aime Homère (595c), avoue son charme (607c) et invite les amis de la poésie à plaider en prose son utilité (607d).',
              minWords: 14,
              maxWords: 34,
              requiredGroups: [
                { concept: 'charme / amour d\'Homère', words: ['charme', 'amour', 'affection', 'homere', 'douloureux', 'tendresse'] },
                { concept: 'porte ouverte / utilité / prose', words: ['utile', 'utilite', 'porte', 'prose', 'defense', 'revenir', 'plaid'] }
              ],
              modelAnswer: 'Loin d\'un mépris dogmatique, Socrate avoue sa tendresse pour le charme d\'Homère (595c, 607c) et laisse la porte ouverte si la poésie prouve en prose son utilité humaine (607d).',
              explain: 'Une phrase de nuance de ce calibre fait immédiatement la différence entre un 13 et un 18/20 !'
            },
            {
              type: 'order',
              prompt: 'Construis une transition élégante reliant Platon à Virginia Woolf sur la question « Fiction et vérité » :',
              answer: ['Si Platon condamne la fiction comme simulacre éloigné du vrai,', 'Virginia Woolf renverse ce verdict', 'en montrant que des « mensonges » assumés', 'dévoilent une vérité sociale tue par l\'histoire.'],
              distractors: ['Zola préfère la sculpture à la peinture.'],
              explain: 'Transition dialectique modèle : rappel précis de l\'étape précédente + pivot + annonce dynamique de l\'œuvre suivante.'
            },
            {
              type: 'fill',
              prompt: 'Complète cette citation-pivot de 607d pour une 3e partie sur l\'utilité de l\'art :',
              textBefore: 'Socrate invite les défenseurs de la poésie à prouver « qu\'elle n\'est pas seulement agréable, mais qu\'elle est encore ',
              textAfter: ' et à la vie humaine ».',
              ref: 'République X, 607d',
              choices: ['utile aux États', 'fidèle aux dieux', 'rentable au marché', 'supérieure aux sciences'],
              answer: 'utile aux États',
              explain: 'Citation clé pour tout sujet sur « art et politique », « plaisir et utilité » ou « l\'artiste dans la cité ».'
            },
            {
              type: 'mcq',
              prompt: 'Quel est le « grand enjeu » que Socrate évoque en toute fin d\'extrait (608b) ?',
              options: [
                'Gagner le concours des Panathénées',
                '« Devenir homme de bien ou devenir méchant » — enjeu moral supérieur aux honneurs, à l\'argent et même à la poésie',
                'Construire un théâtre plus grand',
                'Écrire une nouvelle Iliade'
              ],
              answer: 1,
              explain: 'Clausule solennelle en **608b** : l\'esthétique chez Platon reste ultimement subordonnée à l\'**éthique** (la justice de l\'âme).'
            }
          ]
        },
        {
          id: 'u7_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Platon dans le trio : synthèse stratégique', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque grande question du thème à la réponse exacte de Platon :',
              pairs: [
                ['D\'où vient la création ?', 'Force divine extérieure (Ion) ou mimèsis d\'apparences (Rép. X)'],
                ['L\'artiste détient-il un savoir ?', 'Non : ni technè ni epistèmè (Ion 532c, Rép. X 602b)'],
                ['Quel effet sur le public ?', 'Contagion magnétique (Ion) ou affaiblissement de la raison (Rép. X)'],
                ['À quelle condition l\'art est-il légitime ?', 'Hymnes/éloges (607a) ou preuve de son utilité civique (607d)']
              ],
              explain: 'Tu tiens là l\'architecture complète de la pensée platonicienne sur « Les arcanes de la création ».'
            },
            {
              type: 'mcq',
              prompt: 'Comment Woolf et Zola répondent-ils implicitement au défi de Socrate en 607d (prouver en prose l\'utilité de l\'art pour la vie humaine) ?',
              options: [
                'En bannissant la fiction à leur tour',
                'Woolf prouve en prose que la fiction libère les esprits et élargit le monde (« Chloé aimait Olivia ») ; Zola fait du roman naturaliste une enquête lucide sur la condition humaine',
                'En affirmant que seul le plaisir compte',
                'En imitant Homère mot pour mot'
              ],
              answer: 1,
              explain: 'Idée brillante pour une 3e partie ou une conclusion de dissertation ! *Un lieu à soi* est littéralement un **plaidoyer en prose** répondant au défi de 607d.'
            },
            {
              type: 'mcq',
              prompt: 'Lequel de ces personnages des autres œuvres incarne le mieux l\'imitateur flatteur dénoncé en République X (602b) ?',
              options: ['Pierre Sandoz', 'Henri Fagerolles', 'Bongrand', 'Jane Austen'],
              answer: 1,
              explain: '**Fagerolles** imite la manière de Claude en l\'adoucissant pour plaire à la foule ignorante du Salon — illustration zolienne parfaite de 602b !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette formule de synthèse sur le statut de Platon dans le corpus :',
              textBefore: 'Platon joue le rôle du ',
              textAfter: ' radical : en retirant à l\'artiste le savoir et la maîtrise, il oblige Zola et Woolf à refonder la dignité de la création sur le travail et la liberté.',
              choices: ['soupçon / censeur philosophique', 'romancier naturaliste', 'mécène complaisant', 'critique féministe'],
              answer: 'soupçon / censeur philosophique',
              explain: 'Exactement : Platon lance le défi auquel répondent, vingt-trois siècles plus tard, Zola et Woolf.'
            }
          ]
        },
        {
          id: 'u7_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Section 2 (Platon Complet)', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS PLATON — Associe chaque citation vérifiée à sa référence Stephanus exacte :',
              pairs: [
                ['« on doit plus d\'égards à la vérité qu\'à un homme »', 'République X, 595c'],
                ['« de trois rangs après le roi et la vérité »', 'République X, 597e'],
                ['« médiocre accouplée à médiocre… »', 'République X, 603b'],
                ['« non seulement agréable, mais utile aux États… »', 'République X, 607d']
              ],
              explain: 'Quatre citations-phares + leurs repères Stephanus exacts !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS PLATON — Quelle affirmation articule le mieux Ion et La République X sans erreur ?',
              options: [
                'Ion loue la mimèsis et République X loue l\'inspiration.',
                'Ion dissout le prétendu savoir du rhapsode dans la possession divine ; République X juge l\'imitation au troisième rang du vrai et dangereuse pour l\'âme, tout en laissant ouverte une défense en prose (607d).',
                'Les deux dialogues traitent du mythe d\'Er.',
                'Dans les deux dialogues, Socrate conclut qu\'Homère est un grand législateur.'
              ],
              answer: 1,
              explain: 'Synthèse irréprochable de niveau Major !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS PLATON — Repère l\'unique intrus hors-programme ou erroné :',
              lines: [
                'Les traductions prescrites sont Monique Canto (Ion) et Georges Leroux (République X, 595a–608b).',
                'L\'usager possède la science (epistèmè), le fabricant l\'opinion droite, l\'imitateur aucune des deux.',
                'À la fin de l\'extrait au programme, le mythe d\'Er dévoile le destin des âmes des poètes.',
                'En 607a, Platon conserve dans la cité les hymnes aux dieux et les éloges des gens de bien.'
              ],
              answer: 2,
              explain: 'Jamais de mythe d\'Er dans le périmètre 595a–608b !'
            },
            {
              type: 'order',
              prompt: '👑 BOSS PLATON — Remets dans l\'ordre les 4 mouvements de République X (595a–608b) :',
              answer: ['1. Miroir & Trois Lits : procès ontologique (595a–598d)', '2. Homère & triade usager/fabricant/imitateur (598d–602b)', '3. Illusions & corruption des passions (602c–606d)', '4. Ancienne querelle & porte ouverte en prose (606e–608b)'],
              distractors: ['5. Descente dans la Caverne'],
              explain: 'SECTION 2 MAÎTRISÉE ! Platon n\'a plus aucun secret pour toi. En route vers Émile Zola et L\'Œuvre !'
            }
          ]
        }
      ]
    }
  ];
});
