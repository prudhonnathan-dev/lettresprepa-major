// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 4 : Section 4 — Unités 12 à 15)
// Virginia Woolf, Un lieu à soi (1929, trad. Marie Darrieussecq, 6 chapitres)
// 4 Unités · 24 Leçons + 4 Coffres · 96 Questions variées

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART4 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 12 — WOOLF, UN LIEU À SOI I (CHAP. I–II) : OXBRIDGE, MIROIR & 500 £
    // =========================================================================
    {
      id: 'u12',
      num: 12,
      section: 4,
      sectionTitle: 'Section 4 · Virginia Woolf : Un lieu à soi (1929)',
      title: 'Oxbridge, Fernham, British Museum & les 500 £',
      subtitle: 'Chapitres I et II : exclusion spatiale, deux repas, miroir grossissant et indépendance financière.',
      color: '#CE82FF',
      colorDark: '#A560E8',
      chapterId: 'ch5',
      nodes: [
        {
          id: 'u12_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Genèse, narratrice et thèse matricielle (chap. I)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la genèse historique exacte d\'Un lieu à soi (publié en 1929) ?',
              options: [
                'Un roman policier écrit à Paris',
                'Deux conférences prononcées en octobre 1928 sur « Les femmes et la fiction » devant les étudiantes des collèges féminins de Cambridge (Newnham et Girton)',
                'Un discours prononcé au Parlement britannique',
                'Une préface aux romans de Jane Austen'
              ],
              answer: 1,
              explain: 'Cette origine orale explique le **ton de conversation**, l\'adresse directe aux étudiantes et le refus d\'un traité dogmatique surplombant.'
            },
            {
              type: 'fill',
              prompt: 'Complète la thèse matricielle annoncée dès l\'ouverture du chapitre I :',
              textBefore: 'Une femme doit avoir de l\'',
              textAfter: ' et un lieu à soi si elle veut écrire de la fiction.',
              ref: 'Un lieu à soi, chap. I',
              choices: ['argent', 'inspiration divine', 'un mari écrivain', 'la célébrité'],
              answer: 'argent',
              explain: 'Renversement radical du programme : avant le don ou la folie, Woolf pose les **conditions matérielles concrètes** (500 £ de rente + une pièce fermant à clé).'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la conférencière déclare-t-elle dès le chapitre I qu\'on peut l\'appeler « Mary Beton, Mary Seton, Mary Carmichael ou comme on voudra » ?',
              options: [
                'Parce qu\'elle a oublié son propre nom',
                'Pour brouiller l\'identité du « je » et signifier qu\'elle parle au nom de l\'expérience partagée des femmes, tout en refusant l\'autorité magistrale d\'un ego surplombant',
                'Pour se cacher de la police',
                'Parce que le livre a été écrit par trois autrices'
              ],
              answer: 1,
              explain: 'Référence aussi à une vieille ballade écossaise (*The Four Marys*). La **forme oblique** de l\'essai incarne son refus de l\'autorité patriarcale.'
            },
            {
              type: 'mcq',
              prompt: 'Quel repère contextuel éclaire la situation universitaire des femmes anglaises en 1928–1929 ?',
              options: [
                'Les femmes obtiennent le droit de vote égalitaire dès 21 ans en 1928, mais Cambridge ne leur délivrera des diplômes pleinement reconnus qu\'en 1948',
                'Les femmes n\'ont pas le droit de lire avant 1950',
                'Les femmes dirigent Oxford depuis 1900',
                'Le droit de vote n\'est obtenu qu\'en 1965'
              ],
              answer: 0,
              explain: 'Repère historique précieux : droit de vote égalitaire obtenu en **1928**, diplômes complets à Cambridge seulement en **1948** (vingt ans après les conférences !).'
            }
          ]
        },
        {
          id: 'u12_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Oxbridge vs Fernham : pelouse, bibliothèque et deux repas (chap. I)', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque scène célèbre du chapitre I à sa portée symbolique :',
              pairs: [
                ['Le bedeau chassant la narratrice de la pelouse d\'Oxbridge', 'Exclusion physique et architecturale des femmes hors du territoire savant'],
                ['La porte fermée de la bibliothèque (manuscrits de Milton/Thackeray)', 'Accès au savoir conditionné au chaperonnage d\'un homme ou à une lettre'],
                ['Déjeuner somptueux à Oxbridge (sole, perdrix, vins)', 'Opulence accumulée par des siècles de legs masculins'],
                ['Dîner frugal à Fernham (bœuf bouilli, pruneaux, eau)', 'Pauvreté récente des collèges féminins financés à grand-peine']
              ],
              explain: 'L\'exclusion n\'est pas un discours abstrait : elle est **inscrite dans l\'espace, la pierre et l\'assiette**.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la célèbre maxime matérialiste tirée de la comparaison des deux repas (chap. I) :',
              answer: ['On ne peut bien penser,', 'bien aimer, bien dormir,', 'si l\'on n\'a pas', 'bien dîné.'],
              distractors: ['sans l\'aide des Muses divines.'],
              explain: 'Formule matérialiste inoubliable : l\'**esprit** créateur dépend du **corps**, et le corps dépend des **moyens économiques**.'
            },
            {
              type: 'mcq',
              prompt: 'Dans le chapitre I, que représente la rencontre avec le « chat sans queue » sur la pelouse d\'Oxbridge ?',
              options: [
                'Un simple détail réaliste sans portée',
                'Une image subtile et ironique de ce qui manque / a été amputé dans l\'atmosphère d\'après-guerre (1914–1918), qui rompt l\'illusion lyrique d\'avant-guerre',
                'Un symbole de la richesse de Fernham',
                'L\'animal de compagnie de Shakespeare'
              ],
              answer: 1,
              explain: 'Détail fin (chap. I) : la guerre de 1914 a brisé les illusions romantiques et changé jusqu\'au « fredonnement » des conversations.'
            },
            {
              type: 'mcq',
              prompt: 'À la fin du chapitre I, pourquoi les mères des étudiantes de Fernham n\'ont-elles pas pu léguer de fortunes pour fonder des collèges riches ?',
              options: [
                'Parce qu\'elles préféraient voyager',
                'Parce que gagner de l\'argent était presque impossible aux femmes, et que jusqu\'à la loi de 1882 (Married Women\'s Property Act), l\'argent qu\'une femme mariée gagnait appartenait légalement à son mari',
                'Parce qu\'elles ont tout donné à Oxbridge',
                'Parce qu\'elles ne savaient pas compter'
              ],
              answer: 1,
              explain: 'Explication historique implacable de la pauvreté de Fernham : le droit de propriété lui-même était confisqué aux femmes mariées !'
            }
          ]
        },
        {
          id: 'u12_chest', type: 'chest', icon: 'chest',
          title: 'Coffre d\'Oxbridge', xp: 25, gems: 20
        },
        {
          id: 'u12_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. II : British Museum, miroir grossissant & 500 £', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Au British Museum (chap. II), quel contraste stupéfiant la narratrice découvre-t-elle en consultant le catalogue sous l\'entrée « Femmes » ?',
              options: [
                'Aucun livre n\'a jamais été écrit sur les femmes',
                'Des centaines de livres ont été écrits SUR les femmes par des hommes (souvent colériques, comme le Professeur von X), tandis que les femmes n\'écrivent quasiment aucun traité sur les hommes',
                'Toutes les archives ont été détruites',
                'Les femmes occupent tous les postes de conservateurs'
              ],
              answer: 1,
              explain: 'Question ironique de Woolf : pourquoi les hommes, qui détiennent pouvoir et richesse, éprouvent-ils tant de **colère** en écrivant sur l\'infériorité prétendue des femmes ?'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre métaphore psychanalytique et politique du chapitre II :',
              textBefore: 'Pendant des siècles, les femmes ont servi de ',
              textAfter: ' possédant le pouvoir magique de renvoyer à l\'homme son image au double de sa taille naturelle.',
              ref: 'Un lieu à soi, chap. II',
              choices: ['miroirs grossissants', 'muses divines', 'juges impartiaux', 'bibliothèques'],
              answer: 'miroirs grossissants',
              explain: 'Clé psychologique de la colère du Professeur von X : si la femme cesse de flatter son infériorité, le miroir rapetisse l\'ego masculin — menaçant son assurance de conquérant !'
            },
            {
              type: 'mcq',
              prompt: 'Comment la narratrice a-t-elle obtenu sa rente de 500 livres par an (chap. II), et comment la compare-t-elle au droit de vote ?',
              options: [
                'Elle a gagné 500 £ à un concours littéraire et préfère le vote',
                'Par l\'héritage d\'une tante homonyme (Mary Beton, morte d\'une chute de cheval à Bombay) ; et elle avoue que l\'argent lui a paru infiniment plus important que le vote',
                'Par son salaire de professeure à Oxbridge',
                'Par un prêt du British Museum'
              ],
              answer: 1,
              explain: 'Provocation géniale sur **liberté formelle vs liberté réelle** : les 500 £ tuent immédiatement la peur, la flatterie servile et la haine envers les hommes !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle transformation psychologique décisive l\'héritage des 500 £ opère-t-il chez la narratrice (chap. II) ?',
              options: [
                'Elle devient arrogante et cesse d\'écrire',
                'Elle cesse de craindre et de haïr les hommes, car elle n\'a plus besoin de les flatter pour survivre — retrouvant ainsi la sérénité nécessaire pour regarder les choses en elles-mêmes',
                'Elle achète Oxbridge',
                'Elle rejoint le Professeur von X'
              ],
              answer: 1,
              explain: 'Point capital : chez Woolf, l\'argent ne sert pas au luxe, il sert à **guérir le ressentiment** et à libérer le regard créateur !'
            }
          ]
        },
        {
          id: 'u12_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges & Nuances sur les chapitres I–II', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase inexacte sur les chapitres I et II d\'Un lieu à soi :',
              lines: [
                'Oxbridge est une université fictive mêlant les noms d\'Oxford et de Cambridge.',
                'La comparaison des repas d\'Oxbridge et de Fernham illustre la dépendance de l\'esprit vis-à-vis du corps et de l\'argent.',
                'Le Professeur von X est un historien féministe admiré par Woolf pour sa sérénité objective.',
                'Pour la narratrice, la rente de 500 £ libère de la peur et de l\'amertume plus concrètement que le droit de vote seul.'
              ],
              answer: 2,
              explain: 'Le **Professeur von X** est au contraire la caricature ironique du savant masculin hargneux qui rédige un traité sur *L\'Infériorité mentale, morale et physique du sexe féminin* !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« L\'indépendance économique n\'est-elle pas la première condition d\'un esprit libre ? »',
              sample: 'L\'indépendance économique n\'est-elle pas la première condition d\'un esprit libre ?',
              options: [12, 13, 14, 15],
              answer: 14,
              explain: '**14 mots** : L\' (1) indépendance (2) économique (3) n\' (4) est (5) elle (6) pas (7) la (8) première (9) condition (10) d\' (11) un (12) esprit (13) libre (14).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 30 mots, explique pourquoi la narratrice d\'Un lieu à soi juge l\'héritage de 500 £ plus décisif que le droit de vote (chap. II).',
              sourceExcerpt: '500 £ de rente suppriment la peur, la servilité et l\'amertume, offrant une liberté réelle que le droit de vote abstrait seul ne procure pas.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: '500 livres / argent / indépendance', words: ['500', 'argent', 'rente', 'economique', 'financiere', 'independance'] },
                { concept: 'peur / amertume / liberté réelle', words: ['peur', 'amertume', 'servil', 'haine', 'liberte', 'reel', 'concret', 'vote'] }
              ],
              modelAnswer: 'Contrairement au droit de vote abstrait, la rente de 500 £ procure une indépendance concrète qui dissipe peur, servilité et amertume, libérant ainsi le regard créateur.',
              explain: 'Parfait pour un sujet sur liberté formelle vs liberté réelle ou sur l\'argent et la création !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la narratrice prévient-elle au chapitre I que « des mensonges vont couler de mes lèvres, mais peut-être s\'y mêlera-t-il un peu de vérité » ?',
              options: [
                'Parce qu\'elle veut tromper les étudiantes',
                'Parce qu\'elle assume d\'inventer des lieux (Oxbridge, Fernham) et des personnages fictifs pour faire saisir une vérité sociale plus vraie que les faits bruts',
                'Parce qu\'elle cite Platon mot pour mot',
                'Parce qu\'elle déteste l\'histoire'
              ],
              answer: 1,
              explain: 'Coup de génie méthodologique de Woolf : la **fiction assumée** devient un instrument d\'enquête sociologique et philosophique !'
            }
          ]
        },
        {
          id: 'u12_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : Miroir de Woolf vs Miroir de Platon', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Compare deux miroirs célèbres et deux lieux de pouvoir dans le corpus :',
              pairs: [
                ['Miroir de Platon (Rép. X, 596d)', 'Illusion épistémologique : reflète des apparences sans réalité'],
                ['Miroir de Woolf (Un lieu à soi, II)', 'Illusion idéologique : agrandit l\'homme au double de sa taille'],
                ['Salon officiel (Zola, V, VIII)', 'Institution excluant le peintre novateur (Claude)'],
                ['Oxbridge (Woolf, I)', 'Institution excluant physiquement les femmes de la pelouse et des livres']
              ],
              explain: 'Comparaisons chirurgicales qui créent immédiatement de la cohérence dans une dissertation transversale !'
            },
            {
              type: 'mcq',
              prompt: 'Dans quel chapitre d\'Un lieu à soi Woolf renverse-t-elle le reproche platonicien selon lequel la fiction éloigne de la vérité ?',
              options: ['Dès le chapitre I', 'Uniquement dans la préface', 'Elle approuve Platon sur ce point', 'Au chapitre V seulement'],
              answer: 0,
              explain: 'Dès le **chapitre I**, avec « des mensonges vont couler de mes lèvres… », puis au **chapitre III** avec la fiction de Judith Shakespeare qui comble les silences de l\'histoire !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette opposition sur les coulisses matérielles entre Platon et Woolf :',
              textBefore: 'Là où l\'Ion fait descendre l\'inspiration du ciel des Muses, Virginia Woolf fait redescendre les arcanes de la création sur terre en montrant que l\'esprit dépend du ',
              textAfter: ' et des ressources économiques.',
              choices: ['corps (nourri et abrité)', 'hasard divin', 'jury du Salon', 'dialogue socratique'],
              answer: 'corps (nourri et abrité)',
              explain: 'Le dîner de Fernham vs Oxbridge est l\'illustration la plus mémorable de cet ancrage corporel.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle traduction française exacte d\'A Room of One\'s Own figure au programme officiel 2026-2027 ?',
              options: [
                'Une chambre à soi (trad. Clara Malraux)',
                'Un lieu à soi (trad. Marie Darrieussecq)',
                'Une pièce bien à soi (trad. Élise Argaud)',
                'Une chambre à soi (trad. Sophie Chiari)'
              ],
              answer: 1,
              explain: 'Toujours citer ***Un lieu à soi*** (trad. **Marie Darrieussecq**, Denoël / Folio) !'
            }
          ]
        },
        {
          id: 'u12_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 12', xp: 40,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS — Relie chaque élément des chapitres I–II à sa signification exacte :',
              pairs: [
                ['Pelouse & bibliothèque d\'Oxbridge', 'Exclusion spatiale et institutionnelle des femmes'],
                ['Dîner de Fernham', 'L\'esprit dépend du corps bien nourri et des moyens matériels'],
                ['Miroir grossissant (chap. II)', 'Fonction assignée aux femmes pour gonfler l\'assurance masculine'],
                ['500 £ de la tante Mary Beton', 'Indépendance économique qui guérit peur, servilité et haine']
              ],
              explain: 'Chapitres I et II maîtrisés au laser !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Pourquoi le Professeur von X est-il en colère alors qu\'il jouit du pouvoir, de l\'argent et du prestige (chap. II) ?',
              options: [
                'Parce qu\'il est pauvre',
                'Parce que son sentiment de supériorité — nécessaire pour gouverner — exige que la femme reste inférieure comme un miroir grossissant, et toute émancipation féminine menace ce reflet',
                'Parce qu\'il a raté son roman',
                'Parce qu\'il aime trop la poésie'
              ],
              answer: 1,
              explain: 'Diagnostic psychopolitique d\'une finesse redoutable (chap. II) !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète la formule célèbre du chapitre I :',
              textBefore: '« On ne peut bien penser, bien aimer, bien dormir, si l\'on n\'a pas bien ',
              textAfter: '. »',
              choices: ['dîné', 'lu', 'prié', 'voyagé'],
              answer: 'dîné',
              explain: 'Citation imparable pour relier corps, matière et pensée.'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la phrase FAUSSE :',
              lines: [
                'Un lieu à soi est issu de deux conférences données à Newnham et Girton College en 1928.',
                'La narratrice refuse l\'autorité surplombante en adoptant un « je » fictif et pluriel.',
                'La narratrice affirme que le droit de vote lui a paru beaucoup plus important que ses 500 £ de rente.',
                'Cambridge n\'a délivré des diplômes complets aux femmes qu\'en 1948.'
              ],
              answer: 2,
              explain: 'Exactement l\'inverse ! Elle avoue provocatrice que des deux choses, **l\'argent lui a paru de loin le plus important**.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 13 — WOOLF, UN LIEU À SOI II (CHAP. III–IV) : JUDITH & LIGNÉE
    // =========================================================================
    {
      id: 'u13',
      num: 13,
      section: 4,
      sectionTitle: 'Section 4 · Virginia Woolf : Un lieu à soi (1929)',
      title: 'Judith Shakespeare, Incandescence & Lignée Féminine',
      subtitle: 'Chapitres III et IV : la sœur imaginaire de Shakespeare, Aphra Behn, Jane Austen et Charlotte Brontë.',
      color: '#A560E8',
      colorDark: '#863EC7',
      chapterId: 'ch5',
      nodes: [
        {
          id: 'u13_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Chap. III : Le paradoxe élisabéthain & Judith Shakespeare', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel paradoxe historique Woolf relève-t-elle au début du chapitre III en ouvrant l\'Histoire d\'Angleterre du Professeur Trevelyan ?',
              options: [
                'Les femmes régnaient sur tous les théâtres élisabéthains',
                'Omniprésentes et grandioses dans l\'imagination des poètes (Cléopâtre, Lady Macbeth, Phèdre), les femmes sont totalement absentes de l\'histoire réelle et traitées en mineures soumises',
                'Shakespeare était en réalité une femme',
                'Aucune femme n\'existait dans les pièces de théâtre'
              ],
              answer: 1,
              explain: 'Contraste vertigineux : reines dans la fiction masculine, « propriété de leur mari » et battues dans la vie quotidienne !'
            },
            {
              type: 'order',
              prompt: 'Reconstitue le destin tragique de **Judith Shakespeare** (sœur imaginaire de William, chap. III) :',
              answer: [
                'Aussi douée que William, mais privée d\'école et cantonnée aux tâches ménagères,',
                'elle fuit un mariage forcé pour tenter le théâtre à Londres,',
                'moquée et rejetée, elle est séduite et engrossée par un directeur de troupe,',
                'elle se suicide un soir d\'hiver et repose à un carrefour anonyme.'
              ],
              distractors: ['elle publie finalement ses tragédies avec succès.'],
              explain: 'Le passage le plus rentable de tout le programme pour Woolf ! Il prouve par une expérience de pensée rigoureuse que **le génie sans conditions périt**.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle formule lapidaire du chapitre III résume l\'effacement des créatrices dans l\'histoire littéraire ?',
              options: [
                '« Homère était une femme »',
                '« J\'oserais avancer qu\'Anonyme, qui a écrit tant de poèmes sans les signer, était souvent une femme »',
                '« Toutes les femmes écrivaient sous le nom de leur frère »',
                '« La poésie n\'a jamais eu d\'auteur »'
              ],
              answer: 1,
              explain: 'Phrase culte pour tout sujet sur **mémoire, oubli, anonymat et création** !'
            },
            {
              type: 'fill',
              prompt: 'Complète la célèbre métaphore du chapitre III sur le lien entre fiction et réalité matérielle :',
              textBefore: 'La fiction est comme une ',
              textAfter: ', attachée très légèrement peut-être, mais attachée à la vie par ses quatre coins.',
              ref: 'Un lieu à soi, chap. III',
              choices: ['toile d\'araignée', 'nuée divine', 'statue de marbre', 'forêt vierge'],
              answer: 'toile d\'araignée',
              explain: 'Image magnifique : l\'œuvre paraît aérienne et fragile, mais si l\'on tire sur un fil, on découvre qu\'elle repose sur des choses grossièrement matérielles (santé, argent, maisons).'
            }
          ]
        },
        {
          id: 'u13_n2', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. III : L\'esprit « incandescent » (modèle Shakespeare)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'À la fin du chapitre III, quel état d\'esprit suprême Woolf juge-t-elle le plus propice à la création, à l\'exemple de Shakespeare ?',
              options: [
                'Un esprit animé par la vengeance et la colère politique',
                'Un esprit « incandescent », totalement libre et sans obstacle, qui a consumé tous ses griefs et rancœurs personnels',
                'Un esprit froidement académique',
                'Un esprit privé de raison par un dieu'
              ],
              answer: 1,
              explain: 'Preuve décisive que Woolf n\'est PAS une matérialiste réductrice ! L\'argent et le lieu clos servent à libérer l\'esprit pour qu\'il atteigne cette **incandescence**.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi Woolf admire-t-elle tant Shakespeare comme modèle d\'esprit incandescent ?',
              options: [
                'Parce qu\'il racontait sa vie privée dans ses pièces',
                'Parce qu\'aucun grief personnel ni rancune n\'affleure dans ses pièces : il a entièrement disparu derrière son œuvre',
                'Parce qu\'il était professeur à Oxbridge',
                'Parce qu\'il a aidé sa sœur Judith'
              ],
              answer: 1,
              explain: 'Modèle d\'impersonnalité créatrice qui annonce directement l\'**esprit androgyne** du chapitre VI !'
            },
            {
              type: 'fill',
              prompt: 'Complète la conclusion implacable de l\'épisode Judith Shakespeare (chap. III) :',
              textBefore: 'Il aurait été totalement impossible, au temps de Shakespeare, qu\'une femme eût le génie de Shakespeare : non par infériorité naturelle, mais parce que le génie ne naît pas parmi des gens ',
              textAfter: ', ignorants et serviles.',
              ref: 'Un lieu à soi, chap. III',
              choices: ['pauvres', 'trop riches', 'solitaires', 'étrangers'],
              answer: 'pauvres',
              explain: 'Woolf élargit d\'ailleurs ici le propos aux **classes ouvrières** elles-mêmes : « le génie ne naît pas parmi les ouvriers, les illettrés, les serviteurs » — argument socio-économique puissant !'
            },
            {
              type: 'mcq',
              prompt: 'Piège de lecture : Judith Shakespeare a-t-elle réellement existé ?',
              options: [
                'Oui, c\'était la sœur jumelle de William',
                'Non : c\'est une **expérience de pensée fictive** inventée par Woolf (à ne pas confondre avec Judith, la fille réelle de Shakespeare)',
                'Oui, elle a écrit des sonnets anonymes',
                'Non, c\'est un personnage de Zola'
              ],
              answer: 1,
              explain: 'Précision indispensable en copie : appelle-la bien « la sœur **imaginaire** / fictive de Shakespeare » !'
            }
          ]
        },
        {
          id: 'u13_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Judith Shakespeare', xp: 25, gems: 20
        },
        {
          id: 'u13_n3', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Chap. IV : D\'Aphra Behn à Jane Austen et Charlotte Brontë', xp: 25,
          questions: [
            {
              type: 'fill',
              prompt: 'Complète cette phrase clé du chapitre IV contre le mythe du génie solitaire :',
              textBefore: '« Les chefs-d\'œuvre ne sont pas des naissances ',
              textAfter: ' ; ils sont le résultat de longues années de pensée en commun. »',
              ref: 'Un lieu à soi, chap. IV',
              choices: ['isolées et solitaires', 'matérielles et pauvres', 'divines et éternelles', 'masculines'],
              answer: 'isolées et solitaires',
              explain: 'Citation-phare pour tout sujet sur **solitude vs communauté** ou **héritage et originalité** !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque écrivaine étudiée au chapitre IV à son rôle dans la lignée féminine :',
              pairs: [
                ['Lady Winchilsea (Anne Finch, XVIIe s.)', 'Poétesse aristocrate dont le génie reste pourtant déformé par la peur et l\'amertume'],
                ['Aphra Behn (XVIIe s.)', 'Tournant historique majeur : première femme à gagner sa vie par sa plume (sur sa tombe il faudrait jeter des fleurs !)'],
                ['Jane Austen (XIXe s.)', 'Écrit dans le salon commun en cachant son manuscrit, mais atteint une maîtrise sans colère égale à Shakespeare'],
                ['Charlotte Brontë (Jane Eyre)', 'Grand génie brisé par le manque d\'expérience du monde et altéré par des éclats de colère personnelle']
              ],
              explain: 'Connaître ce quatuor (Winchilsea → Behn → Austen → Brontë) fait instantanément décoller la précision littéraire de tes copies !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi, selon Woolf (chap. IV), les femmes du début du XIXe siècle ont-elles presque toutes choisi le **roman** plutôt que la poésie ou le théâtre ?',
              options: [
                'Parce que la poésie était interdite aux femmes par décret',
                'Parce que dans le salon familial commun, où elles étaient sans cesse interrompues, le roman supporte mieux une écriture par fragments et s\'appuie sur l\'observation des relations humaines',
                'Parce que le roman était plus court à écrire',
                'Parce que Jane Austen détestait la poésie'
              ],
              answer: 1,
              explain: 'Lien génial entre **conditions matérielles** (le salon commun sans porte fermant à clé) et **choix d\'un genre littéraire** (le roman) !'
            },
            {
              type: 'mcq',
              prompt: 'Quel jugement critique célèbre Woolf porte-t-elle sur les valeurs de la critique littéraire masculine (chap. IV) ?',
              options: [
                'Elle juge la critique masculine parfaitement neutre',
                '« Le football et le sport sont choses "importantes" ; le culte de la mode, l\'achat des vêtements sont choses "futiles" » — des valeurs sexuées transposées de la vie dans la critique',
                'Elle affirme que seuls les sujets guerriers méritent d\'être lus',
                'Elle refuse toute critique littéraire'
              ],
              answer: 1,
              explain: 'Analyse incisive du biais idéologique caché derrière la prétendue objectivité du canon littéraire.'
            }
          ]
        },
        {
          id: 'u13_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges & Micro-Rédaction sur les chapitres III–IV', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui commet un contresens sur le chapitre IV d\'Un lieu à soi :',
              lines: [
                'Woolf salue Aphra Behn comme le tournant décisif parce qu\'elle a prouvé qu\'une femme pouvait gagner de l\'argent en écrivant.',
                'Woolf admire chez Jane Austen la capacité d\'écrire sans ressentiment malgré les interruptions du salon commun.',
                'Woolf félicite Charlotte Brontë d\'avoir mis toute sa colère personnelle dans Jane Eyre, jugeant que la rage améliore toujours un roman.',
                'Selon Woolf, les chefs-d\'œuvre reposent sur une lignée collective et non sur des naissances solitaires.'
              ],
              answer: 2,
              explain: 'Contresens fréquent ! Woolf admire le génie de Brontë mais **regrette** précisément que la colère et le grief personnel créent une cassure dans *Jane Eyre* (là où Austen et Shakespeare restent intacts).'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Les chefs-d\'œuvre ne naissent-ils pas d\'une longue tradition collective ? »',
              sample: 'Les chefs-d\'œuvre ne naissent-ils pas d\'une longue tradition collective ?',
              options: [11, 12, 13, 14],
              answer: 13,
              explain: '**13 mots** : Les (1) chefs (2) d\' (3) œuvre (4) ne (5) naissent (6) ils (7) pas (8) d\' (9) une (10) longue (11) tradition (12) collective (13).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 14 à 34 mots, montre ce que démontre l\'expérience de pensée de Judith Shakespeare (chap. III) sur le mythe du génie pur.',
              sourceExcerpt: 'Judith a exactement le même génie que William, mais privée d\'école, de liberté et d\'argent, elle périt sans rien écrire.',
              minWords: 14,
              maxWords: 34,
              requiredGroups: [
                { concept: 'Judith / génie égal', words: ['judith', 'shakespeare', 'soeur', 'genie', 'talent', 'egal'] },
                { concept: 'conditions sociales / étouffé', words: ['condition', 'materiel', 'social', 'etouffe', 'suicide', 'ecole', 'liberte', 'suffit'] }
              ],
              modelAnswer: 'À travers la sœur fictive Judith Shakespeare (chap. III), Woolf démontre que le génie le plus éclatant ne suffit jamais : faute d\'éducation, de liberté et de moyens, il est socialement étouffé.',
              explain: 'Une balle en or directement prête pour tes dissertations !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle phrase célèbre résume la dette des écrivaines envers leurs prédécesseuses au chapitre IV ?',
              options: [
                '« Nous pensons en remontant à travers nos mères si nous sommes des femmes »',
                '« Il faut oublier toutes les écrivaines du passé »',
                '« Seuls les hommes ont créé la littérature »',
                '« La tradition est inutile au génie »'
              ],
              answer: 0,
              explain: 'Formule splendide du chap. IV (« we think back through our mothers if we are women ») : créer suppose une **généalogie** dans laquelle s\'inscrire !'
            }
          ]
        },
        {
          id: 'u13_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : L\'incandescence face à Platon et Zola', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Compare trois états créateurs suprêmes à travers les 3 œuvres :',
              pairs: [
                ['L\'inspiration de l\'Ion (534b)', 'Dépossession verticale venue du dieu, privant le poète de sa raison'],
                ['La fièvre de Claude (L\'Œuvre, IX)', 'Lutte douloureuse et névrotique contre un réel qui le détruit'],
                ['L\'incandescence de Shakespeare (Woolf, III)', 'Liberté intérieure apaisée consumant obstacles et rancœurs'],
                ['La régularité de Sandoz (L\'Œuvre, XII)', 'Labeur obstiné et discipliné acceptant l\'imperfection']
              ],
              explain: 'Quatre modèles distincts de l\'état créateur — parfait pour structurer une dissertation nuancée !'
            },
            {
              type: 'mcq',
              prompt: 'En quoi la comparaison entre **Jane Austen** (chap. IV) et **Claude Lantier** (L\'Œuvre) renverse-t-elle un préjugé romantique sur l\'espace créateur ?',
              options: [
                'Jane Austen avait un immense hangar comme Claude',
                'Claude dispose d\'un immense atelier de 8m×5m et échoue par démesure, tandis que Jane Austen crée des chefs-d\'œuvre intacts dans un salon commun — preuve que les conditions matérielles ne remplacent pas la maîtrise intérieure',
                'Jane Austen a copié les tableaux de Claude',
                'Aucun contraste n\'existe'
              ],
              answer: 1,
              explain: 'Croisement d\'élite (niveau X-ENS) ! Il évite tout schématisme matérialiste simpliste.'
            },
            {
              type: 'mcq',
              prompt: 'Comment la métaphore de la « toile d\'araignée attachée à la vie par ses quatre coins » (Woolf, III) contredit-elle l\'attitude de Claude Lantier ?',
              options: [
                'Claude croit devoir couper tous les liens avec la vie (Christine, Jacques) pour peindre, alors que Woolf montre que la fiction puise sa solidité dans son attachement à la vie concrète',
                'Claude peint des araignées',
                'Woolf conseille de sacrifier sa famille',
                'Les deux défendent le même sacrifice'
              ],
              answer: 0,
              explain: 'Opposition directe sur l\'axe **Art et Vie** !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette confrontation entre Tynnichos (Ion) et Judith Shakespeare (Woolf) :',
              textBefore: 'Tandis que Platon fait surgir le beau chant de la bouche du médiocre Tynnichos par grâce divine, Woolf montre avec Judith Shakespeare qu\'un génie immense reste ',
              textAfter: ' lorsque l\'histoire lui refuse tout espace et toute formation.',
              choices: ['muet et détruit', 'célèbre malgré tout', 'sauvé par la Muse', 'admis à Oxbridge'],
              answer: 'muet et détruit',
              explain: 'Confrontation frappante : le miracle vertical (Tynnichos) face à la fatalité matérielle (Judith) !'
            }
          ]
        },
        {
          id: 'u13_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 13', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle écrivaine du XVIIe siècle Woolf place-t-elle au tournant décisif de l\'histoire littéraire des femmes (chap. IV) ?',
              options: ['Lady Winchilsea', 'Aphra Behn', 'Emily Brontë', 'George Eliot'],
              answer: 1,
              explain: '**Aphra Behn** : la première à gagner son pain par sa plume — ouvrant la voie concrète à toutes celles du XIXe siècle.'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète la formule célèbre sur Shakespeare (chap. III) :',
              textBefore: 'L\'esprit d\'un véritable artiste doit être ',
              textAfter: ' — libéré de toute rancœur et de tout obstacle personnel.',
              choices: ['incandescent', 'possédé', 'colérique', 'académique'],
              answer: 'incandescent',
              explain: 'Mot-clé absolu de Woolf à savoir définir et commenter !'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Associe chaque motif des chapitres III–IV à sa portée :',
              pairs: [
                ['Judith Shakespeare', 'Preuve par la fiction que le talent seul ne suffit pas sans conditions'],
                ['Toile d\'araignée', 'Ancrage concret et vital de l\'œuvre apparemment aérienne'],
                ['Salon commun de Jane Austen', 'Explique l\'essor du roman écrit par fragments'],
                ['« Naissances isolées et solitaires »', 'Mythe du génie sans ancêtres réfuté au profit de la lignée collective']
              ],
              explain: 'Unité 13 maîtrisée sans bavure !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule phrase FAUSSE :',
              lines: [
                'Judith Shakespeare est une expérience de pensée fictive et non une femme historique réelle.',
                'Au chapitre III, Woolf remarque le contraste entre la grandeur des femmes dans la fiction et leur effacement dans l\'histoire.',
                'Au chapitre IV, Woolf affirme que les femmes ont surtout écrit de longues tragédies en vers au XIXe siècle.',
                'Selon Woolf, la rancœur personnelle nuit à l\'intégrité artistique dans Jane Eyre.'
              ],
              answer: 2,
              explain: 'Au XIXe siècle, les femmes ont justement écrit surtout des **romans** (et non des tragédies en vers), genre compatible avec la vie interrompue du salon commun !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 14 — WOOLF, UN LIEU À SOI III (CHAP. V–VI) : MARY CARMICHAEL & ANDROGYNIE
    // =========================================================================
    {
      id: 'u14',
      num: 14,
      section: 4,
      sectionTitle: 'Section 4 · Virginia Woolf : Un lieu à soi (1929)',
      title: 'Mary Carmichael, « Chloé aimait Olivia » & Androgynie',
      subtitle: 'Chapitres V et VI : nouveauté littéraire, esprit androgyne de Coleridge et appel final pour Judith.',
      color: '#8B5CF6',
      colorDark: '#6D28D9',
      chapterId: 'ch5',
      nodes: [
        {
          id: 'u14_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Chap. V : Mary Carmichael & « Chloé aimait Olivia »', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Qui est **Mary Carmichael** au chapitre V d\'Un lieu à soi ?',
              options: [
                'La tante qui lègue 500 £ à la narratrice',
                'Une jeune romancière contemporaine fictive, autrice d\'un premier roman intitulé Life\'s Adventure',
                'Une poétesse grecque citée par Platon',
                'Une historienne de Cambridge'
              ],
              answer: 1,
              explain: 'Ne confonds pas **Mary Beton** (la tante à la rente de 500 £) et **Mary Carmichael** (la romancière fictive du chap. V) !'
            },
            {
              type: 'fill',
              prompt: 'Complète la phrase d\'apparence banale mais jugée révolutionnaire par Woolf dans le roman de Mary Carmichael (chap. V) :',
              textBefore: '« ',
              textAfter: ' » — elles partageaient un laboratoire.',
              ref: 'Un lieu à soi, chap. V',
              choices: ['Chloé aimait Olivia', 'Judith admirait William', 'Christine aimait Claude', 'Mary quittait Oxbridge'],
              answer: 'Chloé aimait Olivia',
              explain: 'Révolution littéraire (ancêtre du test de Bechdel) ! Pour la première fois, deux femmes existent en **relation directe l\'une avec l\'autre** autour d\'un travail commun, sans être définies par un homme.'
            },
            {
              type: 'mcq',
              prompt: 'Que fait formellement Mary Carmichael dans son écriture selon Woolf (chap. V) ?',
              options: [
                'Elle recopie servilement la phrase de Walter Scott',
                'Elle « brise la phrase », puis « brise la séquence » — tâtonnant maladroitement mais ouvrant une forme neuve libérée de la phrase masculine',
                'Elle écrit en vers alexandrins',
                'Elle refuse d\'écrire sur la science'
              ],
              answer: 1,
              explain: 'Exemple en or sur **l\'invention d\'une langue propre** et la fécondité des tâtonnements !'
            },
            {
              type: 'mcq',
              prompt: 'Quel pronostic Woolf formule-t-elle à la fin du chapitre V au sujet de Mary Carmichael ?',
              options: [
                'Qu\'elle est déjà supérieure à Shakespeare',
                'Qu\'elle n\'est pas un génie accompli, mais que si on lui donne 500 £, une chambre et cent ans de liberté, elle deviendra poétesse et ouvrira la voie à de grands chefs-d\'œuvre',
                'Qu\'elle devrait arrêter d\'écrire',
                'Qu\'elle devrait épouser un critique'
              ],
              answer: 1,
              explain: 'Lucidité critique de Woolf : elle ne surévalue pas Mary Carmichael par complaisance, mais voit en elle une **promesse historique**.'
            }
          ]
        },
        {
          id: 'u14_n2', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. VI : Le taxi londonien & l\'esprit androgyne', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle scène banale observée par la fenêtre londonienne déclenche au chapitre VI la réflexion de Woolf sur l\'esprit androgyne ?',
              options: [
                'Une manifestation politique à Westminster',
                'Un jeune homme et une jeune femme s\'avançant des deux côtés de la rue puis montant ensemble dans un taxi qui s\'éloigne dans le flux de Londres',
                'Une dispute au British Museum',
                'Un tableau exposé à la National Gallery'
              ],
              answer: 1,
              explain: 'Scène moderniste emblématique ! L\'harmonie simple de cet homme et de cette femme montant ensemble en taxi symbolise l\'**union créatrice des deux pôles de l\'esprit**.'
            },
            {
              type: 'fill',
              prompt: 'De quel poète romantique anglais Woolf reprend-elle le concept d\'« esprit androgyne » (chap. VI) ?',
              textBefore: '« ',
              textAfter: ' voulait sans doute dire qu\'un grand esprit est androgyne » : un esprit où collaborent harmonieusement le masculin et le féminin.',
              ref: 'Un lieu à soi, chap. VI',
              choices: ['Coleridge', 'Byron', 'Shakespeare', 'Milton'],
              answer: 'Coleridge',
              explain: '**Samuel Taylor Coleridge** ! L\'androgynie chez Woolf signifie la fusion féconde des parts masculine et féminine de l\'esprit (modèles : Shakespeare, Keats, Sterne, Cowper, Lamb, Proust).'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la célèbre mise en garde de Woolf au chapitre VI contre la conscience crispée de son sexe :',
              answer: ['Il est fatal,', 'pour quiconque écrit,', 'de penser', 'à son sexe.'],
              distractors: ['car seul le sexe masculin peut écrire.'],
              explain: 'Citation cardinale (chap. VI) ! Elle vise autant le « virilisme » militant de certains écrivains masculins (Mr A, fascisme naissant en Italie) que le ressentiment féministe étroit.'
            },
            {
              type: 'mcq',
              prompt: 'Que reproche Woolf aux romans contemporains masculins centrés sur un « JE » omnipotent (comme ceux du fictif « Mr A », chap. VI) ?',
              options: [
                'Ils sont trop courts',
                'Une ombre noire en forme de barre droite (« I » / « JE ») barre toute la page : la conscience orgueilleuse de la virilité stérilise l\'œuvre et étouffe toute vie autour d\'elle',
                'Ils parlent trop d\'argent',
                'Ils imitent Jane Austen'
              ],
              answer: 1,
              explain: 'Image inoubliable du **« I » (JE) comme barre d\'ombre** ! À rapprocher de l\'ego encombrant qui bloque la création.'
            }
          ]
        },
        {
          id: 'u14_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de l\'Esprit Androgyne', xp: 25, gems: 20
        },
        {
          id: 'u14_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Chap. VI : Retour de Woolf en son nom & Appel final', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel changement énonciatif majeur intervient dans la dernière partie du chapitre VI ?',
              options: [
                'La narratrice fictive Mary Beton cesse de parler et Virginia Woolf reprend directement la parole en son nom propre pour s\'adresser aux étudiantes',
                'Un homme prend la parole à sa place',
                'Judith Shakespeare ressuscite',
                'Le livre s\'arrête brutalement sur une citation de Platon'
              ],
              answer: 0,
              explain: 'Coup de théâtre énonciatif subtil ! Après avoir laissé le « je » fictif mener l\'enquête, **Woolf tombe le masque** pour répondre aux objections et lancer son exhortation finale.'
            },
            {
              type: 'fill',
              prompt: 'Complète la réplique célèbre de Woolf à l\'objection selon laquelle elle accorderait trop de place aux choses matérielles (chap. VI) :',
              textBefore: '« La liberté intellectuelle dépend des ',
              textAfter: '. La poésie dépend de la liberté intellectuelle. »',
              ref: 'Un lieu à soi, chap. VI',
              choices: ['choses matérielles', 'lois divines', 'académies', 'émotions brutes'],
              answer: 'choses matérielles',
              explain: 'Syllogisme lumineux du chap. VI : Choses matérielles → Liberté intellectuelle → Poésie !'
            },
            {
              type: 'mcq',
              prompt: 'Sur quelle promesse grandiose Woolf referme-t-elle Un lieu à soi devant les jeunes étudiantes ?',
              options: [
                'Qu\'il suffit d\'hériter de 500 £ pour devenir Shakespeare demain',
                'Que si les femmes travaillent, vivent dans le monde réel, conquièrent 500 £ et un lieu à soi, alors dans cent ans la sœur morte de Shakespeare (Judith) pourra enfin renaître en chair et écrire',
                'Que les hommes ne devraient plus écrire',
                'Que le roman va disparaître'
              ],
              answer: 1,
              explain: 'Conclusion magnifique pour une dissertation ! La création future est présentée comme une **tâche collective, historique et patiente**.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque étape du chapitre VI à son enjeu philosophique :',
              pairs: [
                ['L\'homme et la femme dans le taxi', 'Symbole de l\'harmonie créatrice (esprit androgyne)'],
                ['L\'ombre du « JE » (Mr A)', 'Stérilité d\'une écriture obsédée par son ego et son sexe'],
                ['Syllogisme de la liberté intellectuelle', 'Justification assumée du matérialisme créateur'],
                ['Promesse du retour de Judith Shakespeare', 'Création comme espérance et travail collectif']
              ],
              explain: 'Le chap. VI couronne tout l\'essai en réconciliant matérialisme, esthétique impersonnelle et espoir historique.'
            }
          ]
        },
        {
          id: 'u14_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux contresens sur les chapitres V–VI', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui commet un contresens sur l\'« esprit androgyne » (chap. VI) :',
              lines: [
                'Woolf emprunte à Coleridge l\'idée qu\'un grand esprit créateur est androgyne.',
                'Elle juge qu\'il est fatal, pour quiconque écrit, de penser sans cesse à son sexe.',
                'Selon Woolf, l\'esprit androgyne signifie que les femmes doivent imiter exactement le style et les sujets des écrivains masculins.',
                'Dans la conclusion du chapitre VI, Woolf reprend la parole en son nom propre pour exhorter les étudiantes.'
              ],
              answer: 2,
              explain: 'Surtout pas ! Woolf écrit au contraire que les femmes doivent éviter d\'écrire « comme des hommes » (V–VI) : l\'androgynie est une **alliance féconde** des deux sensibilités, non la soumission au modèle masculin !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« L\'esprit androgyne n\'unit-il pas les deux parts de l\'intelligence humaine ? »',
              sample: 'L\'esprit androgyne n\'unit-il pas les deux parts de l\'intelligence humaine ?',
              options: [12, 13, 14, 15],
              answer: 14,
              explain: '**14 mots** : L\' (1) esprit (2) androgyne (3) n\' (4) unit (5) il (6) pas (7) les (8) deux (9) parts (10) de (11) l\' (12) intelligence (13) humaine (14).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 32 mots, explique en quoi la phrase « Chloé aimait Olivia » (chap. V) représente une rupture créatrice selon Woolf.',
              sourceExcerpt: 'Mary Carmichael montre deux femmes travaillant ensemble dans un laboratoire et liées l\'une à l\'autre hors de tout rapport exclusif aux hommes.',
              minWords: 12,
              maxWords: 32,
              requiredGroups: [
                { concept: 'Chloé / Olivia / femmes entre elles', words: ['chloe', 'olivia', 'entre elles', 'amitie', 'relation', 'laboratoire'] },
                { concept: 'hors rapport aux hommes / nouveauté', words: ['homme', 'nouveau', 'continent', 'rupture', 'inedit', 'autonome'] }
              ],
              modelAnswer: 'Avec « Chloé aimait Olivia » (chap. V), Mary Carmichael ouvre un continent littéraire inédit : représenter deux femmes en relation autonome autour d\'un travail, sans les définir par les hommes.',
              explain: 'Net, précis et immédiatement mobilisable sur innovation, langage ou identité !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle nuance historique critique peut-on apporter avec mesure à l\'essai de Woolf (sans anachronisme) ?',
              options: [
                'Woolf ignore complètement les difficultés financières',
                'Son horizon reste centré sur des femmes blanches instruites de classe moyenne/supérieure (Cambridge/Londres), laissant largement dans l\'ombre les ouvrières et femmes colonisées',
                'Woolf ne croit pas à l\'importance de la littérature',
                'Woolf refuse l\'égalité intellectuelle'
              ],
              answer: 1,
              explain: 'Nuance de très haut niveau (à formuler avec tact en 2 lignes en 2e ou 3e partie) : même une pionnière lucide parle depuis une situation sociale située.'
            }
          ]
        },
        {
          id: 'u14_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : L\'androgynie face à Platon et Zola', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Comment la critique du « JE » viril envahissant (Mr A, chap. VI) éclaire-t-elle par contraste la posture de Claude Lantier dans L\'Œuvre ?',
              options: [
                'Claude est totalement exempt d\'ego',
                'Comme l\'ombre noire du « JE » chez Mr A, l\'obsession de Claude qui veut « se faire lui-même » (X) finit par étouffer la vie vivante autour de lui (Christine, Jacques)',
                'Claude incarne l\'esprit androgyne',
                'Aucun rapprochement pertinent'
              ],
              answer: 1,
              explain: 'Pont magistral ! L\'hypertrophie du moi créateur stérilise autant le romancier de Woolf que le peintre maudit de Zola.'
            },
            {
              type: 'pairs',
              prompt: 'Relie trois appels finaux du corpus à leur conception de l\'avenir de la création :',
              pairs: [
                ['Woolf (chap. VI) : travailler pour que Judith renaisse', 'Création future préparée collectivement par la justice sociale'],
                ['Zola / Sandoz (chap. XII) : « Allons travailler. »', 'Persévérance individuelle lucide dans le labeur quotidien'],
                ['Platon (Rép. X, 607d) : plaider en prose l\'utilité de la poésie', 'Exigence rationnelle d\'une réconciliation entre art et cité'],
                ['Platon (Ion, 542b) : « homme divin » sans science', 'Mise en garde ironique contre l\'illusion d\'un don sans savoir']
              ],
              explain: 'Cette mise en perspective des finales est une mine pour tes conclusions !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la méthode même d\'Un lieu à soi (récit-essai fluide, digressions, ironie, refus du ton magistral) est-elle elle-même une thèse sur les arcanes de la création ?',
              options: [
                'Parce que Woolf ne savait pas faire de plan',
                'Parce que la forme épouse le fond : contre le traité dogmatique du Professeur von X, Woolf montre une pensée vivante en train de se créer devant son public',
                'Parce que Woolf copiait le style de Zola',
                'Parce que l\'essai était censuré'
              ],
              answer: 1,
              explain: 'Forme = fond ! Exactement comme les dialogues de Platon mettent en scène la pensée vivante au lieu d\'un dogme figé.'
            },
            {
              type: 'fill',
              prompt: 'Complète cette formule résumant le double mouvement d\'Un lieu à soi :',
              textBefore: 'Chez Woolf, il faut d\'abord conquérir un lieu ',
              textAfter: ' (autonomie matérielle du sujet) pour pouvoir ensuite dépasser son moi dans l\'esprit androgyne et incandescent.',
              choices: ['à soi', 'divin', 'public', 'académique'],
              answer: 'à soi',
              explain: 'Paradoxe fécond qui structure tout l\'essai : **conquérir le « soi » matériellement pour oublier l\'ego esthétiquement** !'
            }
          ]
        },
        {
          id: 'u14_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 14', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Qui est l\'auteur de la maxime « un grand esprit est androgyne » reprise par Woolf au chapitre VI ?',
              options: ['William Shakespeare', 'Samuel Taylor Coleridge', 'Jane Austen', 'Charles Dickens'],
              answer: 1,
              explain: '**Coleridge** (chap. VI) !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète la formule célèbre du chapitre VI :',
              textBefore: '« Il est fatal, pour quiconque écrit, de penser à son ',
              textAfter: '. »',
              choices: ['sexe', 'lecteur', 'loyer', 'style'],
              answer: 'sexe',
              explain: 'Citation clé pour tout sujet sur **identité, universalité et impersonnalité**.'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Associe chaque figure du corpus woolfien à son chapitre exact :',
              pairs: [
                ['Oxbridge & Fernham', 'Chapitre I'],
                ['Professeur von X & tante Mary Beton (500 £)', 'Chapitre II'],
                ['Judith Shakespeare & esprit incandescent', 'Chapitre III'],
                ['Mary Carmichael (« Chloé aimait Olivia »)', 'Chapitre V']
              ],
              explain: 'Architecture des 6 chapitres maîtrisée avec précision !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Trouve l\'unique erreur :',
              lines: [
                'Mary Carmichael est une romancière contemporaine inventée par Woolf au chapitre V.',
                'La phrase « Chloé aimait Olivia » ouvre un champ littéraire nouveau où deux femmes existent indépendamment des hommes.',
                'Au chapitre VI, Woolf affirme que l\'argent et une chambre suffisent automatiquement à transformer toute femme en Shakespeare dès le lendemain.',
                'Au chapitre VI, la conférencière laisse tomber le masque fictif de Mary Beton pour parler en son nom propre.'
              ],
              answer: 2,
              explain: 'Au contraire, Woolf insiste sur le fait que les conditions matérielles rendent possible une création future fruit d\'un **long travail collectif** (« dans cent ans »), sans garantie automatique !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 15 — SYNTHÈSE WOOLF : MATÉRIALISME, FORME-SENS & CITATIONS
    // =========================================================================
    {
      id: 'u15',
      num: 15,
      section: 4,
      sectionTitle: 'Section 4 · Virginia Woolf : Un lieu à soi (1929)',
      title: 'Synthèse Woolf : Matérialisme, Forme-Sens & Citations',
      subtitle: 'Consolider les 6 chapitres, 8 citations clés, nuances critiques et croisements avec Platon et Zola.',
      color: '#CE82FF',
      colorDark: '#A560E8',
      chapterId: 'ch5',
      nodes: [
        {
          id: 'u15_n1', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Les 8 repères-citations d\'Un lieu à soi', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque grande formule d\'Un lieu à soi à son chapitre exact :',
              pairs: [
                ['Argent et lieu à soi / « mensonges mêlés de vérité » / bien dîner', 'Chapitre I'],
                ['Miroir grossissant / 500 £ plus importantes que le vote', 'Chapitre II'],
                ['Toile d\'araignée / Judith Shakespeare / esprit incandescent', 'Chapitre III'],
                ['« Les chefs-d\'œuvre ne sont pas des naissances isolées » / Aphra Behn', 'Chapitre IV']
              ],
              explain: 'Les quatre premiers chapitres synthétisés en un clin d\'œil !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque enjeu des chapitres V–VI à son concept exact :',
              pairs: [
                ['Mary Carmichael brise la phrase et la séquence', 'Invention d\'une forme propre (chap. V)'],
                ['« Chloé aimait Olivia »', 'Relations entre femmes hors du prisme masculin (chap. V)'],
                ['Collaboration harmonieuse masculin/féminin (Coleridge)', 'Esprit androgyne (chap. VI)'],
                ['« La liberté intellectuelle dépend des choses matérielles »', 'Défense assumée du socle concret (chap. VI)']
              ],
              explain: 'Tu peux citer et situer exactement les 6 chapitres !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle précaution de citation faut-il respecter en copie CPGE pour Virginia Woolf ?',
              options: [
                'Citer uniquement en anglais original',
                'Citer en français d\'après la traduction prescrite de Marie Darrieussecq (Un lieu à soi) — ou paraphraser fidèlement avec le numéro de chapitre en cas de doute sur un mot',
                'Citer la traduction de Clara Malraux sous le titre Une chambre à soi',
                'Ne jamais indiquer le numéro de chapitre'
              ],
              answer: 1,
              explain: 'Règle officielle du BO 2026-2027 : texte prescrit = *Un lieu à soi*, trad. **Marie Darrieussecq**.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la vraie nature du « matérialisme » de Woolf dans Un lieu à soi ?',
              options: [
                'Un matérialisme vulgaire affirmant que l\'argent fait le génie',
                'Un matérialisme des **conditions de possibilité** : l\'argent et le lieu lèvent les entraves pour rendre possible une liberté spirituelle (incandescence et androgynie)',
                'Un rejet de toute dimension spirituelle de l\'art',
                'Une théorie économique marxiste sur les usines'
              ],
              answer: 1,
              explain: 'Formule de Major : **« condition nécessaire mais non suffisante »** — l\'argent ne crée pas l\'œuvre, il libère l\'esprit qui peut créer.'
            }
          ]
        },
        {
          id: 'u15_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'La poétique d\'Un lieu à soi (forme = fond)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Qu\'est-ce que le *stream of consciousness* (« courant de conscience ») dont Virginia Woolf est l\'une des grandes pionnières modernistes ?',
              options: [
                'Un manuel de grammaire anglaise',
                'Une écriture restituant le flux intérieur, associatif et discontinu de la pensée et des perceptions',
                'Une doctrine naturaliste héritée de Zola',
                'Une règle de versification antique'
              ],
              answer: 1,
              explain: 'On retrouve ce flux associatif jusque dans *Un lieu à soi* (la ligne à pêche de la pensée à Oxbridge au chap. I, interrompue par le bedeau !).'
            },
            {
              type: 'mcq',
              prompt: 'Au chapitre I, par quelle métaphore charmante Woolf décrit-elle une pensée naissante avant que le bedeau ne l\'effraie sur la pelouse ?',
              options: [
                'Un petit poisson tirant sur la ligne de pêche de l\'esprit, qu\'il faut remonter doucement avant qu\'un intrus ne le fasse fuir',
                'Une pierre d\'Héraclée tombant du ciel',
                'Un cheval emballé',
                'Un coup de couteau dans la toile'
              ],
              answer: 0,
              explain: 'Image splendide (chap. I) ! Le bedeau qui chasse la narratrice de la pelouse fait « fuir son petit poisson » — preuve concrète que **l\'interruption sociale tue l\'idée créatrice dans l\'œuf** !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette remarque sur la maison d\'édition fondée par Virginia et Leonard Woolf en 1917 :',
              textBefore: 'En fondant la ',
              textAfter: ' avec son mari Leonard en 1917, Virginia Woolf a incarné concrètement l\'indépendance éditoriale qu\'elle défend dans Un lieu à soi.',
              choices: ['Hogarth Press', 'Oxford Press', 'Charpentier', 'Bloomsbury Gazette'],
              answer: 'Hogarth Press',
              explain: 'Détail biographique bref et brillant : membre du **groupe de Bloomsbury** et fondatrice de la **Hogarth Press** (1917).'
            },
            {
              type: 'order',
              prompt: 'Remets dans l\'ordre chronologique les 6 chapitres d\'Un lieu à soi :',
              answer: [
                'Chap. I–II : Oxbridge/Fernham, British Museum, miroir et 500 £',
                'Chap. III : Époque élisabéthaine, Judith Shakespeare et incandescence',
                'Chap. IV : Lignée Aphra Behn, Jane Austen, Brontë et le roman',
                'Chap. V–VI : Mary Carmichael (« Chloé aimait Olivia »), androgynie et appel final'
              ],
              distractors: ['Chap. VII : Procès devant le Parlement'],
              explain: 'Les 6 chapitres d\'*Un lieu à soi* sont parfaitement ordonnés dans ton esprit !'
            }
          ]
        },
        {
          id: 'u15_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Bloomsbury', xp: 25, gems: 20
        },
        {
          id: 'u15_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux erreurs de copies sur Woolf', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui contient une erreur factuelle ou méthodologique sur Woolf :',
              lines: [
                'Dans Un lieu à soi, Virginia Woolf déplace la question du génie vers ses conditions matérielles et historiques.',
                'La scène du « petit poisson » effrayé par le bedeau d\'Oxbridge montre comment l\'interruption brise la pensée créatrice.',
                'Dans son essai, Virginia Woolf prône une écriture militante remplie de colère pour dénoncer les hommes.',
                'L\'essai s\'achève sur l\'espoir que le travail collectif des femmes permettra la renaissance de Judith Shakespeare.'
              ],
              answer: 2,
              explain: 'Contresens majeur ! Woolf dénonce au contraire la **colère et le ressentiment** comme des poisons qui déforment l\'art (chap. II, IV, VI) — l\'écrivain doit tendre vers l\'**incandescence** et l\'**androgynie**.'
            },
            {
              type: 'spot_error',
              prompt: 'Repère l\'erreur factuelle dans ce paragraphe sur Un lieu à soi :',
              lines: [
                'L\'essai provient de deux conférences données à Newnham et Girton College en 1928.',
                'Woolf note que les femmes ont servi aux hommes de miroirs grossissants au double de leur taille.',
                'La romancière fictive du chapitre V s\'appelle Mary Beton et sa tante s\'appelle Mary Carmichael.',
                'La citation « les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires » figure au chapitre IV.'
              ],
              answer: 2,
              explain: 'Inversion des prénoms ! **Mary Beton** = la tante à la rente de 500 £ (chap. II) ; **Mary Carmichael** = la jeune romancière fictive de *Life\'s Adventure* (chap. V).'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Aujourd\'hui, la liberté intellectuelle ne dépend-elle pas d\'abord de conditions matérielles ? »',
              sample: 'Aujourd\'hui, la liberté intellectuelle ne dépend-elle pas d\'abord de conditions matérielles ?',
              options: [12, 13, 14, 15],
              answer: 13,
              explain: '**13 mots** : Aujourd\'hui (1, exception) la (2) liberté (3) intellectuelle (4) ne (5) dépend (6) elle (7) pas (8) d\' (9) abord (10) de (11) conditions (12) matérielles (13).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 14 à 34 mots, nuance l\'idée que Woolf serait une pure matérialiste en articulant les 500 £ avec l\'« esprit incandescent » et l\'« androgynie ».',
              sourceExcerpt: '500 £ et une pièce à soi sont nécessaires (I, II, VI), mais la grande œuvre exige aussi un esprit incandescent (III) et androgyne (VI) libéré de la rancœur.',
              minWords: 14,
              maxWords: 34,
              requiredGroups: [
                { concept: 'conditions matérielles / argent / lieu', words: ['500', 'argent', 'materiel', 'lieu', 'chambre', 'condition'] },
                { concept: 'incandescent / androgyne / liberté intérieure', words: ['incandescent', 'androgyne', 'rancoeur', 'colere', 'esprit', 'interieur'] }
              ],
              modelAnswer: 'Loin d\'un matérialisme réducteur, Woolf fait des 500 £ et du lieu clos les conditions nécessaires mais non suffisantes d\'un esprit incandescent et androgyne, libéré de toute rancœur.',
              explain: 'Une phrase de synthèse de niveau 19/20 qui empêche toute caricature !'
            }
          ]
        },
        {
          id: 'u15_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Mobiliser Woolf sur n\'importe quel sujet concours', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque sujet de dissertation au passage le plus percutant d\'Un lieu à soi :',
              pairs: [
                ['Créer, est-ce mentir ou dire vrai ?', '« Des mensonges vont couler de mes lèvres… » (I) + Judith (III)'],
                ['La création est-elle solitaire ?', 'Chambre close (I) vs « pas des naissances solitaires » (IV)'],
                ['Créer, est-ce inventer une nouvelle langue ?', 'Mary Carmichael brisant la phrase masculine (V)'],
                ['Faut-il s\'oublier soi-même pour créer ?', '« Fatal de penser à son sexe » + esprit androgyne (VI)']
              ],
              explain: 'Woolf répond avec brio à TOUS les angles du programme !'
            },
            {
              type: 'mcq',
              prompt: 'Sur le sujet « Le hasard a-t-il sa place dans la création ? », quel épisode d\'Un lieu à soi est particulièrement incisif ?',
              options: [
                'L\'héritage fortuit des 500 £ (la tante morte d\'une chute de cheval à Bombay, II) et le hasard de naître homme ou femme (William vs Judith, III)',
                'Un tirage au sort au British Museum',
                'Le hasard d\'une victoire poétique',
                'Aucun épisode ne touche au hasard'
              ],
              answer: 0,
              explain: 'Génial ! Woolf montre précisément qu\'il ne faut plus abandonner la liberté créatrice des femmes au **hasard** d\'un héritage ou de la naissance.'
            },
            {
              type: 'order',
              prompt: 'Assemble ce paragraphe AEIC sur « l\'esprit androgyne » (chap. VI) :',
              answer: [
                'A : Créer pleinement suppose de dépasser l\'étroitesse identitaire du moi.',
                'E : Reprenant Coleridge, Woolf affirme qu\'un grand esprit est « androgyne » et qu\'il est « fatal de penser à son sexe » (chap. VI).',
                'I : L\'adjectif « fatal » souligne que la crispation revendicative tue la liberté de la forme.',
                'C : Ainsi, à l\'opposé du moi dévorant de Claude chez Zola, l\'artiste accompli s\'efface dans l\'universel.'
              ],
              distractors: ['C\'est pourquoi Woolf conseille aux femmes de ne plus écrire.'],
              explain: 'Structure AEIC exemplaire !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la critique d\'Arnold Bennett en 1929 (qui traita Woolf de « Reine des sourcils levés ») confirme-t-elle rétrospectivement les analyses d\'Un lieu à soi ?',
              options: [
                'Parce qu\'elle illustre exactement le ton condescendant de la critique masculine dénoncé au chapitre IV',
                'Parce que Bennett a traduit le livre en français',
                'Parce que Bennett soutenait Mary Carmichael',
                'Aucun lien'
              ],
              answer: 0,
              explain: 'Note de culture littéraire bonus sur la réception de 1929.'
            }
          ]
        },
        {
          id: 'u15_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Woolf face à Platon et Zola : le triangle achevé', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel est l\'apport le plus révolutionnaire d\'Un lieu à soi par rapport à Platon ET à Zola réunis ?',
              options: [
                'Woolf est la seule à poser la question préliminaire : « Qui a matériellement et socialement les moyens d\'accéder à la création ? » — déplaçant l\'arcane du ciel (Platon) et de la psyché (Zola) vers l\'histoire sociale',
                'Woolf est la seule à aimer la littérature',
                'Woolf refuse l\'idée de travail',
                'Woolf condamne la fiction comme Platon'
              ],
              answer: 0,
              explain: 'Phrase de synthèse d\'or qui explique **pourquoi le jury du BO a choisi exactement ces trois œuvres ensemble** !'
            },
            {
              type: 'pairs',
              prompt: 'Compare la figure de l\'**écrivain/artiste accompli** dans chacune des 3 œuvres :',
              pairs: [
                ['Homère (Platon, Ion & Rép. X)', 'Le plus grand et charmeur des poètes, mais privé de science vraie'],
                ['Pierre Sandoz (Zola, L\'Œuvre)', 'Le romancier méthodique qui bâtit son cycle par le travail quotidien'],
                ['William Shakespeare (Woolf, III & VI)', 'L\'esprit incandescent et androgyne qui disparaît derrière son œuvre'],
                ['Jane Austen (Woolf, IV)', 'La maîtrise sereine conquise malgré l\'absence de chambre à soi']
              ],
              explain: 'Tu as désormais les figures positives ET négatives de chaque œuvre !'
            },
            {
              type: 'mcq',
              prompt: 'Quel dialogue implicite unit Platon (Rép. X, 607d) et Virginia Woolf (Un lieu à soi) ?',
              options: [
                'Woolf répond au défi de Platon en plaidant en prose que la fiction n\'est pas un jeu futile, mais un outil vital de vérité humaine et d\'émancipation',
                'Woolf demande le bannissement d\'Homère',
                'Platon cite Virginia Woolf',
                'Aucun lien'
              ],
              answer: 0,
              explain: 'Idée de 3e partie ou de conclusion absolument brillante !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette triade des lieux emblématiques du programme 2026-2027 :',
              textBefore: 'Les arcanes de la création se déploient en trois espaces : la cité et l\'estrade chez Platon, l\'atelier chez Zola, et la ',
              textAfter: ' chez Virginia Woolf.',
              choices: ['chambre fermant à clé (le lieu à soi)', 'scène tragique', 'place de la Bourse', 'forêt de Bennecourt'],
              answer: 'chambre fermant à clé (le lieu à soi)',
              explain: 'Trois espaces, trois visions de l\'acte créateur !'
            }
          ]
        },
        {
          id: 'u15_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Section 4 (Woolf Complet)', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS WOOLF — Associe chaque citation / concept à son chapitre :',
              pairs: [
                ['« On ne peut bien penser… si l\'on n\'a pas bien dîné »', 'Chapitre I (Oxbridge vs Fernham)'],
                ['Miroir grossissant & 500 £', 'Chapitre II (British Museum)'],
                ['Judith Shakespeare, toile d\'araignée & incandescence', 'Chapitre III'],
                ['Esprit androgyne & « liberté intellectuelle dépend des choses matérielles »', 'Chapitre VI']
              ],
              explain: 'Toute l\'ossature d\'*Un lieu à soi* est verrouillée !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS WOOLF — Quelle synthèse rend le mieux justice à toute la richesse d\'Un lieu à soi ?',
              options: [
                'Un pamphlet affirmant que l\'argent suffit à produire des chefs-d\'œuvre.',
                'Un essai-fiction qui démontre que la création exige d\'abord des bases matérielles et une lignée historique (500 £, lieu clos, Aphra Behn), afin que l\'esprit libéré de la rancœur atteigne l\'incandescence et l\'androgynie.',
                'Une biographie historique de Judith, la vraie sœur de Shakespeare.',
                'Un traité condamnant le roman au profit de la poésie.'
              ],
              answer: 1,
              explain: 'Synthèse parfaite, équilibrée et nuancée !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS WOOLF — Repère la seule affirmation erronée :',
              lines: [
                'Le titre prescrit au programme est Un lieu à soi (traduction de Marie Darrieussecq).',
                'Aphra Behn (XVIIe s.) représente le tournant où une femme gagne pour la première fois sa vie par l\'écriture.',
                'La narratrice estime que « Chloé aimait Olivia » est une phrase banale qui répète la tradition masculine.',
                'Woolf reprend à Coleridge la notion d\'« esprit androgyne » pour dépasser la crispation identitaire.'
              ],
              answer: 2,
              explain: 'C\'est au contraire une **rupture historique révolutionnaire** (chap. V) qui ouvre un continent littéraire inexploré !'
            },
            {
              type: 'order',
              prompt: '👑 BOSS WOOLF — Reconstitue le syllogisme final du chapitre VI :',
              answer: ['La liberté intellectuelle', 'dépend des choses matérielles ;', 'la poésie dépend', 'de la liberté intellectuelle.'],
              distractors: ['donc les pauvres ne doivent pas lire.'],
              explain: 'SECTION 4 MAÎTRISÉE ! Tu connais maintenant les 3 œuvres au programme sur le bout des doigts. Cap sur la Méthodologie Concours & le Marathon Major X-ENS !'
            }
          ]
        }
      ]
    }
  ];
});
