// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 3 : Section 3 — Unités 8 à 11)
// Émile Zola, L'Œuvre (1886, 12 chapitres, 14e tome des Rougon-Macquart)
// 4 Unités · 24 Leçons + 4 Coffres · 96 Questions variées

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART3 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 8 — ZOLA, L'ŒUVRE I (CHAP. I–V) : ATELIER, BANDE & PLEIN AIR
    // =========================================================================
    {
      id: 'u8',
      num: 8,
      section: 3,
      sectionTitle: 'Section 3 · Émile Zola : L\'Œuvre (1886)',
      title: 'Genèse, Atelier & Scandale de « Plein air »',
      subtitle: 'Chapitres I à V : la nuit d\'orage, Christine, la bande de Plassans et le Salon des Refusés.',
      color: '#FF9600',
      colorDark: '#D97706',
      chapterId: 'ch4',
      nodes: [
        {
          id: 'u8_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Chap. I : La nuit d\'orage et le modèle', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la place exacte de L\'Œuvre (1886) dans le cycle des Rougon-Macquart et de qui Claude Lantier est-il le fils ?',
              options: [
                '1er tome ; fils d\'Eugène Rougon',
                '14e tome sur 20 ; fils aîné de Gervaise Macquart (L\'Assommoir)',
                '20e tome ; fils de Pierre Sandoz',
                'Roman indépendant hors du cycle'
              ],
              answer: 1,
              explain: 'Claude est le fils aîné de Gervaise (blanchisseuse de *L\'Assommoir*) et frère d\'Étienne (*Germinal*) et de Nana — il hérite de la **fêlure nerveuse** des Macquart.'
            },
            {
              type: 'mcq',
              prompt: 'Dans quelles circonstances Claude rencontre-t-il Christine Hallegrain au chapitre I ?',
              options: [
                'Au Salon des Refusés devant son tableau',
                'Une nuit d\'orage de juillet, blottie contre la porte de son atelier quai de Bourbon après un déraillement près de Nevers',
                'À la gare de Plassans',
                'Chez le peintre Bongrand'
              ],
              answer: 1,
              explain: 'Christine (18 ans, orpheline venue de Clermont pour être lectrice chez Mme Vanzade à Passy) surgit dans l\'atelier par accident — et devient dès le lendemain matin un **modèle**.'
            },
            {
              type: 'fill',
              prompt: 'Complète la réplique saisissante de Claude à Christine au matin du chapitre I :',
              textBefore: '« Moi, quand il s\'agit de cette sacrée peinture, ',
              textAfter: '. »',
              ref: 'L\'Œuvre, chap. I',
              choices: ['j\'égorgerais père et mère', 'je renoncerais à la gloire', 'j\'écouterais le jury', 'j\'épouserais la fortune'],
              answer: 'j\'égorgerais père et mère',
              explain: 'Dès le premier chapitre, la vocation artistique se présente comme une **passion fanatique et sacrificielle** qui écrase les liens affectifs : déjà Claude ne voit plus la femme, mais le modèle.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque repère des chapitres I–II à son sens :',
              pairs: [
                ['Quai de Bourbon (île Saint-Louis)', 'Premier atelier parisien de Claude'],
                ['Collège de Plassans', 'Lieu d\'enfance des trois inséparables : Claude, Sandoz, Dubuche'],
                ['Père Malgras', 'Vieux marchand de goût achetant les petites toiles de Claude'],
                ['« Une botte de carottes »', 'Manifeste anti-académique de Claude : peindre naïvement la vie plutôt que les recettes de l\'École']
              ],
              explain: 'Ces quatre repères posent tout le décor initial et l\'esthétique moderne de Claude.'
            }
          ]
        },
        {
          id: 'u8_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Chap. II–III : La bande, Sandoz et « être Dieu »', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'À la fin du chapitre II, quel geste violent Claude accomplit-il après huit heures de lutte sur sa toile *Plein air* ?',
              options: [
                'Il la vend immédiatement au père Malgras',
                'Il gratte au couteau la tête et la gorge de la femme peinte — geste que le narrateur compare à un meurtre',
                'Il l\'offre à Christine',
                'Il la confie à Fagerolles pour qu\'il la termine'
              ],
              answer: 1,
              explain: 'Image puissante pour tout sujet sur **création et destruction** : dès le chap. II, l\'impuissance pousse Claude à détruire sa propre créature.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'exclamation démiurgique de Claude chez Sandoz au chapitre III :',
              textBefore: '« Faire des hommes, la seule façon d\'être ',
              textAfter: ' ! »',
              ref: 'L\'Œuvre, chap. III',
              choices: ['Dieu', 'riche', 'Académicien', 'heureux'],
              answer: 'Dieu',
              explain: 'Citation cardinale (chap. III) ! Claude incarne l\'**hybris créatrice** moderne qui prétend rivaliser avec le Dieu *phutourgos* de Platon.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque compagnon de la bande présenté au chapitre III à son profil exact :',
              pairs: [
                ['Pierre Sandoz', 'Écrivain, double de Zola, ami fidèle et travailleur obstiné'],
                ['Louis Dubuche', 'Élève architecte docile de l\'École des Beaux-Arts'],
                ['Henri Fagerolles', 'Élève habile qui sait flatter le goût académique et séduit Irma Bécot'],
                ['Mahoudeau', 'Sculpteur rêvant de colossal dont Claude transforme la Bacchante']
              ],
              explain: 'Zola déploie dès le chap. III toute une **fresque de destins d\'artistes** — mine d\'or pour nuancer tes dissertations !'
            },
            {
              type: 'mcq',
              prompt: 'Qui sont Jory, Gagnière et Chaîne dans la bande de Claude ?',
              options: [
                'Trois membres du jury de l\'Institut',
                'Jory (journaliste/critique d\'art opportuniste), Gagnière (paysagiste paralysé par la théorie et féru de musique), Chaîne (ancien berger peintre naïf sans talent)',
                'Trois marchands de tableaux de la rue de Douai',
                'Les trois frères de Christine'
              ],
              answer: 1,
              explain: 'Chaque membre de la bande incarne une facette des arcanes de la création : critique vénale (Jory), théorie stérile (Gagnière), naïveté sans don (Chaîne).'
            }
          ]
        },
        {
          id: 'u8_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Salon des Refusés', xp: 25, gems: 20
        },
        {
          id: 'u8_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. IV–V : Christine modèle et le Salon des Refusés', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pourquoi Christine finit-elle par se déshabiller sans un mot pour poser nue pour *Plein air* au chapitre IV ?',
              options: [
                'Pour gagner de l\'argent',
                'Par amour et par jalousie envers les modèles professionnels (Zoé Piédefer, Judith) dont les corps ne s\'accordaient pas avec son visage peint',
                'Sous la menace de Mme Vanzade',
                'Sur le conseil de Fagerolles'
              ],
              answer: 1,
              explain: 'Ironie tragique : en donnant son corps à la peinture par jalousie envers d\'autres femmes, Christine **engendre sa plus redoutable rivale — la femme peinte** !'
            },
            {
              type: 'mcq',
              prompt: 'Quel chef-d\'œuvre réel de 1863 Zola transpose-t-il directement dans le scandale de *Plein air* au Salon des Refusés (chap. V) ?',
              options: [
                'La Liberté guidant le peuple de Delacroix',
                'Le Déjeuner sur l\'herbe d\'Édouard Manet (femme nue auprès d\'un homme en veston moderne)',
                'Les Nymphéas de Claude Monet',
                'La Joconde de Léonard de Vinci'
              ],
              answer: 1,
              explain: 'Le Salon des Refusés ouvert par Napoléon III en **1863** et le scandale du *Déjeuner sur l\'herbe* de Manet (avec l\'hilarité cruelle du public) forment le socle historique du chap. V.'
            },
            {
              type: 'mcq',
              prompt: 'Au Salon des Refusés (chap. V), comment réagissent respectivement le public, Bongrand et Fagerolles devant *Plein air* ?',
              options: [
                'Tout le monde applaudit Claude',
                'Le public se tord de rire ; Bongrand (membre de l\'Institut) félicite sincèrement Claude ; Fagerolles comprend qu\'il suffirait d\'adoucir cette audace pour triompher',
                'Bongrand se moque de Claude et Fagerolles le défend',
                'La toile est immédiatement achetée par l\'État'
              ],
              answer: 1,
              explain: 'Scène matricielle sur la **réception de l\'œuvre** : foule aveugle, reconnaissance lucide d\'un pair (Bongrand) et calcul cynique de l\'imitateur (Fagerolles).'
            },
            {
              type: 'order',
              prompt: 'Remets dans l\'ordre les événements décisifs des chapitres I à V :',
              answer: [
                'Nuit d\'orage : Claude recueille et esquisse Christine (I)',
                'Claude gratte sa toile au couteau et crie vouloir être Dieu (II–III)',
                'Christine pose nue trois jours avant les envois (IV)',
                'Scandale de Plein air au Salon des Refusés ; Claude et Christine deviennent amants (V)'
              ],
              distractors: ['Claude se pend devant la toile de la Cité'],
              explain: 'Chronologie parfaite des cinq premiers chapitres !'
            }
          ]
        },
        {
          id: 'u8_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges & Nuances sur les débuts de L\'Œuvre', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui contient une erreur factuelle sur L\'Œuvre (chap. I–V) :',
              lines: [
                'Le personnage de Claude Lantier synthétise des traits de Paul Cézanne et d\'Édouard Manet.',
                'Dans Plein air, Pierre Sandoz a posé pour le monsieur en veston de velours vu de dos.',
                'Au chapitre V, Claude est unanimement acclamé au Salon officiel grâce au soutien de Fagerolles.',
                'Le soir du scandale au Salon des Refusés, Christine console Claude en sanglots et lui avoue son amour.'
              ],
              answer: 2,
              explain: 'Au chap. V, *Plein air* est **refusé** par le jury officiel, exposé au **Salon des Refusés**, et accueilli par les **rires cruels** de la foule !'
            },
            {
              type: 'mcq',
              prompt: 'Lors du Salon des Refusés (chap. V), quel jugement lucide Claude lui-même porte-t-il sur sa propre toile *Plein air* ?',
              options: [
                'Il la trouve absolument parfaite',
                'Il voit impitoyablement ses défauts d\'ensemble, tout en jugeant que la femme nue peinte est supérieure à son talent même',
                'Il la trouve totalement ratée et sans intérêt',
                'Il accuse Bongrand de l\'avoir sabotée'
              ],
              answer: 1,
              explain: 'Nuance cruciale : Claude n\'est pas un vaniteux aveugle comme Ion ; sa tragédie vient précisément de sa **lucidité féroce** face à son impuissance.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Au Salon des Refusés, Plein air suscite-t-il l\'hilarité d\'un public conformiste ? »',
              sample: 'Au Salon des Refusés, Plein air suscite-t-il l\'hilarité d\'un public conformiste ?',
              options: [12, 13, 14, 15],
              answer: 14,
              explain: '**14 mots** : Au (1) Salon (2) des (3) Refusés (4) Plein (5) air (6) suscite (7) [-t- = 0] il (8) l\' (9) hilarité (10) d\' (11) un (12) public (13) conformiste (14).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 30 mots, montre comment la réaction de Fagerolles au Salon des Refusés (chap. V) illustre l\'opposition entre création et imitation opportuniste.',
              sourceExcerpt: 'Devant Plein air hué par le public, Fagerolles devine qu\'en adoucissant la peinture audacieuse de Claude, il plaira au Salon et gagnera le succès.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: 'Fagerolles / adoucir / imiter', words: ['fagerolles', 'adouci', 'edulcor', 'imit', 'copi', 'pill'] },
                { concept: 'public / succès / Salon', words: ['public', 'succes', 'salon', 'plaire', 'mode', 'jury', 'triomph'] }
              ],
              modelAnswer: 'Devant Plein air hué par la foule (chap. V), Fagerolles comprend qu\'édulcorer l\'audace de Claude suffira à séduire le public conformiste et à conquérir le succès du Salon.',
              explain: 'Impeccable ! Tu viens de forger un exemple clé pour tout sujet sur public, imitation ou compromission.'
            }
          ]
        },
        {
          id: 'u8_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : l\'Atelier face à Platon et Woolf', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'En quoi la scène où Claude regarde Christine au matin du chap. I (« ces clairs regards du peintre, pour qui la femme a disparu, et qui ne voit que le modèle ») dialogue-t-elle avec Virginia Woolf ?',
              options: [
                'Elle montre que les femmes sont souvent réduites à des objets/modèles passifs dans l\'art masculin au lieu d\'être sujets créateurs',
                'Elle prouve que Christine devient peintre célèbre',
                'Elle confirme que les femmes n\'aiment pas la peinture',
                'Aucun rapport avec Woolf'
              ],
              answer: 0,
              explain: 'Croisement brillant ! Dans *L\'Œuvre*, la femme est muse/modèle sacrifiée à l\'œuvre de l\'homme — exactement le statut que Woolf déconstruit dans *Un lieu à soi* !'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque situation des chap. I–V à son écho dans les deux autres œuvres :',
              pairs: [
                ['« Faire des hommes, la seule façon d\'être Dieu » (III)', 'Inverse le Dieu seul phutourgos de République X (597d)'],
                ['Rires de la foule au Salon des Refusés (V)', 'Foule ignorante jugeant selon ses habitudes (Rép. X, 602b)'],
                ['Christine réduite au rôle de modèle passif (I, IV)', 'Femmes objets des livres masculins dans Un lieu à soi (II–III)'],
                ['Rente de 1000 F de Claude au début (II)', 'Conditions matérielles minimales de la création (Woolf, I–II)']
              ],
              explain: 'Des passerelles transversales en béton armé !'
            },
            {
              type: 'mcq',
              prompt: 'Dans quel tableau célèbre du XIXe siècle le destin de Claude Lantier trouve-t-il son ancêtre littéraire direct (prolongement X-ENS) ?',
              options: [
                'Frenhofer dans Le Chef-d\'œuvre inconnu d\'Honoré de Balzac (1831)',
                'Julien Sorel dans Le Rouge et le Noir',
                'Jean Valjean dans Les Misérables',
                'Candide de Voltaire'
              ],
              answer: 0,
              explain: 'Référence X-ENS parfaite : comme **Frenhofer** chez Balzac, Claude veut peindre la vie absolue et finit par détruire son tableau dans la folie.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'analyse de la « mise en abyme » dans L\'Œuvre :',
              textBefore: 'À travers le personnage de ',
              textAfter: ', qui expose son projet d\'une grande suite de romans naturalistes sur une famille, Zola met en abyme sa propre entreprise des Rougon-Macquart.',
              choices: ['Pierre Sandoz', 'Louis Dubuche', 'Bongrand', 'Jory'],
              answer: 'Pierre Sandoz',
              explain: 'Sandoz = double littéraire de Zola (qui a réussi son cycle, à la différence du peintre maudit Claude).'
            }
          ]
        },
        {
          id: 'u8_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 8', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle citation exacte du chapitre I annonce le fanatisme destructeur de Claude envers ses proches ?',
              options: [
                '« Allons travailler. »',
                '« Moi, quand il s\'agit de cette sacrée peinture, j\'égorgerais père et mère. »',
                '« La joie n\'était pas d\'être arrivé là-haut, mais de monter. »',
                '« Le travail a pris mon existence. »'
              ],
              answer: 1,
              explain: 'Citation exacte du chap. I, lancée à Christine dès leur première matinée.'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Associe chaque lieu ou tableau des chap. I–V à son rôle :',
              pairs: [
                ['Plein air (5m × 3m)', 'Grande toile scandaleuse de Claude au Salon des Refusés'],
                ['Quai de Bourbon', 'Atelier où Claude recueille Christine une nuit d\'orage'],
                ['Plassans', 'Ville de jeunesse de Claude, Sandoz et Dubuche'],
                ['L\'École (Beaux-Arts)', 'Institution académique aux recettes mortes rejetée par Claude']
              ],
              explain: 'Les fondations narratives de *L\'Œuvre* sont maîtrisées !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule phrase FAUSSE :',
              lines: [
                'L\'Œuvre paraît en 1886 et constitue le 14e roman des Rougon-Macquart.',
                'Au chapitre II, Claude lacère au couteau le visage peint de la femme dans un geste comparé à un meurtre.',
                'Au chapitre V, Bongrand se joint aux rires de la foule pour humilier Claude.',
                'Au chapitre III, Claude affirme que « faire des hommes » est « la seule façon d\'être Dieu ».'
              ],
              answer: 2,
              explain: 'Bongrand est au contraire le seul maître officiel qui **félicite sincèrement** Claude devant *Plein air* !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Pourquoi le geste de Christine posant nue au chapitre IV est-il lourd d\'ironie tragique ?',
              options: [
                'Parce qu\'elle devient riche grâce à la pose',
                'Parce qu\'en voulant chasser les autres modèles par amour, elle donne naissance sur la toile à la femme peinte qui deviendra sa rivale mortelle',
                'Parce que Claude refuse de la peindre',
                'Parce que le tableau est volé le lendemain'
              ],
              answer: 1,
              explain: 'Unité 8 validée haut la main !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 9 — ZOLA, L'ŒUVRE II (CHAP. VI–IX) : BENNECOURT, BONGRAND & LA CITÉ
    // =========================================================================
    {
      id: 'u9',
      num: 9,
      section: 3,
      sectionTitle: 'Section 3 · Émile Zola : L\'Œuvre (1886)',
      title: 'Bennecourt, Impuissance & Toile de la Cité',
      subtitle: 'Chapitres VI à IX : bonheur éphémère, aveu de Bongrand, paralysie de la volonté et lutte contre l\'Ange.',
      color: '#EA7B00',
      colorDark: '#C25E00',
      chapterId: 'ch4',
      nodes: [
        {
          id: 'u9_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Chap. VI–VII : Bennecourt, le mariage et Bongrand', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'À Bennecourt (chap. VI), quelle thèse Pierre Sandoz défend-il contre le mythe romantique selon lequel la femme tuerait l\'artiste ?',
              options: [
                'Il conseille à Claude d\'abandonner Christine immédiatement',
                'Il défend le mariage et une vie domestique réglée comme conditions favorables d\'un travail créateur fécond',
                'Il prône le célibat absolu pour les écrivains',
                'Il affirme que seul l\'argent remplace l\'amour'
              ],
              answer: 1,
              explain: 'Contre le cliché misogyne romantique de « la femme qui châtre le génie », Sandoz prouve par son propre couple que le mariage soutient le travail régulier.'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre confession du vieux maître Bongrand dans son atelier (chap. VII) :',
              textBefore: '« La joie n\'était pas d\'être arrivé là-haut, mais de ',
              textAfter: '. »',
              ref: 'L\'Œuvre, chap. VII',
              choices: ['monter', 'vendre', 'copier', 'dormir'],
              answer: 'monter',
              explain: 'Joyau de L\'Œuvre (chap. VII) ! Bongrand avoue son **trac de maître consacré**, hanté par le succès écrasant de son ancien tableau *La Noce au village*.'
            },
            {
              type: 'mcq',
              prompt: 'Au chapitre VII, quels deux phénomènes modernes Bongrand raille-t-il avec amertume ?',
              options: [
                'La photographie et le cinéma',
                'Le « truc » de Fagerolles (qui vole l\'originalité de Claude en l\'accommodant au goût de l\'École) et la spéculation boursière du marchand Naudet',
                'L\'écriture naturaliste de Sandoz',
                'Le mariage civil de Claude'
              ],
              answer: 1,
              explain: 'Double satire de Zola : l\'art comme **imitation commerciale** (Fagerolles) et comme **placement financier** (Naudet).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque événement des chap. VI–VII à sa signification :',
              pairs: [
                ['Quatre étés à Bennecourt (VI)', 'Parenthèse heureuse où Claude peint moins puis redonne naissance à la rivale peinte'],
                ['Mariage de Dubuche avec Régine Margaillan (VI)', 'Renoncement bourgeois à l\'art au profit de la dot'],
                ['Mahoudeau et Chaîne s\'écrivant au fusain sur le mur (VII)', 'Début de la fissure et de la brouille au sein de la bande'],
                ['Dîner du jeudi rue Nollet chez Sandoz (VII)', 'L\'arrivée de Dubuche glace l\'ancienne camaraderie']
              ],
              explain: 'La seconde moitié du roman bascule progressivement de l\'enthousiasme collectif vers la désillusion.'
            }
          ]
        },
        {
          id: 'u9_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Chap. VIII : Trois refus, paralysie et révélation de la Cité', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Que subit Claude pendant trois années consécutives au Salon (chap. VIII) malgré ses toiles de Montmartre, des Batignolles et du Carrousel ?',
              options: [
                'Trois médailles d\'or',
                'Trois refus successifs du jury, qui aggravent son blocage intérieur',
                'Un procès pour outrage',
                'L\'achat de ses toiles par Naudet'
              ],
              answer: 1,
              explain: 'Les trois refus creusent son doute jusqu\'au blocage physiologique.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'expression par laquelle le narrateur décrit l\'impuissance de Claude au chap. VIII :',
              textBefore: 'Plus il reprend un morceau, plus il l\'aggrave, jusqu\'à ressentir « une véritable ',
              textAfter: ' de la volonté ».',
              ref: 'L\'Œuvre, chap. VIII',
              choices: ['paralysie', 'victoire', 'sérénité', 'ivresse'],
              answer: 'paralysie',
              explain: 'Citation exacte du chap. VIII ! Rappel : c\'est le **narrateur** qui diagnostique cette « paralysie de la volonté ».'
            },
            {
              type: 'mcq',
              prompt: 'Sur quel pont parisien Claude a-t-il l\'illumination de son grand sujet ultime — la pointe de l\'île de la Cité et le port Saint-Nicolas (chap. VIII) ?',
              options: ['Le pont Neuf', 'Le pont des Saints-Pères', 'Le pont Alexandre-III', 'Le pont Mirabeau'],
              answer: 1,
              explain: 'Le **pont des Saints-Pères** revient comme un leitmotiv tragique : lieu de la révélation esthétique (chap. VIII), puis lieu de la tentation du suicide dans la Seine (chap. XI) !'
            },
            {
              type: 'mcq',
              prompt: 'Dans quel climat Claude et Christine finissent-ils par se marier en décembre (chap. VIII) ?',
              options: [
                'Un grand mariage religieux joyeux',
                'Un mariage civil à la mairie seulement, conclu sur le conseil de Sandoz et surtout par pitié — le soir même, ils se sentent étrangers l\'un à l\'autre',
                'Un mariage secret à Bennecourt',
                'Ils ne se marient jamais'
              ],
              answer: 1,
              explain: 'L\'union officielle scelle ironiquement la mort de leur amour, déjà mangé par la peinture et par l\'oubli de leur fils Jacques.'
            }
          ]
        },
        {
          id: 'u9_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de la Lutte contre l\'Ange', xp: 25, gems: 20
        },
        {
          id: 'u9_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. IX : La toile de 8m×5m, Claude et Sandoz', xp: 25,
          questions: [
            {
              type: 'fill',
              prompt: 'Complète la célèbre métaphore biblique du narrateur au chapitre IX :',
              textBefore: '« Toujours en bataille avec le réel, et toujours vaincu, ',
              textAfter: ' ! »',
              ref: 'L\'Œuvre, chap. IX',
              choices: ['la lutte contre l\'Ange', 'la chute d\'Icare', 'le supplice de Tantale', 'la guerre de Troie'],
              answer: 'la lutte contre l\'Ange',
              explain: 'Allusion à Jacob luttant toute la nuit contre l\'Ange dans la Genèse (et au tableau célèbre de Delacroix à Saint-Sulpice) : créer est un **corps-à-corps sacré et épuisant** avec le réel.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle dérive esthétique s\'empare du grand tableau de la Cité (8m × 5m, hangar rue Tourlaque, chap. IX) ?',
              options: [
                'Claude peint un portrait réaliste de Sandoz',
                'Au milieu d\'un paysage parisien moderne, Claude introduit une barque de baigneuses où se dresse une femme nue rayonnante, irréelle — rompant avec le naturalisme vers le symbole halluciné',
                'Claude abandonne la couleur pour le noir et blanc',
                'Claude copie un tableau de Bongrand'
              ],
              answer: 1,
              explain: 'Point crucial ! En glissant du plein air moderne vers l\'allégorie délirante de la femme nue géante, Claude **trahit sa propre esthétique réaliste**.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque citation exacte du chapitre IX à son locuteur :',
              pairs: [
                ['« Il faut avoir du génie ou en crever ! »', 'Claude à Christine pendant la pose'],
                ['« Le travail a pris mon existence. »', 'Pierre Sandoz dans sa confession nocturne'],
                ['« Toujours en bataille avec le réel… la lutte contre l\'Ange ! »', 'Le narrateur (discours indirect libre)'],
                ['« Génie incomplet »', 'Mot cruel que Claude entend prononcer dans son dos']
              ],
              explain: 'Le chap. IX est le **chapitre le plus dense du roman en citations de concours** ! Retiens les 4 locuteurs sans erreur.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi l\'aveu de Sandoz au chap. IX (« le travail a pris mon existence ») interdit-il de voir en Sandoz un créateur facile et sans souffrance ?',
              options: [
                'Parce que Sandoz abandonne l\'écriture',
                'Parce qu\'il montre que même la création disciplinée et réussie dévore la vie et ressemble à un accouchement perpétuel et douloureux',
                'Parce que Sandoz échoue à publier ses livres',
                'Parce que Sandoz envie Fagerolles'
              ],
              answer: 1,
              explain: 'Nuance décisive en dissertation ! Sandoz souffre **autant** que Claude — la différence est qu\'il **transforme cette douleur en discipline vivable**.'
            }
          ]
        },
        {
          id: 'u9_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux erreurs sur les chapitres VI–IX', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui contient une erreur d\'attribution ou de faits sur chap. VI–IX :',
              lines: [
                'Au chapitre VII, Bongrand confie que la joie créatrice consiste à monter plutôt qu\'à être arrivé là-haut.',
                'Au chapitre VIII, la « paralysie de la volonté » empêche Claude d\'achever ce que son ébauche réussit.',
                'Au chapitre IX, Pierre Sandoz affirme joyeusement que l\'écriture est un loisir léger qui ne lui coûte aucun effort.',
                'Au chapitre IX, ruiné, Claude en arrive à vendre de petites toiles pour deux ou trois francs pièce.'
              ],
              answer: 2,
              explain: 'Exactement l\'inverse ! Sandoz avoue avec amertume au chap. IX : **« le travail a pris mon existence »**.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la formule « génie incomplet » (chap. IX) résume-t-elle toute l\'ambiguïté du destin de Claude ?',
              options: [
                'Elle signifie que Claude n\'a aucun talent',
                'Elle unit en deux mots la grandeur de sa vision novatrice (« génie ») et la fatalité de son impuissance d\'exécution (« incomplet »)',
                'Elle désigne uniquement le tableau inachevé',
                'Elle est inventée par Fagerolles pour l\'aider'
              ],
              answer: 1,
              explain: 'Oxymore tragique ! Ce n\'est pas l\'absence de don qui tue Claude, c\'est la **disproportion** entre sa vision et son pouvoir de réalisation.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« L\'artiste n\'est-il pas toujours en lutte contre le réel ? »',
              sample: 'L\'artiste n\'est-il pas toujours en lutte contre le réel ?',
              options: [10, 11, 12, 13],
              answer: 12,
              explain: '**12 mots** : L\' (1) artiste (2) n\' (3) est (4) il (5) pas (6) toujours (7) en (8) lutte (9) contre (10) le (11) réel (12).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 30 mots, commente la phrase de Bongrand (« la joie n\'était pas d\'être arrivé là-haut, mais de monter », chap. VII) pour un sujet sur succès et création.',
              sourceExcerpt: 'Bongrand, membre de l\'Institut, souffre du trac et de la peur de déchoir après son chef-d\'œuvre passé : seul l\'élan ascendant donne la joie.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: 'Bongrand / consécration / gloire', words: ['bongrand', 'gloire', 'consecration', 'succes', 'maitre', 'haut', 'institut'] },
                { concept: 'effort / mouvement / monter / angoisse', words: ['monter', 'effort', 'elan', 'angoisse', 'declin', 'trac', 'mouvement'] }
              ],
              modelAnswer: 'Par Bongrand, maître consacré redoutant le déclin (chap. VII), Zola montre que la joie créatrice réside dans l\'élan ascendant (« monter ») plutôt que dans la gloire figée.',
              explain: 'Remarquable ! Cet exemple nuance à merveille tout sujet sur l\'échec, la gloire ou la joie de créer.'
            }
          ]
        },
        {
          id: 'u9_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : l\'Impuissance face à Platon et Woolf', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Comment la ruine progressive de Claude au chapitre IX (capital épuisé, toiles vendues 2 ou 3 francs) dialogue-t-elle avec Virginia Woolf ?',
              options: [
                'Elle dément Woolf car Claude était pauvre mais heureux',
                'Elle confirme la thèse matérialiste d\'Un lieu à soi : la précarité économique brise la sérénité, nourrit l\'angoisse et écrase la création comme la vie familiale',
                'Elle montre que l\'argent est toujours nuisible',
                'Woolf cite Claude Lantier'
              ],
              answer: 1,
              explain: 'Nuance fine : certes Claude portait déjà sa fêlure avant d\'être ruiné, mais la misère matérielle aggrave impitoyablement sa chute — confirmant le poids du socle économique !'
            },
            {
              type: 'pairs',
              prompt: 'Compare 4 causes d\'échec créateur à travers le corpus :',
              pairs: [
                ['Claude (L\'Œuvre, VIII–IX)', 'Fêlure héréditaire, démesure d\'absolu et paralysie de la volonté'],
                ['Judith Shakespeare (Un lieu à soi, III)', 'Obstacles purement sociaux, éducatifs et matériels'],
                ['Poète hors de son genre (Ion, 534c)', 'Absence de la Muse dans un autre registre (pas de technè)'],
                ['Dubuche (L\'Œuvre, VI, XI)', 'Conformisme académique et renoncement bourgeois pour la fortune']
              ],
              explain: 'Quelle richesse d\'analyse ! Quatre causes distinctes d\'échec (biologique, sociale, métaphysique, morale) prêtes pour la dissertation.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle opposition éclaire le mieux la différence entre le doute de Bongrand (VII) et la suffisance d\'Ion (530c, 541b) ?',
              options: [
                'Le vrai créateur (Bongrand) doute toujours de son métier ; le faux savant (Ion) ne doute jamais de lui-même',
                'Bongrand et Ion sont tous deux vaniteux',
                'Ion doute beaucoup plus que Bongrand',
                'Bongrand ignore tout de la peinture'
              ],
              answer: 0,
              explain: 'Paradoxe d\'or pour un sujet sur le doute : **seul le vrai créateur connaît le trac ; l\'imposteur ignore le doute**.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la dialectique sur le travail entre Claude et Sandoz au chap. IX :',
              answer: ['Là où Claude exige le miracle du génie', 'au risque d\'en crever,', 'Sandoz confesse que le travail dévore sa vie', 'mais y trouve la seule voie humaine vers l\'œuvre.'],
              distractors: ['et abandonne définitivement le roman.'],
              explain: 'Cette opposition Claude/Sandoz au sein du même chapitre IX est une charpente de paragraphe irrésistible !'
            }
          ]
        },
        {
          id: 'u9_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 9', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Où Claude installe-t-il sa toile géante de 8m × 5m de la pointe de la Cité (chap. IX) ?',
              options: ['Quai de Bourbon', 'Dans un hangar rue Tourlaque, à Montmartre', 'À Bennecourt', 'Dans l\'atelier de Bongrand'],
              answer: 1,
              explain: 'Hangar **rue Tourlaque** à Montmartre — espace glacial et démesuré à l\'image de sa folie !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète l\'ultimatum tragique de Claude à Christine (chap. IX) :',
              textBefore: '« Il faut avoir du génie ou ',
              textAfter: ' ! »',
              ref: 'L\'Œuvre, chap. IX',
              choices: ['en crever', 'travailler', 'copier', 'se marier'],
              answer: 'en crever',
              explain: 'L\'un des plus célèbres affrontements du corpus : « avoir du génie ou en crever » (Claude) vs « Allons travailler » (Sandoz).'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Relie chaque chapitre (VI à IX) à son tournant majeur :',
              pairs: [
                ['Chapitre VI', 'Bennecourt, naissance de Jacques, défense du mariage par Sandoz'],
                ['Chapitre VII', 'Aveu de Bongrand (« la joie de monter »), satire de Fagerolles et Naudet'],
                ['Chapitre VIII', 'Trois refus au Salon, paralysie de la volonté, vision du pont des Saints-Pères'],
                ['Chapitre IX', 'Toile de la Cité, lutte contre l\'Ange, confession de Sandoz, mort de Jacques']
              ],
              explain: 'Chronologie au millimètre !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la phrase inexacte :',
              lines: [
                'Au chapitre VI, Christine renonce à l\'héritage possible de Mme Vanzade pour suivre Claude à Bennecourt.',
                'Au chapitre VII, le marchand Naudet spécule sur la peinture comme à la Bourse.',
                'Au chapitre VIII, le mariage de Claude et Christine ramène immédiatement la paix et la fécondité dans le couple.',
                'Au chapitre IX, le tableau de la Cité dérive vers une femme nue symbolique qui devient la rivale de Christine.'
              ],
              answer: 2,
              explain: 'Au contraire, le soir même de leur mariage civil (chap. VIII), ils se sentent étrangers l\'un à l\'autre !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 10 — ZOLA, L'ŒUVRE III (CHAP. IX–XII) : ENFANT MORT & DÉNOUEMENT
    // =========================================================================
    {
      id: 'u10',
      num: 10,
      section: 3,
      sectionTitle: 'Section 3 · Émile Zola : L\'Œuvre (1886)',
      title: 'L\'Enfant mort, la Dislocation et « Allons travailler »',
      subtitle: 'Chapitres IX à XII : le sacrifice de Jacques, la charité de Fagerolles, le suicide et le cimetière.',
      color: '#FF4B4B',
      colorDark: '#EA2B2B',
      chapterId: 'ch4',
      nodes: [
        {
          id: 'u10_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Chap. IX–X : L\'Enfant mort et l\'humiliation du Salon', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'À la fin du chapitre IX, comment réagit Claude lorsque son fils Jacques (12 ans) meurt ?',
              options: [
                'Il brise ses pinceaux pour toujours',
                'Après un bref chagrin, son regard de peintre l\'emporte sur son regard de père : il sèche ses larmes et peint aussitôt le cadavre de son enfant',
                'Il quitte Paris avec Christine',
                'Il appelle Fagerolles pour peindre Jacques'
              ],
              answer: 1,
              explain: 'Scène terrible et inoubliable sur **l\'art contre la vie** : la monstruosité esthétique transforme jusqu\'à la mort de l\'enfant en sujet pictural (*L\'Enfant mort*).'
            },
            {
              type: 'mcq',
              prompt: 'Comment *L\'Enfant mort* parvient-il à entrer au Salon au chapitre X ?',
              options: [
                'Par un triomphe unanime du jury',
                'Les jurés ricanent ; seuls Bongrand et Fagerolles votent pour, et Fagerolles le fait admettre par sa « charité » (droit d\'un juré d\'imposer une toile sans examen)',
                'Grâce à l\'argent de Sandoz',
                'Le tableau n\'est jamais exposé'
              ],
              answer: 1,
              explain: 'Humiliation suprême ! Accroché tout en haut d\'une salle, *L\'Enfant mort* ne reçoit même plus de huées — seulement l\'indifférence, alors que *Le Déjeuner* de Fagerolles triomphe !'
            },
            {
              type: 'fill',
              prompt: 'Complète la réplique amère de Claude à Sandoz au Salon (chap. X), quand Sandoz lui montre que tous les jeunes peintres imitent sa lumière :',
              textBefore: '« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas ',
              textAfter: ' ? »',
              ref: 'L\'Œuvre, chap. X',
              choices: ['fait moi-même', 'vendu cher', 'marié', 'fait élire au jury'],
              answer: 'fait moi-même',
              explain: 'Tragédie du **précurseur** ! Avoir lancé une révolution esthétique ne console pas celui qui échoue à achever sa propre œuvre.'
            },
            {
              type: 'mcq',
              prompt: 'Que révèle le sort du tableau *L\'Enterrement au village* de Bongrand au même Salon (chap. X) ?',
              options: [
                'Il remporte le grand prix',
                'Il laisse le public totalement indifférent — confirmant l\'angoisse du déclin que Bongrand confessait au chap. VII',
                'Il provoque une émeute',
                'Il est brûlé par le jury'
              ],
              answer: 1,
              explain: 'Zola multiplie les miroirs tragiques : au chap. X, seuls triomphent les habiles (Fagerolles) ; le précurseur (Claude) comme le maître intègre (Bongrand) sont ignorés.'
            }
          ]
        },
        {
          id: 'u10_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Chap. XI : La dislocation de la bande et la postérité', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque ancien compagnon à son triste bilan au chapitre XI :',
              pairs: [
                ['Chaîne', 'Tient une baraque de foire où pendent ses trois croûtes'],
                ['Dubuche', 'Chassé des affaires par son beau-père, soigne ses enfants chétifs et avoue avoir raté sa vie'],
                ['Bennecourt', 'Paysage détruit : un pont a remplacé le bac, le bois d\'amour a été abattu'],
                ['Le dîner rue de Londres', 'Les anciens amis se déchirent et accusent Claude de les avoir compromis']
              ],
              explain: 'Le chap. XI dresse le bilan crépusculaire d\'une génération entière : la solidarité de jeunesse s\'est dissoute dans l\'aigreur et la rivalité.'
            },
            {
              type: 'mcq',
              prompt: 'Au chapitre XI, lorsque Sandoz doute de la « justice de la postérité », que répond Claude avec un nihilisme glacé ?',
              options: [
                'Que ses tableaux seront au Louvre dans cent ans',
                'Que toutes les œuvres n\'ajouteront rien à la poussière de la terre',
                'Que Dieu jugera les artistes',
                'Que Fagerolles sera vite oublié'
              ],
              answer: 1,
              explain: 'Formule saisissante pour tout sujet sur **création, temps et oubli** : le doute métaphysique atteint même Sandoz, et bascule chez Claude en vertige du néant.'
            },
            {
              type: 'mcq',
              prompt: 'À la fin du chapitre XI, contre quelle tentation Claude lutte-t-il pendant une heure sur le pont des Saints-Pères ?',
              options: [
                'Celle de poignarder Fagerolles',
                'L\'appel de la Seine (se jeter dans le fleuve pour en finir)',
                'Celle de fuir à Plassans',
                'Celle de retourner aux Beaux-Arts'
              ],
              answer: 1,
              explain: 'Symétrie tragique du pont des Saints-Pères : lieu de l\'illumination artistique (chap. VIII) → lieu de la tentation suicidaire (chap. XI).'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la descente aux enfers de Claude entre les chapitres IX et XII :',
              answer: [
                'Mort de Jacques peint sur son lit (IX)',
                'Humiliation de la charité de Fagerolles au Salon (X)',
                'Reniement par la bande rue de Londres et appel de la Seine (XI)',
                'Suicide devant la femme-idole et enterrement à Saint-Ouen (XII)'
              ],
              distractors: ['Triomphe tardif à l\'Institut'],
              explain: 'Crescendo implacable digne d\'une tragédie antique !'
            }
          ]
        },
        {
          id: 'u10_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Saint-Ouen', xp: 25, gems: 20
        },
        {
          id: 'u10_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. XII : L\'idole, le suicide et « Allons travailler »', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Dans quel état délirant Christine surprend-elle Claude sur son échelle au début du chapitre XII ?',
              options: [
                'Il dort paisiblement',
                'Il peint la femme nue de la Cité comme une idole religieuse couverte de pierreries et d\'or',
                'Il détruit toutes ses toiles',
                'Il peint un portrait de Sandoz'
              ],
              answer: 1,
              explain: 'Dernier stade de la folie : la peinture réaliste s\'est changée en **culte idolâtre** d\'une femme chimérique qui a tué la vraie vie.'
            },
            {
              type: 'fill',
              prompt: 'Complète la question déchirante que Claude pose au chapitre XII, épouvanté par son tableau :',
              textBefore: '« Est-ce donc ',
              textAfter: ' de créer ? »',
              ref: 'L\'Œuvre, chap. XII',
              choices: ['impossible', 'inutile', 'interdit', 'facile'],
              answer: 'impossible',
              explain: 'Question matricielle de tout le roman — et formule magistrale pour lancer une problématique de dissertation !'
            },
            {
              type: 'mcq',
              prompt: 'Que se passe-t-il après la dernière nuit d\'amour où Christine arrache à Claude le reniement de la peinture (chap. XII) ?',
              options: [
                'Ils partent vivre ensemble à la campagne',
                'À l\'aube, Claude retourne vers sa toile et se pend à la grande échelle face à la femme peinte qui reste seule debout ; Sandoz brûlera la toile',
                'Claude peint un chef-d\'œuvre apaisé',
                'Christine se pend à sa place'
              ],
              answer: 1,
              explain: 'Inversion tragique du **mythe de Pygmalion** : la créature peinte triomphe debout sur le cadavre de son créateur ! Christine est emmenée à l\'hôpital Lariboisière.'
            },
            {
              type: 'fill',
              prompt: 'Complète les deux derniers mots du roman, prononcés par Sandoz devant Bongrand au cimetière de Saint-Ouen :',
              textBefore: '« ',
              textAfter: ' »',
              ref: 'L\'Œuvre, chap. XII (clausule)',
              choices: ['Allons travailler.', 'Allons prier.', 'Tout est fini.', 'Vive le génie !'],
              answer: 'Allons travailler.',
              explain: 'Clausule légendaire du roman ! Contre la folie romantique et le désespoir du néant, Sandoz/Zola choisit l\'**éthique obstinée du travail**.'
            }
          ]
        },
        {
          id: 'u10_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges d\'interprétation sur le dénouement de Zola', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase contenant un contresens sur le chapitre XII de L\'Œuvre :',
              lines: [
                'Claude se pend à la grande échelle de son atelier face à sa toile inachevée.',
                'Après la mort de Claude, Sandoz brûle la grande toile de la Cité.',
                'Au cimetière de Saint-Ouen, Sandoz affirme que Claude était un peintre sans talent qui n\'avait apporté aucune idée neuve.',
                'Le roman se clôt sur la formule sobre de Sandoz à Bongrand : « Allons travailler. »'
              ],
              answer: 2,
              explain: 'Nuance capitale ! Sandoz rend hommage au génie précurseur de Claude : il dit précisément que Claude **« n\'a pas été l\'homme de la formule qu\'il apportait »** (il avait l\'idée neuve, mais pas la force de l\'accomplir).'
            },
            {
              type: 'mcq',
              prompt: 'Comment faut-il interpréter le « Allons travailler. » final de Sandoz (chap. XII) ?',
              options: [
                'Comme un optimisme naïf et joyeux',
                'Comme une réponse stoïque, lucide et presque désespérée : même si la postérité est incertaine et si le travail dévore la vie, agir et travailler reste la seule dignité humaine',
                'Comme une conversion à l\'académisme de Fagerolles',
                'Comme un renoncement à la littérature'
              ],
              answer: 1,
              explain: 'Interprétation de niveau X-ENS ! « Allons travailler » n\'est pas un slogan joyeux ; c\'est un **courage résigné et obstiné** face au néant du cimetière.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Claude s\'est-il détruit face à son chef-d\'œuvre inachevé ? »',
              sample: 'Claude s\'est-il détruit face à son chef-d\'œuvre inachevé ?',
              options: [10, 11, 12, 13],
              answer: 12,
              explain: '**12 mots** : Claude (1) s\' (2) est (3) il (4) détruit (5) face (6) à (7) son (8) chef (9) d\' (10) œuvre (11) inachevé (12) ! Retiens bien : **chef-d\'œuvre = 3 mots** !'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 32 mots, explique comment la mort de Claude devant la femme peinte (chap. XII) inverse le mythe de Pygmalion.',
              sourceExcerpt: 'Pygmalion donne vie à sa statue et l\'épouse ; Claude meurt pendu devant la femme peinte qui reste seule debout et triomphante.',
              minWords: 12,
              maxWords: 32,
              requiredGroups: [
                { concept: 'Pygmalion / statue / vie', words: ['pygmalion', 'statue', 'mythe', 'inverse', 'renverse'] },
                { concept: 'Claude / toile / mort / triomphe', words: ['claude', 'toile', 'femme', 'pend', 'mort', 'detrui', 'idole', 'devore'] }
              ],
              modelAnswer: 'En se pendant face à la femme peinte qui reste seule debout (chap. XII), Claude inverse tragiquement le mythe de Pygmalion : l\'idole créée dévore et tue son créateur.',
              explain: 'Image mythologique lumineuse, concise et imparable en dissertation !'
            }
          ]
        },
        {
          id: 'u10_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : Deux suicides (Claude vs Judith Shakespeare)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle comparaison majeure oppose le suicide de Claude Lantier (L\'Œuvre, XII) et celui de Judith Shakespeare (Un lieu à soi, III) ?',
              options: [
                'Tous deux se suicident par manque d\'argent uniquement',
                'Claude se tue au terme d\'une lutte intérieure névrotique contre un absolu esthétique inatteignable, tandis que Judith se tue écrasée par des entraves sociales et patriarcales qui lui interdisent même d\'entrer en scène',
                'Judith se tue après un échec au Salon de Londres',
                'Aucun des deux n\'avait de talent'
              ],
              answer: 1,
              explain: 'Confrontation de niveau 19/20 ! Deux suicides de créateurs, deux lectures radicalement différentes des arcanes : **tragédie psychologique/héréditaire** (Zola) vs **crime socio-historique** (Woolf).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque figure finale des 3 œuvres à son message ultime sur la création :',
              pairs: [
                ['Sandoz : « Allons travailler. » (L\'Œuvre, XII)', 'Réponse humaine obstinée face au néant et à l\'échec'],
                ['Woolf : appel aux étudiantes pour Judith (Un lieu à soi, VI)', 'Travail collectif présent pour rendre possible la création future'],
                ['Socrate : porte ouverte en prose (République X, 607d)', 'Exigence d\'une justification rationnelle de l\'utilité de l\'art'],
                ['Socrate : Ion couronné « homme divin » (Ion, 542b)', 'Démystification ironique du faux savoir inspiré']
              ],
              explain: 'Les quatre clausules du corpus mises en regard — une conclusion de dissertation déjà prête !'
            },
            {
              type: 'mcq',
              prompt: 'Dans L\'Œuvre, que symbolise le geste de Sandoz qui brûle la grande toile inachevée de Claude après sa mort (chap. XII) ?',
              options: [
                'La jalousie de Sandoz envers Claude',
                'La destruction d\'une idole mortifère qui a tué son ami et risquerait d\'exposer sa folie aux ricanements du public',
                'Un accident de bougie',
                'Une exigence du jury du Salon'
              ],
              answer: 1,
              explain: 'Geste de pitié lucide : détruire l\'idole stérile pour défendre la mémoire de l\'ami et choisir la vie/le travail.'
            },
            {
              type: 'fill',
              prompt: 'Complète le diagnostic final de Sandoz sur son ami au cimetière (chap. XII) :',
              textBefore: 'Claude « n\'a pas été l\'homme de la ',
              textAfter: ' qu\'il apportait ».',
              ref: 'L\'Œuvre, chap. XII',
              choices: ['formule', 'fortune', 'mode', 'famille'],
              answer: 'formule',
              explain: 'Magnifique résumé de la tragédie du précurseur : Claude portait la formule picturale de l\'avenir (la lumière moderne) sans avoir la constitution pour l\'accomplir.'
            }
          ]
        },
        {
          id: 'u10_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 10', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle œuvre Claude expose-t-il au Salon grâce à la « charité » humiliante de Fagerolles (chap. X) ?',
              options: ['Plein air', 'L\'Enfant mort (tableau de son fils Jacques)', 'La grande toile de la Cité', 'La Noce au village'],
              answer: 1,
              explain: '*L\'Enfant mort*, peint sur le cadavre de Jacques (chap. IX) et accroché en haut d\'une salle dans l\'indifférence (chap. X).'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète l\'interrogation de Claude au chapitre XII :',
              textBefore: '« Est-ce donc ',
              textAfter: ' de créer ? »',
              choices: ['impossible', 'facile', 'divin', 'utile'],
              answer: 'impossible',
              explain: 'Dernier cri d\'effroi du créateur vaincu par son absolu.'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Relie chaque citation finale (chap. X–XII) à son sens :',
              pairs: [
                ['« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? »', 'Amertume du précurseur imité mais inaccompli (X)'],
                ['« Est-ce donc impossible de créer ? »', 'Vertige de l\'impuissance absolue avant le suicide (XII)'],
                ['« Il n\'a pas été l\'homme de la formule qu\'il apportait »', 'Hommage lucide de Sandoz au précurseur brisé (XII)'],
                ['« Allons travailler. »', 'Éthique stoïque et persévérante qui clôt le roman (XII)']
              ],
              explain: 'Unité 10 maîtrisée de bout en bout !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Trouve l\'unique erreur factuelle :',
              lines: [
                'Au chapitre IX, Claude peint le cadavre de son fils Jacques peu après sa mort.',
                'Au chapitre X, Le Déjeuner de Fagerolles, version adoucie de Plein air, triomphe au Salon.',
                'Au chapitre XI, les anciens camarades réunis rue de Londres célèbrent fidèlement le génie de Claude.',
                'Au chapitre XII, Christine est transportée à l\'hôpital Lariboisière et Claude est enterré au cimetière de Saint-Ouen.'
              ],
              answer: 2,
              explain: 'Au dîner de la rue de Londres (chap. XI), les anciens amis **se déchirent et renient Claude** en l\'accusant de les avoir compromis !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 11 — NATURALISME, GALERIE DES 12 PERSONNAGES & SYNTHÈSE ZOLA
    // =========================================================================
    {
      id: 'u11',
      num: 11,
      section: 3,
      sectionTitle: 'Section 3 · Émile Zola : L\'Œuvre (1886)',
      title: 'Synthèse Zola : Naturalisme, Personnages & Citations',
      subtitle: 'Maîtriser les 12 figures du roman, la poétique naturaliste, le discours indirect libre et les pièges du jury.',
      color: '#D97706',
      colorDark: '#B45309',
      chapterId: 'ch4',
      nodes: [
        {
          id: 'u11_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'La galerie complète des 12 figures de L\'Œuvre', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque personnage secondaire clé à son archétype créateur :',
              pairs: [
                ['Bongrand', 'Le maître consacré mais inquiet qui sent son talent décliner'],
                ['Fagerolles', 'Le succès opportuniste par l\'imitation édulcorée'],
                ['Dubuche', 'Le métier académique docile, puis le renoncement bourgeois'],
                ['Sandoz', 'Le travail obstiné, méthodique et fécond (double de Zola)']
              ],
              explain: 'Quatre contrepoints essentiels autour de Claude pour ne jamais réduire *L\'Œuvre* au seul destin du peintre maudit !'
            },
            {
              type: 'pairs',
              prompt: 'Associe ces quatre autres personnages de L\'Œuvre à leur fonction symbolique :',
              pairs: [
                ['Mahoudeau', 'Sculpteur rêvant du colossal mais produisant de la grâce malgré lui'],
                ['Gagnière', 'Paysagiste paralysé par la théorie abstraite et la musique'],
                ['Chaîne', 'Ancien berger naïf, dépourvu de don, finissant en baraque de foire'],
                ['Jory', 'Journaliste et critique d\'art vénal qui suit la mode']
              ],
              explain: 'Savoir citer Mahoudeau, Gagnière, Chaîne ou Jory à bon escient impressionne immédiatement un correcteur CPGE !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle opposition sociologique incarne le duo **père Malgras** vs **Naudet** ?',
              options: [
                'Deux professeurs des Beaux-Arts',
                'Le passage du marché traditionnel d\'amateur éclairé (Malgras) à la spéculation financière capitaliste qui cote les tableaux comme des actions en Bourse (Naudet)',
                'Deux critiques littéraires',
                'Deux peintres impressionnistes'
              ],
              answer: 1,
              explain: 'Analyse sociologique d\'une modernité brûlante (chap. VII) : Naudet crée artificiellement des cotes pour enrichir les spéculateurs.'
            },
            {
              type: 'mcq',
              prompt: 'Quel rôle joue **Christine Hallegrain** dans la dramaturgie des arcanes de la création ?',
              options: [
                'Elle est l\'ennemie jalouse de toute beauté',
                'Elle incarne la vie charnelle et l\'amour réel, d\'abord muse puis sacrifiée dans une lutte déchirante contre sa propre image peinte',
                'Elle encourage Claude à peindre Jacques mort',
                'Elle épouse Fagerolles à la fin du roman'
              ],
              answer: 1,
              explain: 'La rivalité entre Christine (la femme vivante) et la femme de la Cité (la femme de couleurs) donne une chair bouleversante au conflit Art / Vie.'
            }
          ]
        },
        {
          id: 'u11_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Naturalisme, Hérédité & Discours indirect libre', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Comment Zola désenchante-t-il le mythe romantique du génie inspiré grâce au naturalisme ?',
              options: [
                'En affirmant que le génie est envoyé par les Muses grecques',
                'En liant le génie et l\'impuissance de Claude à une causalité physiologique et héréditaire : la « fêlure » nerveuse transmise par les Macquart (Adélaïde Fouque)',
                'En disant que tout le monde a le même génie',
                'En supprimant toute psychologie dans le roman'
              ],
              answer: 1,
              explain: 'Renversement naturaliste : ce que le romantisme divinisait comme grâce sublime, Zola l\'analyse aussi comme **déséquilibre nerveux héréditaire**.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la question du **discours indirect libre** est-elle un piège majeur en dissertation sur L\'Œuvre ?',
              options: [
                'Parce que Zola n\'emploie jamais de dialogues',
                'Parce que de nombreuses formules célèbres (« la lutte contre l\'Ange ! », « paralysie de la volonté ») épousent la conscience fiévreuse de Claude via la voix du narrateur : il ne faut pas les attribuer naïvement à la doctrine de Zola',
                'Parce que le roman est écrit à la première personne',
                'Parce que Sandoz est le narrateur du roman'
              ],
              answer: 1,
              explain: 'Réflexe stylistique de Major : écris toujours « le narrateur épousant la pensée de Claude », « au discours indirect libre », ou « Zola prête à Claude… ».'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre définition zolienne de l\'œuvre d\'art (qui nuance un réalisme plat) :',
              textBefore: 'Une œuvre d\'art est un coin de la création vu à travers un ',
              textAfter: '.',
              choices: ['tempérament', 'miroir neutre', 'calcul mathématique', 'décret officiel'],
              answer: 'tempérament',
              explain: 'Formule célèbre de Zola (*Mes Haines*, 1866) qui éclaire toute la tension de *L\'Œuvre* : ni copie morte en miroir, ni délire coupé du réel — mais **rencontre entre la nature et un tempérament**.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle grande ambiguïté traverse tout L\'Œuvre quant aux causes de l\'échec de Claude ?',
              options: [
                'Zola ne donne aucune explication',
                'Zola superpose trois explications qui ne s\'excluent pas : déterminisme biologique (fêlure), drame esthétique du précurseur incomplet, et hostilité d\'un milieu institutionnel/marchand',
                'Zola accuse uniquement Christine',
                'Zola accuse uniquement le manque d\'argent'
              ],
              answer: 1,
              explain: 'Cette **pluricausalité** fait toute la densité romanesque de *L\'Œuvre* — exploite-la pour nourrir tes trois parties !'
            }
          ]
        },
        {
          id: 'u11_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Naturalisme', xp: 25, gems: 20
        },
        {
          id: 'u11_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Les 9 citations d\'élite de L\'Œuvre', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque citation exacte de L\'Œuvre à son numéro de chapitre :',
              pairs: [
                ['« j\'égorgerais père et mère » (Claude)', 'Chapitre I'],
                ['« faire des hommes, la seule façon d\'être Dieu » (Claude)', 'Chapitre III'],
                ['« la joie n\'était pas d\'être arrivé là-haut, mais de monter » (Bongrand)', 'Chapitre VII'],
                ['« une véritable paralysie de la volonté » (Narrateur)', 'Chapitre VIII']
              ],
              explain: 'Chapitres I, III, VII, VIII : quatre jalons chronologiques exacts !'
            },
            {
              type: 'pairs',
              prompt: 'Associe ces 4 citations décisives des chapitres IX à XII à leur axe thématique :',
              pairs: [
                ['« Toujours en bataille avec le réel… la lutte contre l\'Ange ! » (IX)', 'L\'œuvre impossible et l\'affrontement avec le réel'],
                ['« le travail a pris mon existence » (IX, Sandoz)', 'Le labeur créateur dévorant même chez celui qui réussit'],
                ['« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? » (X)', 'Amertume du précurseur pillé'],
                ['« Allons travailler. » (XII, Sandoz)', 'Persévérance stoïque contre le désespoir']
              ],
              explain: 'Huit citations authentiques vérifiées sur le texte de 1886, prêtes à faire mouche !'
            },
            {
              type: 'order',
              prompt: 'Reconstitue cette phrase AEIC exemplaire analysant « la lutte contre l\'Ange » (chap. IX) :',
              answer: [
                'Dans L\'Œuvre (chap. IX), le narrateur compare',
                'l\'acharnement de Claude à « la lutte contre l\'Ange » :',
                'cette allusion biblique à Jacob transforme la peinture',
                'en affrontement sacré et toujours perdu avec le réel.'
              ],
              distractors: ['ce qui prouve que Claude réussit finalement son tableau.'],
              explain: 'Commenter **l\'allusion biblique à Jacob** en 10 mots montre immédiatement au jury un haut degré d\'analyse micro-textuelle.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle orthographe exacte faut-il TOUJOURS respecter pour le titre du roman de Zola ?',
              options: ['L\'oeuvre (sans majuscule ni ligature)', 'L\'Œuvre (avec Œ majuscule soudé et titre souligné sur copie manuscrite)', 'L\'Oeuvres', 'Les Œuvres'],
              answer: 1,
              explain: 'Détail de finition qui compte : **L\'Œuvre** (majuscule à *Œuvre* après l\'article élidé, ligature `Œ`, souligné à la main).'
            }
          ]
        },
        {
          id: 'u11_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux contresens de copies sur Zola', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase fautive dans cet extrait de dissertation sur L\'Œuvre :',
              lines: [
                'Dans L\'Œuvre, Zola oppose la folie d\'absolu de Claude Lantier à la discipline obstinée de Pierre Sandoz.',
                'Zola fait lui-même sienne la devise de Claude : « Il faut avoir du génie ou en crever ! »',
                'À travers Bongrand, le roman montre que la consécration à l\'Institut ne supprime pas l\'angoisse créatrice.',
                'La figure de Fagerolles dénonce le succès commercial obtenu en édulcorant les innovations d\'autrui.'
              ],
              answer: 1,
              explain: 'Contresens classique ! Zola ne valide PAS la devise suicidaire de Claude : il lui oppose le destin et la clausule de **Sandoz** (« Allons travailler. »).'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la seconde erreur dans cette copie d\'élève :',
              lines: [
                'La mort de Jacques au chapitre IX donne lieu à un épisode glaçant où Claude peint son enfant mort.',
                'Au chapitre X, L\'Enfant mort est admis au Salon par la « charité » de Fagerolles.',
                'Dans L\'Œuvre, Claude Lantier finit par devenir riche grâce au marchand Naudet mais meurt d\'ennui.',
                'Avant de se pendre devant sa toile au chapitre XII, Claude demande : « Est-ce donc impossible de créer ? »'
              ],
              answer: 2,
              explain: 'C\'est **Fagerolles** qui s\'enrichit grâce à Naudet ! Claude, lui, s\'enfonce dans la misère en vendant des toiles 2 ou 3 francs.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Sandoz oppose-t-il au génie incomplet l\'acharnement quotidien du travail ? »',
              sample: 'Sandoz oppose-t-il au génie incomplet l\'acharnement quotidien du travail ?',
              options: [10, 11, 12, 13],
              answer: 11,
              explain: '**11 mots** : Sandoz (1) oppose (2) [-t- = 0] il (3) au (4) génie (5) incomplet (6) l\' (7) acharnement (8) quotidien (9) du (10) travail (11).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 14 à 34 mots, oppose Claude Lantier et Pierre Sandoz à l\'aide de leurs deux formules phares (« génie ou en crever » / « Allons travailler »).',
              sourceExcerpt: 'Claude (chap. IX) : « Il faut avoir du génie ou en crever ! » vs Sandoz (chap. XII) : « Allons travailler. »',
              minWords: 14,
              maxWords: 34,
              requiredGroups: [
                { concept: 'Claude / génie / absolu / mort', words: ['claude', 'genie', 'crever', 'absolu', 'suicide', 'mort'] },
                { concept: 'Sandoz / travail / persévérance', words: ['sandoz', 'travailler', 'travail', 'labeur', 'persever', 'obstin', 'quotidien'] }
              ],
              modelAnswer: 'À l\'ultimatum mortifère de Claude (« Il faut avoir du génie ou en crever ! », IX), Zola oppose la sagesse stoïque de Sandoz qui répond au néant par l\'obstination quotidienne (« Allons travailler. », XII).',
              explain: 'Phrase de structure d\'une efficacité redoutable !'
            }
          ]
        },
        {
          id: 'u11_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Zola dans le trio : ponts vers Platon & Woolf', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque axe de L\'Œuvre à sa confrontation la plus féconde avec Platon ou Woolf :',
              pairs: [
                ['L\'atelier et la sueur de Sandoz', 'Contre la légèreté sans effort du poète inspiré (Ion, 534b)'],
                ['La rivalité Christine / femme peinte', 'Contre « la fiction attachée à la vie » (Woolf, III) : ici l\'art tue la vie'],
                ['Fagerolles et Naudet', 'Actualisation capitaliste de l\'imitateur flatteur de la foule (Rép. X, 602b)'],
                ['L\'échec héréditaire de Claude', 'À confronter à l\'échec social de Judith Shakespeare (Woolf, III)']
              ],
              explain: 'Quatre confrontations transversales prêtes à l\'emploi pour n\'importe quel sujet !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la célèbre phrase de Friedrich Nietzsche (*Humain, trop humain*, § 155) sur le culte paresseux du génie éclaire-t-elle L\'Œuvre ?',
              options: [
                'Parce que Nietzsche soutient que le génie est purement divin',
                'Parce que Nietzsche montre que l\'on divinise le génie pour ne pas voir le travail acharné et les esquisses ratées dans l\'atelier — ce que Zola met précisément sous nos yeux',
                'Parce que Nietzsche est un personnage du roman',
                'Parce que Nietzsche condamne le travail'
              ],
              answer: 1,
              explain: 'Prolongement philosophique de premier ordre pour X-ENS !'
            },
            {
              type: 'mcq',
              prompt: 'En quoi la position de Zola sur les femmes dans L\'Œuvre contraste-t-elle vivement avec Un lieu à soi de Woolf ?',
              options: [
                'Dans L\'Œuvre, les femmes sont modèles (Christine), épouses soutenantes (Mme Sandoz), courtisanes (Irma) ou héritières (Régine) — aucune n\'est artiste créatrice, illustrant en creux l\'exclusion analysée par Woolf !',
                'Christine devient peintre plus célèbre que Claude',
                'Zola écrit un manifeste féministe sur Oxbridge',
                'Il n\'y a aucun personnage féminin chez Zola'
              ],
              answer: 0,
              explain: 'Observation de niveau 19/20 ! Le roman de Zola **illustre involontairement le diagnostic de Woolf** : dans tout cet univers d\'artistes du XIXe siècle, pas une seule femme n\'a d\'atelier à soi !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette synthèse sur l\'apport unique de Zola au programme :',
              textBefore: 'Entre le procès métaphysique de Platon et l\'enquête sociologique de Woolf, Zola ouvre les portes de l\'',
              textAfter: ' pour montrer la création comme un combat corporel, douloureux et incertain.',
              choices: ['atelier', 'bibliothèque', 'cité idéale', 'cathédrale'],
              answer: 'atelier',
              explain: 'Trois espaces emblématiques du corpus : **l\'agora / cité** (Platon), **l\'atelier** (Zola), **la chambre / bibliothèque** (Woolf) !'
            }
          ]
        },
        {
          id: 'u11_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Section 3 (Zola Complet)', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS ZOLA — Associe chaque personnage à son destin exact :',
              pairs: [
                ['Claude Lantier', 'Se pend devant la femme peinte inachevée (chap. XII)'],
                ['Pierre Sandoz', 'Accomplit son cycle romanesque et conclut : « Allons travailler. »'],
                ['Henri Fagerolles', 'Triomphe au Salon avec Le Déjeuner et humilie Claude par sa charité'],
                ['Bongrand', 'Connaît l\'indifférence devant L\'Enterrement au village mais reste fidèle à Claude']
              ],
              explain: 'Les quatre destins majeurs de *L\'Œuvre* sont maîtrisés à 100 % !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS ZOLA — Quelle est la source historique de la querelle esthétique du Salon des Refusés dans L\'Œuvre ?',
              options: [
                'Le Salon de 1789 et Jacques-Louis David',
                'Le Salon des Refusés créé par Napoléon III en 1863 et Le Déjeuner sur l\'herbe de Manet (mêlé aux traits de Cézanne)',
                'L\'exposition cubiste de Picasso en 1907',
                'La fondation de la Hogarth Press en 1917'
              ],
              answer: 1,
              explain: 'Ancrage historique exact qui enrichit brillamment tes introductions et transitions !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS ZOLA — Clique sur l\'unique affirmation inexacte :',
              lines: [
                'Claude Lantier est le fils aîné de Gervaise Macquart et porte la « fêlure » héréditaire des Rougon-Macquart.',
                'Christine pose nue au chapitre IV pour empêcher d\'autres modèles de prêter leur corps à son visage peint.',
                'Pierre Sandoz soutient au chapitre VI que le mariage est incompatible avec une grande œuvre littéraire.',
                'Dans L\'Œuvre, aucune femme n\'exerce le métier d\'artiste créatrice, ce qui fait écho en creux au diagnostic de Virginia Woolf.'
              ],
              answer: 2,
              explain: 'Au chapitre VI, Sandoz défend **au contraire** le mariage comme condition d\'un travail réglé et fécond !'
            },
            {
              type: 'order',
              prompt: '👑 BOSS ZOLA — Ordonne les 4 grandes phases de la trajectoire de Claude :',
              answer: ['1. Espoir, Plein air et scandale du Salon des Refusés (I–V)', '2. Idylle de Bennecourt et retour à Paris (VI–VII)', '3. Trois refus, paralysie et toile de la Cité (VIII–IX)', '4. Mort de Jacques, humiliation, dislocation et suicide (IX–XII)'],
              distractors: ['5. Élection tardive de Claude à l\'Institut'],
              explain: 'SECTION 3 MAÎTRISÉE ! Zola est dans ta poche. En route vers Section 4 : Virginia Woolf, *Un lieu à soi* !'
            }
          ]
        }
      ]
    }
  ];
});
