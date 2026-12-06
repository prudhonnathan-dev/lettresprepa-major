// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 1 : Section 1 — Unités 1 à 4)
// Thème « Les arcanes de la création » & Platon, Ion (530a–542b)
// 4 Unités · 24 Leçons + 4 Coffres · 96 Questions variées (7 types interactifs)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART1 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 1 — ANATOMIE DU THÈME « LES ARCANES DE LA CRÉATION »
    // =========================================================================
    {
      id: 'u1',
      num: 1,
      section: 1,
      sectionTitle: 'Section 1 · Le Thème & Platon : Ion',
      title: 'Anatomie du thème : Les arcanes de la création',
      subtitle: 'Programme officiel 2026-2027, étymologie, 3 focales et tensions fondatrices.',
      color: '#E53935',
      colorDark: '#B71C1C',
      chapterId: 'ch1',
      nodes: [
        {
          id: 'u1_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Le programme officiel BO 2026-2027', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque œuvre officielle 2026-2027 à sa traduction ou son repère exact :',
              pairs: [
                ['Platon, Ion', 'Traduction de Monique Canto'],
                ['Platon, La République (livre X)', '595a–608b · trad. Georges Leroux'],
                ['Émile Zola, L\'Œuvre', '1886 · 14e tome des Rougon-Macquart'],
                ['Virginia Woolf, Un lieu à soi', '1929 · trad. Marie Darrieussecq']
              ],
              explain: 'L\'arrêté du 22 avril 2026 (BO n° 21 du 21 mai 2026) prescrit ces éditions et traductions exactes. Cite toujours « Un lieu à soi » et non « Une chambre à soi ».'
            },
            {
              type: 'mcq',
              prompt: 'Quelle partie du livre X de La République de Platon est STRICTEMENT au programme ?',
              options: [
                'L\'intégralité du livre X, y compris le mythe d\'Er',
                'Uniquement la section 595a–608b (critique de la mimèsis et de la poésie)',
                'Uniquement l\'allégorie de la Caverne',
                'La section 608c–621d sur l\'immortalité de l\'âme'
              ],
              answer: 1,
              explain: 'Piège majeur ! Le programme s\'arrête strictement en **608b**. L\'immortalité de l\'âme et le mythe d\'Er sont hors-programme.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est l\'étymologie exacte du mot « arcane » (du latin arcanum) ?',
              options: [
                'De arcus (l\'arc qui vise une cible lointaine)',
                'De arca (le coffre fermé qui renferme un secret réservé aux initiés)',
                'De arkhè (le commandement politique en grec)',
                'De ars (la technique artisanale romaine)'
              ],
              answer: 1,
              explain: 'Arcanum vient d\'**arca** (coffre, boîte close). En dissertation, exploite ce double sens : **mystère sacré impénétrable** vs **coulisses cachées** (atelier, argent, société).'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la formulation précise des trois focales complémentaires du corpus :',
              answer: ['Platon interroge la vérité et le don,', 'Zola dramatise le labeur et la folie,', 'Woolf dévoile les conditions matérielles.'],
              distractors: ['Aristote défend la catharsis,'],
              explain: 'Trois focales : **métaphysique/épistémologique** (Platon), **psychologique/physiologique** (Zola), **sociologique/matérialiste** (Woolf).'
            }
          ]
        },
        {
          id: 'u1_n2', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Double sens d\'« arcane » & « création »', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque régime du mot « création » à l\'auteur qui l\'incarne le mieux :',
              pairs: [
                ['Privilège divin (phutourgos) vs imitation humaine', 'Platon (République X)'],
                ['Lutte sanglante et rivalité prométhéenne avec Dieu', 'Zola (Claude Lantier)'],
                ['Pratique ancrée dans l\'argent, un lieu et une lignée', 'Woolf (Un lieu à soi)'],
                ['Transmission magnétique venue des Muses', 'Platon (Ion)']
              ],
              explain: 'Le thème fait passer la création du ciel divin (Platon) au drame de l\'atelier (Zola) puis au sol économique et social (Woolf).'
            },
            {
              type: 'fill',
              prompt: 'Complète cette phrase d\'analyse conceptuelle d\'introduction :',
              textBefore: 'Les « arcanes de la création » désignent à la fois le mystère impénétrable du génie et les ',
              textAfter: ' que l\'œuvre achevée dissimule au spectateur.',
              choices: ['coulisses matérielles et laborieuses', 'règles de grammaire', 'lois de la physique', 'archives militaires'],
              answer: 'coulisses matérielles et laborieuses',
              explain: 'C\'est l\'ambiguïté d\'or du titre du programme : mystère d\'en haut (secret sacré) vs coulisses d\'en bas (ratures, fêlure, 500 £).'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi le pluriel « LES arcanes » (masculin) est-il significatif ?',
              options: [
                'Parce que le mot ne s\'emploie qu\'au féminin singulier',
                'Parce qu\'il existe plusieurs secrets hétérogènes (métaphysiques, techniques, psychologiques, sociaux) derrière une œuvre',
                'Parce qu\'il désigne uniquement les 22 lames du tarot',
                'Parce que chaque œuvre contient une énigme policière'
              ],
              answer: 1,
              explain: 'Attention au genre : **un arcane** (masculin !). Le pluriel invite à refuser toute explication monocausale de la création.'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase qui contient une erreur factuelle ou de genre grammatical :',
              lines: [
                'Le thème 2026-2027 confronte un dialogue antique, un roman naturaliste et un essai moderniste.',
                'Ces arcanes mystérieuses de la création résistent à l\'analyse purement rationnelle.',
                'Chez Platon, la poésie est examinée tant sous l\'angle de l\'inspiration que de l\'imitation.',
                'Virginia Woolf déplace l\'enquête du mystère du génie vers ses conditions matérielles.'
              ],
              answer: 1,
              explain: 'Faute de genre classique ! **Arcane est MASCULIN** : on écrit « **ces arcanes mystérieux** » (un arcane, des arcanes secrets).'
            }
          ]
        },
        {
          id: 'u1_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Thème', xp: 25, gems: 20
        },
        {
          id: 'u1_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux clichés sur la création', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase-cliché ou fautive dans cette amorce de copie MPSI :',
              lines: [
                'Depuis la nuit des temps, les hommes créent des œuvres d\'art pour exprimer leurs sentiments.',
                'Pourtant, l\'acte créateur demeure entouré d\'une opacité qui intrigue philosophes et écrivains.',
                'Dans Ion, Platon doute même que le poète comprenne rationnellement ce qu\'il compose.',
                'Zola et Woolf montrent chacun à leur manière les coulisses concrètes de ce mystère.'
              ],
              answer: 0,
              explain: 'Bannis à jamais « **Depuis la nuit des temps…** » ! Une amorce de Major part d\'un paradoxe précis, d\'une étymologie ou d\'une scène saisissante du corpus.'
            },
            {
              type: 'mcq',
              prompt: 'Un élève écrit en introduction : « Nous étudierons la création d\'abord chez Platon, puis chez Zola, enfin chez Woolf. » Quel diagnostic pose le jury ?',
              options: [
                'Plan clair et équilibré, 16/20 garanti',
                'Plan tiroir rédhibitoire (juxtaposition sans confrontation), note plafonnée autour de 8–9/20',
                'Plan recommandé uniquement à Mines-Ponts',
                'Plan obligatoire au CCINP'
              ],
              answer: 1,
              explain: 'Le **plan tiroir par œuvre** est l\'ennemi n° 1 en CPGE scientifique. Chaque grande partie (I, II, III) doit confronter les 3 œuvres autour d\'une idée !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque grande tension du programme à deux œuvres qui s\'opposent frontalement :',
              pairs: [
                ['Fiction mensongère vs Fiction révélatrice', 'République X vs Un lieu à soi (chap. I)'],
                ['Génie incomplet vs Travail salvateur', 'Claude Lantier vs Pierre Sandoz'],
                ['Poète instrument du dieu vs Rivalité avec Dieu', 'Ion (534d) vs Claude (chap. III)'],
                ['Génie solitaire vs Lignée collective', 'Mythe romantique vs Woolf (chap. IV)']
              ],
              explain: 'Maîtriser ces oppositions directes te permet de bâtir des transitions lumineuses entre tes paragraphes.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle différence distingue le programme des prépas scientifiques classiques (MPSI/MP, PCSI/PC…) et celui des prépas ATS en 2026-2027 ?',
              options: [
                'Aucune différence',
                'Les ATS étudient Platon et Zola uniquement (sans Virginia Woolf)',
                'Les ATS étudient uniquement Woolf',
                'Les MPSI n\'étudient pas La République'
              ],
              answer: 1,
              explain: 'L\'article 2 de l\'arrêté du 22 avril 2026 précise qu\'en ATS seules les œuvres 1 et 2 (Platon et Zola) sont au programme ; en MPSI/MP, les 3 œuvres sont obligatoires.'
            }
          ]
        },
        {
          id: 'u1_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Couples conceptuels & Micro-problématique', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Relie chaque couple conceptuel à la question philosophique qu\'il ouvre :',
              pairs: [
                ['Inspiration / Technè', 'Le créateur sait-il rationnellement ce qu\'il fait ?'],
                ['Esprit / Matière', 'La liberté de créer dépend-elle de l\'argent et d\'un lieu ?'],
                ['Art / Vie', 'Faut-il sacrifier son existence à son œuvre ?'],
                ['Moi / Universel', 'Faut-il s\'oublier soi-même pour atteindre la grandeur ?']
              ],
              explain: 'Ces 4 couples conceptuels structurent une immense majorité des sujets de dissertation.'
            },
            {
              type: 'order',
              prompt: 'Construis une problématique de Major sur les « arcanes de la création » :',
              answer: ['Si créer semble relever d\'un mystère ineffable,', 'les coulisses matérielles et laborieuses', 'ne démentent-elles pas le mythe du don pur ?'],
              distractors: ['Dans quelle mesure la création existe-t-elle ?'],
              explain: 'Une vraie problématique pose une **tension** (concession « Si… » + renversement paradoxal « ne… pas ? »), jamais une question plate.'
            },
            {
              type: 'mini_redact',
              prompt: 'Défi Micro-Rédaction : en 10 à 28 mots maximum, explique le double sens du mot « arcanes » dans le thème 2026-2027.',
              sourceExcerpt: 'Rappel : arcanum (d\'arca, coffre secret) désigne à la fois un mystère impénétrable et des coulisses cachées (atelier, conditions matérielles).',
              minWords: 10,
              maxWords: 28,
              requiredGroups: [
                { concept: 'mystère / secret', words: ['mystere', 'secret', 'inspiration', 'sacre', 'inexplicable'] },
                { concept: 'coulisses / travail / matière', words: ['coulisse', 'travail', 'atelier', 'materiel', 'social', 'condition', 'labeur', 'fabri'] }
              ],
              modelAnswer: 'Les arcanes de la création désignent à la fois un mystère inspiré impénétrable et les coulisses matérielles, laborieuses et sociales dissimulées derrière l\'œuvre achevée.',
              explain: 'Excellente gymnastique de synthèse ! Formuler cette dualité en une phrase nette dès l\'introduction marque immédiatement des points.'
            },
            {
              type: 'mcq',
              prompt: 'Parmi ces trois genres littéraires, lequel N\'EST PAS représenté dans le corpus 2026-2027 ?',
              options: [
                'Le dialogue philosophique (Platon)',
                'Le roman naturaliste (Zola)',
                'L\'essai-conférence moderniste (Woolf)',
                'La tragédie en vers (théâtre)'
              ],
              answer: 3,
              explain: 'Le corpus associe **dialogue philosophique**, **roman** et **essai** — trois genres en prose qui mettent chacun la création en abyme dans leur propre forme.'
            }
          ]
        },
        {
          id: 'u1_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Premiers croisements Platon × Zola × Woolf', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel point commun caché rapproche Ion (535e), Claude Lantier et la narratrice de Woolf ?',
              options: [
                'Tous trois refusent de toucher le moindre argent',
                'Tous trois révèlent, de manières opposées, le poids des réalités financières dans la vie de l\'artiste',
                'Tous trois écrivent des romans naturalistes',
                'Tous trois bannissent la poésie de la cité'
              ],
              answer: 1,
              explain: 'Pont de Major ! Ion compte sa **recette** (535e), Claude sombre quand sa **rente** s\'épuise (IX), Woolf fait de **500 £** la clé de la liberté (II).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque métaphore célèbre à son œuvre exacte :',
              pairs: [
                ['La pierre d\'Héraclée (aimant)', 'Platon, Ion (533d)'],
                ['Le miroir promené de tous côtés', 'Platon, République X (596d)'],
                ['La lutte contre l\'Ange', 'Zola, L\'Œuvre (chap. IX)'],
                ['La toile d\'araignée attachée à la vie', 'Woolf, Un lieu à soi (chap. III)']
              ],
              explain: 'Quatre métaphores matricielles à connaître sur le bout des doigts pour illustrer et analyser la création !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette confrontation rapide sur le statut du créateur :',
              textBefore: 'Alors que dans Ion le poète est dépossédé par un dieu, Claude Lantier dans L\'Œuvre revendique une ambition démiurgique : « faire des hommes, la seule façon d\'être ',
              textAfter: ' » (chap. III).',
              choices: ['Dieu', 'libre', 'riche', 'philosophe'],
              answer: 'Dieu',
              explain: 'Contraste saisissant entre l\'Antiquité platonicienne (le dieu seul crée) et la modernité prométhéenne incarnée par Claude.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la forme même des trois œuvres répond-elle au thème des arcanes de la création ?',
              options: [
                'Parce qu\'elles sont toutes écrites au XIXe siècle',
                'Parce que chacune met en scène sa propre genèse : maïeutique dialoguée (Platon), mise en abyme du romancier Sandoz (Zola), pensée en train de se faire au « je » fictif (Woolf)',
                'Parce qu\'elles contiennent toutes des recettes techniques de peinture',
                'Parce qu\'elles sont anonymes'
              ],
              answer: 1,
              explain: 'Réflexe X-ENS : ne jamais séparer le fond de la **forme réflexive** de chaque œuvre.'
            }
          ]
        },
        {
          id: 'u1_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 1', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle phrase présente sans aucune erreur les trois œuvres du thème 2026-2027 ?',
              options: [
                'Ion et La République (livre X, 595a–608b) de Platon, L\'Œuvre d\'Émile Zola, et Un lieu à soi de Virginia Woolf (trad. Marie Darrieussecq).',
                'Ion et le mythe d\'Er de Platon, L\'Œuvre de Balzac, et Une chambre à soi de Virginia Woolf.',
                'Le Banquet de Platon, L\'Œuvre d\'Émile Zola, et Un lieu à soi de Virginia Woolf.',
                'Ion et La République (livre VII) de Platon, L\'Assommoir de Zola, et Un lieu à soi de Woolf.'
              ],
              answer: 0,
              explain: 'Parfait ! C\'est le socle bibliographique exact du BO n° 21 du 21 mai 2026.'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur l\'unique affirmation FAUSSE dans ce bilan de synthèse :',
              lines: [
                'Arcane vient du latin arca (coffre) et est un nom masculin.',
                'Les trois œuvres adoptent trois focales : métaphysique (Platon), psychologique/esthétique (Zola), sociologique (Woolf).',
                'Dans les trois œuvres, la création artistique est finalement condamnée comme une imposture inutile.',
                'Une dissertation CPGE doit confronter les trois œuvres au sein de chaque grande partie.'
              ],
              answer: 2,
              explain: 'Faux ! Si Platon critique la mimèsis (tout en laissant une porte ouverte en 607d), Zola affirme la grandeur obstinée du travail (Sandoz) et Woolf célèbre la création émancipatrice et incandescente.'
            },
            {
              type: 'word_count',
              prompt: '👑 BOSS — Premiers pas Décompte CPGE : combien de mots compte le titre complet « Les arcanes de la création : l\'art et l\'œuvre » ?',
              sample: 'Les arcanes de la création : l\'art et l\'œuvre',
              options: [8, 9, 10, 11],
              answer: 10,
              explain: 'Décompte CPGE = **10 mots** : Les (1) arcanes (2) de (3) la (4) création (5) [: = 0] l\' (6) art (7) et (8) l\' (9) œuvre (10). Chaque apostrophe d\'élision sépare 2 mots !'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Associe chaque formule célèbre à son auteur exact :',
              pairs: [
                ['« chose légère, ailée, sacrée »', 'Platon (Ion, 534b)'],
                ['« de trois rangs après le roi et la vérité »', 'Platon (République X, 597e)'],
                ['« Allons travailler. »', 'Émile Zola (L\'Œuvre, chap. XII)'],
                ['« la liberté intellectuelle dépend des choses matérielles »', 'Virginia Woolf (Un lieu à soi, chap. VI)']
              ],
              explain: 'Unité 1 verrouillée ! Tu possèdes la carte globale du programme 2026-2027.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 2 — PLATON, ION I (530a–535a) : TECHNÈ & PIERRE D'HÉRACLÉE
    // =========================================================================
    {
      id: 'u2',
      num: 2,
      section: 1,
      sectionTitle: 'Section 1 · Le Thème & Platon : Ion',
      title: 'Platon, Ion I : la technè et la pierre aimantée',
      subtitle: 'De 530a à 535a : le rhapsode d\'Éphèse, le test de la technè et la chaîne des inspirés.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch2',
      nodes: [
        {
          id: 'u2_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Qui est Ion ? (530a–531a)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est exactement la profession d\'Ion d\'Éphèse ?',
              options: [
                'Poète épique rival d\'Homère',
                'Rhapsode : récitant professionnel et commentateur public d\'Homère',
                'Général athénien vainqueur à Épidaure',
                'Sculpteur et peintre de vases'
              ],
              answer: 1,
              explain: 'Ne confonds JAMAIS rhapsode et poète ! Ion ne compose pas de poèmes : il récite et commente Homère dans les concours (ici après sa victoire à **Épidaure** aux fêtes d\'Asclépios).'
            },
            {
              type: 'fill',
              prompt: 'Complète la définition du rhapsode formulée par Socrate dès 530c :',
              textBefore: 'Le rhapsode doit comprendre la pensée du poète et non seulement ses vers, car il est l\'',
              textAfter: ' (hermèneus) du poète auprès des auditeurs.',
              choices: ['interprète', 'rival', 'juge politique', 'censeur'],
              answer: 'interprète',
              explain: 'D\'où la célèbre formule en 535a : les poètes étant interprètes des dieux, les rhapsodes sont des **« interprètes d\'interprètes »**.'
            },
            {
              type: 'mcq',
              prompt: 'Face à la question décisive de Socrate (531a) — son talent s\'étend-il à Hésiode et Archiloque ? — que répond Ion ?',
              options: [
                'Oui, il commente brillamment toute la poésie grecque',
                'Non, il ne s\'intéresse qu\'à Homère, et cela lui paraît suffisant',
                'Il préfère Hésiode à Homère',
                'Il refuse de répondre et quitte l\'agora'
              ],
              answer: 1,
              explain: 'C\'est l\'aveu initial qui va piéger Ion ! En reconnaissant qu\'il s\'endort dès qu\'on parle d\'un autre poète qu\'Homère (532b-c), il ruine sa prétention à posséder une `technè`.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque repère du début d\'Ion (530a–531a) à son rôle :',
              pairs: [
                ['Épidaure (fêtes d\'Asclépios)', 'Concours où Ion vient de remporter le 1er prix'],
                ['Les Panathénées', 'Prochain grand concours athénien visé par Ion'],
                ['Hésiode et Archiloque', 'Autres poètes sur lesquels Ion est muet'],
                ['Métrodore, Stésimbrote, Glaucon', 'Commentateurs d\'Homère qu\'Ion prétend surpasser']
              ],
              explain: 'L\'ouverture met en lumière la **vanité** d\'Ion (habits splendides, couronne d\'or), préparant l\'ironie socratique.'
            }
          ]
        },
        {
          id: 'u2_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'L\'épreuve de la technè (531a–533c)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel principe logique Socrate démontre-t-il en 531d–532c grâce à l\'arithméticien et au médecin ?',
              options: [
                'Chaque poète invente une science nouvelle',
                'Quiconque possède véritablement un art (technè) sait juger TOUS ceux qui parlent du même domaine (bien ou mal)',
                'La poésie est supérieure aux mathématiques',
                'Seuls les poètes peuvent juger les médecins'
              ],
              answer: 1,
              explain: 'Un véritable savoir porte sur un **tout unifié** : celui qui sait compter juge tous les calculateurs ; donc si Ion possédait l\'art poétique, il jugerait Hésiode comme Homère.'
            },
            {
              type: 'fill',
              prompt: 'Complète le diagnostic célèbre de Socrate en 532c :',
              textBefore: '« Tu es incapable de parler d\'Homère par ',
              textAfter: ' et par science (epistèmè). »',
              ref: 'Ion, 532c',
              choices: ['art (technè)', 'inspiration', 'mémoire', 'hasard'],
              answer: 'art (technè)',
              explain: 'Formule cardinale de l\'Ion (532c) : `technè` (savoir-faire méthodique) et `epistèmè` (science) font tous deux défaut au rhapsode.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue le raisonnement par l\'absurde de Socrate sur la peinture et la sculpture (532e–533b) :',
              answer: ['Personne ne sait juger', 'le seul peintre Polygnote', 'en restant muet devant', 'tous les autres peintres.'],
              distractors: ['car Polygnote est un dieu.'],
              explain: 'Socrate cite **Polygnote** (peintre), **Dédale** (sculpteur), **Orphée** (musicien) et **Phémios** (rhapsode) pour prouver que la compétence d\'un art est universelle dans son domaine.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle attitude ironique Socrate adopte-t-il en 532d face à Ion ?',
              options: [
                'Il se déclare meilleur poète qu\'Homère',
                'Il feint d\'être un simple « profane » qui ne dit que la vérité face aux « savants » que seraient rhapsodes et poètes',
                'Il insulte publiquement Homère',
                'Il propose de payer Ion pour des leçons'
              ],
              answer: 1,
              explain: 'C\'est l\'**ironie socratique** (*eirôneia*) : la fausse modestie de Socrate (« simple profane ») rend d\'autant plus cinglante la démolition de la suffisance d\'Ion.'
            }
          ]
        },
        {
          id: 'u2_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de la Pierre d\'Héraclée', xp: 25, gems: 20
        },
        {
          id: 'u2_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'L\'aimant et les abeilles des Muses (533c–535a)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Comment Socrate explique-t-il en 533d le pouvoir d\'Ion puisqu\'il ne s\'agit pas d\'une technè ?',
              options: [
                'Par un entraînement secret appris à Éphèse',
                'Par une « puissance divine » (theia dunamis) comparable à la pierre d\'Héraclée (aimant)',
                'Par une tromperie délibérée envers le public',
                'Par l\'hérédité familiale d\'Ion'
              ],
              answer: 1,
              explain: 'Cœur du dialogue (533d–e) : la pierre que le peuple nomme **pierre d\'Héraclée** (et Euripide **pierre de Magnésie**) attire des anneaux de fer et leur transmet sa force magnétique.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue la célèbre formule de Socrate sur la nature du poète (Ion, 534b) :',
              answer: ['Le poète est chose', 'légère, ailée et sacrée,', 'et il ne peut créer', 'avant d\'être hors de lui.'],
              distractors: ['grâce à sa raison calculatrice.'],
              explain: 'Citation incontournable (534b) ! Note son ambiguïté : magnifique sur le plan poétique, mais impitoyable sur le plan cognitif (perte de l\'intellect, *nous*).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque comparaison poétique de 533e–534b à ce qu\'elle illustre :',
              pairs: [
                ['Les Corybantes', 'Dansent hors de leur bon sens sous l\'emprise d\'un dieu'],
                ['Les Bacchantes', 'Puisent le lait et le miel aux fleuves seulement quand elles sont possédées'],
                ['Les abeilles', 'Butinent le miel dans les jardins des Muses pour apporter leurs chants'],
                ['Les anneaux de fer', 'Se transmettent en chaîne la force de la pierre aimantée']
              ],
              explain: 'Toutes ces images convergent vers une même thèse : **la source de la création est extérieure au créateur**.'
            },
            {
              type: 'mcq',
              prompt: 'Que démontre la spécialisation des poètes dans un seul genre (dithyrambe, éloge, épopée, ïambe — 534c) ?',
              options: [
                'Qu\'ils choisissent librement le genre le plus rentable',
                'Que chaque poète ne réussit que là où la Muse le pousse, preuve qu\'il agit par dispensation divine (theia moira) et non par art',
                'Que les genres poétiques se valent tous',
                'Qu\'Homère a écrit des tragédies'
              ],
              answer: 1,
              explain: 'Si la poésie était une `technè`, le poète habile dans un genre le serait dans tous les autres — argument symétrique au cas d\'Ion face à Homère et Hésiode.'
            }
          ]
        },
        {
          id: 'u2_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Tynnichos & Pièges de lecture (534d–535a)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pourquoi Socrate cite-t-il l\'exemple de Tynnichos de Chalcis en 534d–e ?',
              options: [
                'Parce que Tynnichos a composé cent épopées parfaites grâce à un travail acharné',
                'Parce que ce poète par ailleurs médiocre a composé un seul péan admirable — preuve que le dieu chante à travers le plus faible instrument humain',
                'Parce que Tynnichos était le maître de rhétorique d\'Ion',
                'Parce que Tynnichos a critiqué Homère'
              ],
              answer: 1,
              explain: 'Tynnichos de Chalcis est l\'argument-massue de Socrate : « c\'est le dieu même qui les dit et qui nous parle par leur bouche » (534d).'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase qui contient une erreur de lecture sur Ion (530a–535a) :',
              lines: [
                'Dans Ion, Socrate démontre que le rhapsode ne parle pas d\'Homère par technè ni par epistèmè.',
                'La pierre d\'Héraclée illustre la transmission magnétique de la puissance divine jusqu\'au public.',
                'En qualifiant le poète de « chose légère, ailée, sacrée », Platon fait du poète le véritable maître rationnel de son œuvre.',
                'Le rhapsode est défini en 535a comme un « interprète d\'interprètes ».'
              ],
              answer: 2,
              explain: 'Contresens classique ! En 534b, le poète n\'est **aucunement** le maître rationnel de son œuvre : il ne crée qu\'à condition d\'être privé de son intellect (*nous*).'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'enchaînement de 534e–535a :',
              textBefore: 'Les poètes ne sont que les interprètes des dieux ; par conséquent, vous autres rhapsodes, vous êtes des ',
              textAfter: '.',
              ref: 'Ion, 535a',
              choices: ['interprètes d\'interprètes', 'créateurs originels', 'philosophes inspirés', 'gardiens de la cité'],
              answer: 'interprètes d\'interprètes',
              explain: 'Remarque le parallèle souterrain avec le « troisième rang » de *La République* X : déjà dans *Ion*, le rhapsode est à distance redoublée de la source divine !'
            },
            {
              type: 'mini_redact',
              prompt: 'Explique en 12 à 30 mots pourquoi l\'exemple de Tynnichos de Chalcis (534d) prouve que la poésie ne vient pas d\'un art humain.',
              sourceExcerpt: 'Tynnichos, poète médiocre, n\'a composé qu\'un unique péan célèbre : le dieu a choisi le plus faible instrument pour révéler que les beaux chants sont divins.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: 'médiocrité / un seul poème', words: ['mediocre', 'seul', 'unique', 'pean', 'faible', 'ordinaire'] },
                { concept: 'origine divine / pas humaine', words: ['dieu', 'divin', 'muse', 'humain', 'bouche', 'instrument'] }
              ],
              modelAnswer: 'Tynnichos, poète médiocre auteur d\'un seul péan sublime, prouve que le dieu parle à travers le plus faible humain afin de manifester l\'origine divine des beaux poèmes.',
              explain: 'Parfait ! C\'est exactement la concision analytique attendue dans un paragraphe AEIC de dissertation.'
            }
          ]
        },
        {
          id: 'u2_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Croisements : l\'Aimant face à Zola et Woolf', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'En dissertation sur « Inspiration et travail », comment confronter l\'aimant de l\'Ion (533d) à Sandoz dans L\'Œuvre ?',
              options: [
                'Sandoz croit lui aussi à la possession divine passive',
                'À la passivité inspirée du poète-anneau platonicien, Sandoz oppose une création conquise par le labeur quotidien obstiné (« Allons travailler »)',
                'Sandoz est un rhapsode grec',
                'Il n\'y a aucun lien possible'
              ],
              answer: 1,
              explain: 'Opposition frontale : **réception verticale passive** (aimant, *theia moira*) VS **production horizontale laborieuse** (table de travail de Sandoz).'
            },
            {
              type: 'mcq',
              prompt: 'Quel rapprochement NUANCÉ peut-on opérer entre « chose légère, ailée, sacrée » (Ion, 534b) et l\'« esprit incandescent » de Woolf (chap. III) ?',
              options: [
                'Tous deux désignent un état créateur d\'oubli du moi ordinaire, mais là où Platon prive le poète de sa raison par un dieu, Woolf profane cet état et l\'ancre dans des conditions matérielles concrètes',
                'Woolf reprend exactement la théorie des Muses grecques',
                'Platon affirme que le poète a besoin de 500 livres',
                'Les deux concepts sont strictement synonymes'
              ],
              answer: 0,
              explain: 'Nuance de calibre X-ENS ! L\'incandescence est une version **profane et libérée** de l\'extase créatrice : plus de dieu extérieur, mais un esprit purgé de ses entraves.'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque maillon de la chaîne aimantée (Ion, 533d–536a) à son rôle exact :',
              pairs: [
                ['La pierre d\'Héraclée', 'La Muse / le Dieu (source unique)'],
                ['Le 1er anneau', 'Le poète (Homère)'],
                ['L\'anneau intermédiaire', 'Le rhapsode ou l\'acteur (Ion)'],
                ['Le dernier anneau', 'Le spectateur ému dans le public']
              ],
              explain: 'Retiens cette chaîne à 4 maillons : elle est mobilisable aussi bien sur l\'origine de l\'œuvre que sur le rôle du public !'
            },
            {
              type: 'mcq',
              prompt: 'Dans l\'Ion, Socrate dit-il qu\'Homère est un mauvais poète ?',
              options: [
                'Oui, il juge Homère médiocre',
                'Non : dès 530b, Homère est qualifié de « meilleur et plus divin des poètes » — ce qui est contesté, c\'est le savoir rationnel du rhapsode et du poète',
                'Oui, il lui préfère Archiloque',
                'Socrate refuse de nommer Homère'
              ],
              answer: 1,
              explain: 'Piège évité ! Platon ne nie jamais la **beauté** d\'Homère ; il conteste que cette beauté procède d\'un **savoir** (*technè*/*epistèmè*).'
            }
          ]
        },
        {
          id: 'u2_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 2', xp: 40,
          questions: [
            {
              type: 'order',
              prompt: '👑 BOSS — Remets dans l\'ordre chronologique exact les 4 étapes de la première moitié d\'Ion (530a–535a) :',
              answer: ['Victoire d\'Ion à Épidaure (530a)', 'Ion avoue ne parler que d\'Homère (531a)', 'Diagnostic : ni technè ni epistèmè (532c)', 'Métaphore de la pierre aimantée et de Tynnichos (533d–534e)'],
              distractors: ['Bannissement d\'Homère de la cité'],
              explain: 'Tu maîtrises la charpente exacte de 530a–535a avec ses repères Stephanus !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète avec la référence Stephanus exacte :',
              textBefore: 'La formule « le poète est chose légère, ailée et sacrée » se situe dans l\'Ion en ',
              textAfter: '.',
              choices: ['534b', '530a', '542b', '597e'],
              answer: '534b',
              explain: '534b = le cœur lyrique et ambigu de l\'Ion ! (597e appartient à *La République*, livre X.)'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Pourquoi le don d\'Ion s\'éveille-t-il pour Homère et s\'endort-il pour Hésiode (532b-c) ?',
              options: [
                'Parce qu\'Ion n\'a jamais lu Hésiode',
                'Parce qu\'il est suspendu à Homère comme un anneau aimanté à un autre, sans posséder un art universel de la poésie',
                'Parce qu\'Hésiode écrit en prose',
                'Parce qu\'Ion feint de dormir par stratégie'
              ],
              answer: 1,
              explain: 'C\'est l\'explication par l\'aimant (confirmée en 536b-c) : comme les Corybantes ne réagissent qu\'à l\'air de leur dieu, Ion ne vibre qu\'au nom d\'Homère.'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule affirmation FAUSSE :',
              lines: [
                'Euripide appelle l\'aimant « pierre de Magnésie » et la plupart des gens « pierre d\'Héraclée » (533d).',
                'Le verbe enthousiazein renvoie au fait d\'avoir le dieu en soi.',
                'Tynnichos de Chalcis a composé de nombreux chefs-d\'œuvre grâce à sa science poétique.',
                'Un art (technè) permet toujours de juger aussi bien ce qui est bien fait que ce qui est mal fait dans son domaine.'
              ],
              answer: 2,
              explain: 'Tynnichos n\'a composé qu\'**un seul** poème digne de mémoire, précisément **sans** science poétique !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 3 — PLATON, ION II (535a–542b) : RECETTE, STRATÈGE & IRONIE
    // =========================================================================
    {
      id: 'u3',
      num: 3,
      section: 1,
      sectionTitle: 'Section 1 · Le Thème & Platon : Ion',
      title: 'Platon, Ion II : transe, recette, stratège et Protée',
      subtitle: 'De 535a à 542b : le paradoxe de la recette, l\'objet propre des arts et le piège final.',
      color: '#0099E5',
      colorDark: '#0077B5',
      chapterId: 'ch2',
      nodes: [
        {
          id: 'u3_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Le rhapsode hors de lui & sa recette (535a–536d)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quels symptômes physiques Ion avoue-t-il éprouver en récitant les scènes pathétiques ou terribles d\'Homère (535c) ?',
              options: [
                'Il reste totalement impassible et froid',
                'Ses yeux s\'emplissent de larmes, ses cheveux se dressent d\'effroi et son cœur bondit',
                'Il perd complètement la voix',
                'Il s\'endort sur l\'estrade'
              ],
              answer: 1,
              explain: 'Socrate utilise cet aveu (535d) : pleurer et trembler en pleine fête, couronné d\'or, devant vingt mille amis bienveillants prouve qu\'Ion n\'est pas dans son bon sens !'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'aveu savoureux d\'Ion en 535e du haut de son estrade :',
              textBefore: '« Si je les fais pleurer, je rirai, moi, de ',
              textAfter: ' ; si je les fais rire, je pleurerai de l\'argent perdu. »',
              ref: 'Ion, 535e',
              choices: ['la recette que je ferai', 'la gloire d\'Homère', 'l\'approbation des dieux', 'la victoire de Socrate'],
              answer: 'la recette que je ferai',
              explain: 'Pépite de niveau Major ! Au cœur même de la prétendue transe divine, Ion garde un œil lucide sur sa caisse : **possession et calcul économique coexistent**.'
            },
            {
              type: 'mcq',
              prompt: 'Comment Ion réagit-il finalement en 536d lorsque Socrate lui dit qu\'il est possédé et hors de sens ?',
              options: [
                'Il acquiesce avec joie immédiatement',
                'Il résiste : il serait bien surpris qu\'on le persuade qu\'il est en délire quand il loue Homère',
                'Il reconnaît n\'avoir jamais lu l\'Iliade',
                'Il propose de réciter Hésiode'
              ],
              answer: 1,
              explain: 'Ion est flatté par le côté « divin », mais vexé d\'être dit « hors de sens » (*mainomenos*). Cette résistance relance le 3e mouvement du dialogue (536d–542b) !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque scène homérique citée en 535b à l\'effet qu\'elle produit :',
              pairs: [
                ['Ulysse bondissant sur le seuil face aux prétendants', 'Scène épique qui transporte l\'âme d\'Ion à Ithaque'],
                ['Achille s\'élançant sur Hector', 'Terreur qui fait dresser les cheveux'],
                ['Malheurs d\'Andromaque, Hécube et Priam', 'Pathos qui remplit les yeux de larmes'],
                ['Vingt mille spectateurs en fête', 'Dernier anneau qui pleure sous le regard calculateur d\'Ion']
              ],
              explain: 'Remarque la maîtrise dramatique de Platon : il fait sentir le pouvoir fascinant de l\'épopée au moment même où il le démonte.'
            }
          ]
        },
        {
          id: 'u3_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Le critère scientifique de l\'objet propre (536d–540d)', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque passage d\'Homère cité par Socrate (537a–539d) au véritable spécialiste qui sait le juger :',
              pairs: [
                ['Conseils de Nestor à Antiloque pour tourner la borne', 'Le cocher (art de conduire les chars)'],
                ['Breuvage préparé par Hécamède pour Machaon blessé', 'Le médecin'],
                ['Plongée d\'Iris comparée au plomb d\'une ligne', 'Le pêcheur'],
                ['Prophétie de Théoclymène et présage de l\'aigle', 'Le devin']
              ],
              explain: 'Principe épistémologique rigoureux (537c–538a) : **chaque art connaît un objet déterminé** ; deux arts différents portent sur des objets différents.'
            },
            {
              type: 'mcq',
              prompt: 'Lorsque Socrate demande à Ion quels passages d\'Homère relèvent finalement en propre du rhapsode (539e), que répond d\'abord Ion ?',
              options: [
                'Aucun passage',
                '« Tous ! » — avant de reculer devant les moqueries de Socrate',
                'Uniquement les passages sur la musique',
                'Uniquement les descriptions de paysages'
              ],
              answer: 1,
              explain: 'Pris au piège, Ion répond d\'abord « Tous » malgré tout ce qu\'il vient de concéder, puis se replie sur « ce qu\'il convient de dire » selon la condition de chaque personnage (540b).'
            },
            {
              type: 'mcq',
              prompt: 'Comment Socrate détruit-il le repli d\'Ion (« savoir ce qu\'il convient de dire à chacun », 540b–c) ?',
              options: [
                'En affirmant que les personnages d\'Homère ne parlent pas',
                'En montrant que le pilote sait mieux que le rhapsode ce que dit un capitaine dans la tempête, le bouvier ce qui calme ses bœufs, et la fileuse ce qui touche à la laine',
                'En disant que seul le philosophe peut parler',
                'En citant un décret d\'Athènes'
              ],
              answer: 1,
              explain: 'Méthode d\'élimination implacable ! Un par un, tous les domaines de parole reviennent à un homme de métier — jusqu\'au dernier retranchement absurde d\'Ion : le général !'
            },
            {
              type: 'fill',
              prompt: 'Complète le principe logique énoncé par Socrate en 537d :',
              textBefore: 'Ce que nous connaissons par un art déterminé, nous ne le connaissons pas par un autre art : à chaque art correspond un ',
              textAfter: ' propre.',
              ref: 'Ion, 537d–538a',
              choices: ['objet', 'dieu', 'public', 'prix'],
              answer: 'objet',
              explain: 'Ce critère parle directement à un esprit scientifique de MPSI : pas d\'objet spécifique délimité = pas de savoir constitué !'
            }
          ]
        },
        {
          id: 'u3_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Protée', xp: 25, gems: 20
        },
        {
          id: 'u3_n3', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Le rhapsode stratège & l\'alternative finale (540d–542b)', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle prétention comique Ion finit-il par revendiquer en 541a–b ?',
              options: [
                'Être le meilleur médecin d\'Athènes',
                'Être le meilleur général (stratège) de toute la Grèce, art qu\'il aurait appris dans Homère',
                'Être le meilleur sculpteur d\'Éphèse',
                'Être plus sage que Socrate en géométrie'
              ],
              answer: 1,
              explain: 'Comble de l\'absurdité dialectique : selon Ion, tout bon rhapsode est automatiquement bon général (sans réciproque !).'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi Socrate cite-t-il Apollodore de Cyzique, Phanosthène d\'Andros et Héraclide de Clazomènes en 541c–d ?',
              options: [
                'Ce sont trois grands poètes tragiques',
                'Ce sont trois étrangers qu\'Athènes a élevés au commandement militaire — réfutant l\'excuse d\'Ion selon laquelle Athènes ne le choisirait pas parce qu\'il est d\'Éphèse',
                'Ce sont trois disciples de Platon',
                'Ce sont trois marchands d\'Épidaure'
              ],
              answer: 1,
              explain: 'Socrate ne laisse aucune échappatoire factuelle à Ion : si Ion savait vraiment commander, Athènes l\'aurait nommé stratège malgré son origine étrangère !'
            },
            {
              type: 'fill',
              prompt: 'À quelle figure mythologique Socrate compare-t-il Ion en 541e parce qu\'il se dérobe sans cesse ?',
              textBefore: 'Comme ',
              textAfter: ', tu prends toutes sortes de formes et te retournes en tous sens jusqu\'à te muer en général pour échapper à ta promesse !',
              ref: 'Ion, 541e',
              choices: ['Protée', 'Ulysse', 'Achille', 'Prométhée'],
              answer: 'Protée',
              explain: '**Protée**, vieillard de la mer capable de changer sans cesse de métamorphose pour ne pas livrer sa vérité — image parfaite du faux savant fuyant la dialectique.'
            },
            {
              type: 'order',
              prompt: 'Reconstitue le piège logique final de Socrate en 541e–542b :',
              answer: ['Si tu possèdes un art et refuses de le montrer,', 'tu es un homme injuste (adikos) ;', 'si tu parles par don divin sans rien savoir,', 'tu es un homme divin.'],
              distractors: ['tu seras couronné stratège d\'Athènes.'],
              explain: 'Ion choisit « il est beaucoup plus beau de passer pour un homme divin » (542b) — aveu inconscient et ironique qu\'il parle **sans rien savoir** !'
            }
          ]
        },
        {
          id: 'u3_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Déjouer l\'ironie socratique (niveau Major)', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase qui commet un contresens sur la fin de l\'Ion (542a–b) :',
              lines: [
                'L\'alternative finale oppose le statut d\'homme injuste (adikos) à celui d\'homme divin.',
                'Ion choisit de passer pour un homme divin par souci de prestige.',
                'À la dernière réplique, Socrate s\'incline donc sincèrement devant le génie supérieur d\'Ion et reconnaît la valeur scientifique de la rhapsodie.',
                'En réalité, obtenir le titre de « divin » par élimination équivaut à concéder que l\'on parle sans technè.'
              ],
              answer: 2,
              explain: 'Piège majeur ! Socrate accorde ironiquement le titre de « divin » **précisément en précisant qu\'Ion n\'a aucun art** (« non par art, mais par don divin »).'
            },
            {
              type: 'mcq',
              prompt: 'Quelle contradiction interne rend l\'aveu de la « recette » (535e) si précieux pour une dissertation sur les arcanes de la création ?',
              options: [
                'Il prouve qu\'Ion ne connaît pas les vers d\'Homère',
                'Il montre qu\'au moment même où l\'artiste se dit « hors de lui », il peut rester calculateur, attentif aux effets sur le public et à son gain matériel',
                'Il prouve que la poésie est gratuite en Grèce antique',
                'Il montre qu\'Ion refuse tout salaire'
              ],
              answer: 1,
              explain: 'Détail de copie 18/20 ! L\'inspiration totale est fissurée de l\'intérieur par le métier de spectacle et l\'intérêt financier (écho direct à Fagerolles/Naudet et Woolf).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 30 mots, explique pourquoi le titre final d\'« homme divin » accordé à Ion (542b) est profondément ironique.',
              sourceExcerpt: 'Socrate pose une alternative : homme injuste (qui cache son art) ou homme divin (qui parle sans rien savoir). Ion choisit « divin » par vanité.',
              minWords: 12,
              maxWords: 30,
              requiredGroups: [
                { concept: 'alternative / choix par élimination', words: ['choix', 'alternative', 'elimination', 'injuste', 'vanite', 'prestige'] },
                { concept: 'absence de savoir / art', words: ['savoir', 'art', 'techne', 'comprendre', 'ignorance', 'rien'] }
              ],
              modelAnswer: 'Obtenu par élimination face au reproche d\'injustice, le titre divin flatte la vanité d\'Ion tout en consacrant ironiquement son absence de savoir et de technè.',
              explain: 'Remarquable ! Un correcteur X-ENS ou Mines-Ponts salue immédiatement cette lecture lucide de l\'ironie socratique.'
            },
            {
              type: 'mcq',
              prompt: 'À quelle question essentielle le dialogue Ion ne répond-il PAS (car il reste aporétique sur ce point) ?',
              options: [
                'Ion est-il originaire d\'Éphèse ?',
                'Existe-t-il un art propre de la beauté littéraire ou de l\'interprétation critique ?',
                'Homère parle-t-il de course de chars ?',
                'La pierre d\'Héraclée attire-t-elle le fer ?'
              ],
              answer: 1,
              explain: 'Dialogue aporétique : Socrate détruit la prétention d\'Ion à juger les *contenus techniques* d\'Homère, mais laisse ouverte la question de savoir s\'il existe un art propre de la forme poétique.'
            }
          ]
        },
        {
          id: 'u3_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Ion face au marché de Zola et aux 500 £ de Woolf', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Compare la figure du « faux créateur / opportuniste » à travers les trois œuvres :',
              pairs: [
                ['Ion surveillant sa recette (535e)', 'Professionnel du spectacle monnayant l\'émotion sans savoir'],
                ['Fagerolles au Salon (L\'Œuvre, X)', 'Artiste habile édulcorant l\'audace de Claude pour plaire et vendre'],
                ['Professeur von X (Un lieu à soi, II)', 'Savant colérique masquant sa soif de pouvoir sous l\'autorité académique'],
                ['Naudet (L\'Œuvre, VII)', 'Spéculateur traitant les toiles comme des titres boursiers']
              ],
              explain: 'Ces quatre figures te fournissent un arsenal redoutable pour tout sujet sur l\'imposture, l\'argent ou le pouvoir !'
            },
            {
              type: 'mcq',
              prompt: 'Compare l\'illusion de toute-puissance d\'Ion (se croyant stratège grâce à Homère) et celle de Claude Lantier (voulant « être Dieu ») :',
              options: [
                'Chez Ion c\'est une vanité comique fondée sur un faux savoir ; chez Claude c\'est une hybris tragique payée de sa vie',
                'Tous deux réussissent finalement leur projet',
                'Tous deux sont des comédiens hypocrites',
                'Claude est comique et Ion est tragique'
              ],
              answer: 0,
              explain: 'Opposition de registres très fine : **comédie de la suffisance** (Ion) vs **tragédie de l\'absolu** (Claude).'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase d\'analyse ?\n« L\'interprète d\'Homère ne possède-t-il qu\'un don divin ? »',
              sample: 'L\'interprète d\'Homère ne possède-t-il qu\'un don divin ?',
              options: [9, 10, 11, 12],
              answer: 11,
              explain: 'Exactement **11 mots** : L\' (1) interprète (2) d\' (3) Homère (4) ne (5) possède (6) [-t- = 0] il (7) qu\' (8) un (9) don (10) divin (11).'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la question du « vrai juge » dans l\'Ion (cocher, médecin, pêcheur) annonce-t-elle le livre X de La République ?',
              options: [
                'Parce que dans République X (601c), le vrai juge devient l\'usager (cavalier, flûtiste), seul détenteur de la science (epistèmè)',
                'Parce qu\'Ion devient roi de Callipolis',
                'Parce que les cochers sont bannis de la cité',
                'Il n\'y a aucun lien entre les deux textes'
              ],
              answer: 0,
              explain: 'Continuité remarquable entre les deux textes de Platon : homme de métier (*Ion*) → usager (*Rép. X*), face à l\'artiste ignorant.'
            }
          ]
        },
        {
          id: 'u3_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 3', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quel métier Ion prétend-il finalement partager avec l\'art du rhapsode en 540d–541a ?',
              options: ['Médecin', 'Stratège (général d\'armée)', 'Pilote de navire', 'Devin'],
              answer: 1,
              explain: 'Absurdité culminante du dialogue : Ion affirme que l\'art du rhapsode et l\'art du général ne font qu\'un !'
            },
            {
              type: 'fill',
              prompt: '👑 BOSS — Complète l\'aveu final d\'Ion en 542b :',
              textBefore: '« Il est beaucoup plus beau de passer pour un homme ',
              textAfter: '. »',
              ref: 'Ion, 542b',
              choices: ['divin', 'juste', 'savant', 'riche'],
              answer: 'divin',
              explain: 'Dernier trait d\'ironie socratique : Ion préfère le prestige creux du « divin » sans science au reproche d\'injustice (*adikos*).'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Associe chaque repère Stephanus de la 2e moitié d\'Ion à son contenu :',
              pairs: [
                ['535c', 'Larmes, cheveux dressés et cœur bondissant d\'Ion'],
                ['535e', 'Aveu de la recette surveillée du haut de l\'estrade'],
                ['537a–539d', 'Épreuve des métiers (cocher, médecin, pêcheur, devin)'],
                ['541e–542b', 'Comparaison à Protée et choix entre injuste et divin']
              ],
              explain: 'Maîtrise intégrale de la structure d\'Ion !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Trouve l\'intrus (faux argument) dans ce résumé de 535a–542b :',
              lines: [
                'Ion reconnaît qu\'il pleure en récitant les scènes tragiques tout en guettant sa recette.',
                'Socrate montre que chaque passage technique d\'Homère relève d\'un spécialiste (cocher, médecin, pêcheur, devin).',
                'Socrate concède finalement que le rhapsode est qualifié pour commander l\'armée athénienne.',
                'Comparé à Protée, Ion choisit le titre ambigu d\'« homme divin » plutôt que celui d\'homme injuste.'
              ],
              answer: 2,
              explain: 'Bien vu ! Socrate **réfute** radicalement cette prétention en citant trois étrangers nommés stratèges par Athènes.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 4 — LEXIQUE GREC, CITATIONS & MAÎTRISE D'ION
    // =========================================================================
    {
      id: 'u4',
      num: 4,
      section: 1,
      sectionTitle: 'Section 1 · Le Thème & Platon : Ion',
      title: 'Maîtrise d\'Ion : lexique grec, citations et pièges',
      subtitle: 'Consolider les 6 notions grecques, 7 citations clés et déjouer tous les pièges de jury sur Ion.',
      color: '#D81B60',
      colorDark: '#AD1457',
      chapterId: 'ch2',
      nodes: [
        {
          id: 'u4_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Les 6 notions grecques d\'Ion au scalpel', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque terme grec de l\'Ion à sa traduction philosophique exacte :',
              pairs: [
                ['technè', 'Art, savoir-faire rationnel portant sur un objet précis'],
                ['epistèmè', 'Science, connaissance fondée en raison'],
                ['theia dunamis', 'Puissance divine motrice (comme l\'aimant)'],
                ['theia moira', 'Dispensation divine, part accordée gratuitement par le dieu']
              ],
              explain: 'Glisser ces termes grecs translittérés avec précision dans ta copie (et bien les orthographier) signale un niveau solide.'
            },
            {
              type: 'mcq',
              prompt: 'Piège philologique de haut niveau : que doit-on savoir sur le mot « enthousiasme » dans l\'Ion ?',
              options: [
                'Le nom enthousiasmos est le titre original du dialogue',
                'Platon emploie l\'adjectif entheos (« qui a le dieu en soi ») et le verbe enthousiazein, mais PAS le substantif enthousiasmos',
                'Le mot est d\'origine latine et n\'existe pas en grec',
                'Il signifie « travail acharné »'
              ],
              answer: 1,
              explain: 'Précision chirurgicale ! Parle d\'enthousiasme au sens étymologique (« avoir le dieu en soi », *entheos*), sans prétendre que le substantif figure tel quel dans le dialogue.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'étymologie du mot grec hermèneus (530c, 535a) :',
              textBefore: 'En nommant le poète hermèneus des dieux et le rhapsode hermèneus des poètes, Platon présente le créateur non comme source autonome, mais comme simple ',
              textAfter: ' d\'une parole qui le précède.',
              choices: ['interprète / messager', 'propriétaire', 'inventeur ex nihilo', 'artisan menuisier'],
              answer: 'interprète / messager',
              explain: 'De *hermèneus* vient notre mot « herméneutique » (art d\'interpréter).'
            },
            {
              type: 'mcq',
              prompt: 'Quel est le sens exact de l\'adjectif grec *adikos* dans l\'alternative finale de Socrate (542a) ?',
              options: [
                'Ignorant',
                'Injuste / malhonnête (car il trahit sa promesse de montrer son art)',
                'Divin',
                'Pauvre'
              ],
              answer: 1,
              explain: 'En 542a, Socrate accuse Ion d\'être *adikos* (injuste/injurieux) s\'il cache volontairement un savoir promis — piège qui pousse Ion vers l\'aveu d\'ignorance « divine ».'
            }
          ]
        },
        {
          id: 'u4_n2', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Citations exactes d\'Ion à la perfection', xp: 20,
          questions: [
            {
              type: 'order',
              prompt: 'Reconstitue la citation clé de 533d sur la nature du don d\'Ion :',
              answer: ['Ce n\'est pas un art,', 'mais une puissance divine', 'qui te meut,', 'comme dans la pierre d\'Héraclée.'],
              distractors: ['grâce à ta longue étude d\'Homère.'],
              explain: 'Citation centrale pour tout sujet opposant **don** et **métier** (533d).'
            },
            {
              type: 'fill',
              prompt: 'Complète cette citation d\'Ion (534d) sur le véritable auteur des beaux poèmes :',
              textBefore: '« Ce ne sont pas les poètes qui disent ces choses si précieuses, puisqu\'ils n\'ont pas leur raison, mais c\'est ',
              textAfter: ' qui les dit et nous parle par leur bouche. »',
              ref: 'Ion, 534d',
              choices: ['le dieu lui-même', 'le rhapsode', 'le peuple grec', 'le hasard'],
              answer: 'le dieu lui-même',
              explain: 'À mettre en contraste direct avec Claude Lantier (« faire des hommes, la seule façon d\'être Dieu », chap. III) !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque citation d\'Ion à son locuteur exact et son enjeu :',
              pairs: [
                ['« ni par art ni par science » (532c)', 'Socrate — critère rationnel du savoir'],
                ['« il se forme une chaîne d\'inspirés » (533e)', 'Socrate — propagation magnétique de la création'],
                ['« si je les fais pleurer, je rirai de la recette » (535e)', 'Ion — calcul matériel sous la transe'],
                ['« plus beau de passer pour un homme divin » (542b)', 'Ion — vanité piégée par l\'ironie']
              ],
              explain: 'Connaître le **locuteur exact** évite tout contresens d\'attribution en copie !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle traduction de l\'Ion est officiellement prescrite au BO pour les concours 2027 ?',
              options: [
                'Émile Chambry',
                'Monique Canto',
                'Georges Leroux',
                'Victor Cousin'
              ],
              answer: 1,
              explain: '**Monique Canto** pour *Ion*, **Georges Leroux** pour *La République* livre X, **Marie Darrieussecq** pour *Un lieu à soi* !'
            }
          ]
        },
        {
          id: 'u4_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Philologue', xp: 25, gems: 20
        },
        {
          id: 'u4_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux contresens de copies sur Ion', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui contient une erreur grave dans ce paragraphe de dissertation :',
              lines: [
                'Dans l\'Ion, Platon interroge la source véritable de la parole poétique et rhapsodique.',
                'En comparant la Muse à la pierre d\'Héraclée (533d), Socrate montre que l\'inspiration se propage en chaîne jusqu\'au public.',
                'C\'est pourquoi, à la fin du dialogue, Socrate décide de bannir Ion et Homère de la cité idéale.',
                'En réalité, l\'alternative finale (542a-b) contraint surtout Ion à reconnaître qu\'il parle sans technè.'
              ],
              answer: 2,
              explain: 'Erreur fréquente signalée par les jurys ! Le bannissement appartient à *La République*, livre X, **jamais** à l\'*Ion*.'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la seconde erreur classique de copie sur Ion :',
              lines: [
                'Socrate adopte une posture ironique en se présentant comme un simple profane face aux prétendus savants.',
                'Ion compose chaque année de nouvelles épopées qu\'il récite ensuite à Épidaure et aux Panathénées.',
                'Le troisième mouvement (536d–542b) applique le critère rigoureux de l\'objet propre à chaque art.',
                'Ainsi, la compétence technique sur les chars ou la médecine appartient au cocher ou au médecin, non au rhapsode.'
              ],
              answer: 1,
              explain: 'Ion ne **compose** rien ! Il est **rhapsode** (récitant et interprète d\'Homère), jamais poète créateur.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la citation « chose légère, ailée, sacrée » (534b) est-elle mal exploitée si l\'on écrit seulement « Platon admire profondément le génie libre du poète » ?',
              options: [
                'Parce que Platon ne parle pas des poètes en 534b',
                'Parce que l\'éloge est ambivalent et ironique : en rendant le poète « léger » et privé d\'intellect, Socrate lui ôte toute maîtrise et tout savoir vrai',
                'Parce que c\'est Ion qui prononce cette phrase',
                'Parce que le poète est comparé à un rocher lourd'
              ],
              answer: 1,
              explain: 'Analyser l\'ambivalence d\'un mot (« légère » = aérienne MAIS aussi sans poids rationnel !) fait bondir une note de dissertation.'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase ?\n« Socrate n\'affirme-t-il pas que l\'art s\'oppose à l\'inspiration ? »',
              sample: 'Socrate n\'affirme-t-il pas que l\'art s\'oppose à l\'inspiration ?',
              options: [11, 12, 13, 14],
              answer: 13,
              explain: 'Décompte exact = **13 mots** : Socrate (1) n\' (2) affirme (3) [-t- = 0] il (4) pas (5) que (6) l\' (7) art (8) s\' (9) oppose (10) à (11) l\' (12) inspiration (13).'
            }
          ]
        },
        {
          id: 'u4_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Intégrer et commenter Ion en paragraphe AEIC', xp: 25,
          questions: [
            {
              type: 'order',
              prompt: 'Ordonne les 4 phrases de ce paragraphe AEIC modèle sur l\'inspiration dans Ion :',
              answer: [
                'A : La création semble d\'abord échapper à toute maîtrise rationnelle.',
                'E : Ainsi, Socrate définit le poète comme une « chose légère, ailée et sacrée » (Ion, 534b).',
                'I : L\'adjectif « légère » suggère à la fois l\'essor sublime et l\'absence d\'ancrage intellectuel.',
                'C : À l\'inverse, Sandoz dans L\'Œuvre revendiquera le poids patient du labeur quotidien.'
              ],
              distractors: ['Pour conclure, Platon est un grand philosophe grec.'],
              explain: 'Méthode **AEIC** parfaite : Argument → Exemple/Citation référencée → Interprétation d\'un mot → Confrontation avec une autre œuvre !'
            },
            {
              type: 'mcq',
              prompt: 'Si le jour du concours tu as un doute sur un mot exact de la traduction de Monique Canto, que dois-tu faire ?',
              options: [
                'Inventer un mot approximatif entre guillemets pour faire illusion',
                'Paraphraser fidèlement sans guillemets en donnant la référence Stephanus exacte (ex. Ion, 534b)',
                'Citer le texte en grec ancien approximatif',
                'Ne pas parler de Platon dans ce paragraphe'
              ],
              answer: 1,
              explain: 'Règle d\'or des jurys : une **paraphrase exacte + référence Stephanus** vaut infiniment mieux qu\'une citation trafiquée entre guillemets.'
            },
            {
              type: 'mini_redact',
              prompt: 'Rédige en 14 à 34 mots une phrase d\'analyse commentant l\'aveu d\'Ion sur sa « recette » (535e) pour nuancer le mythe de l\'inspiration pure.',
              sourceExcerpt: 'Ion (535e) : du haut de son estrade, tout en pleurant, Ion observe les spectateurs car leurs larmes assurent sa recette.',
              minWords: 14,
              maxWords: 34,
              requiredGroups: [
                { concept: 'transe / émotion / inspiration', words: ['transe', 'inspiration', 'larmes', 'emotion', 'pleur', 'hors de lui', 'sacre'] },
                { concept: 'calcul / argent / recette', words: ['calcul', 'argent', 'recette', 'gain', 'materiel', 'interet', 'spectacle'] }
              ],
              modelAnswer: 'En avouant surveiller sa recette du haut de l\'estrade (Ion, 535e), le rhapsode révèle que calcul financier et transe inspirée coexistent dans les coulisses du spectacle.',
              explain: 'Efficace, nerveux et directement réemployable dans une copie sur l\'argent, le public ou l\'inspiration !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la pagination Stephanus (ex. 534b) est-elle universellement exigée par les correcteurs ?',
              options: [
                'Parce qu\'elle dépend du format de poche',
                'Parce qu\'elle renvoie à l\'édition d\'Henri Estienne (1578) et reste identique dans TOUTES les éditions et traductions de Platon',
                'Parce qu\'elle indique l\'année d\'écriture',
                'Parce qu\'elle ne concerne que l\'Ion'
              ],
              answer: 1,
              explain: 'Une référence Stephanus (numéro de page + lettre a à e) est universelle et prouve une fréquentation authentique du texte.'
            }
          ]
        },
        {
          id: 'u4_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Sujets concours éclairés par Ion', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque sujet de dissertation au passage le plus rentable de l\'Ion :',
              pairs: [
                ['La création est-elle un don ou une conquête ?', 'Tynnichos de Chalcis et la theia moira (534c–e)'],
                ['L\'argent corrompt-il l\'art ?', 'L\'aveu d\'Ion sur sa recette (535e)'],
                ['L\'œuvre existe-t-elle sans son public ?', 'Le spectateur, dernier anneau de la chaîne aimantée (535e–536a)'],
                ['Le créateur sait-il ce qu\'il fait ?', 'Critère de la technè et de l\'objet propre (532c, 537c)']
              ],
              explain: 'En connaissant ces 4 ancrages par cœur, tu peux mobiliser *Ion* avec justesse sur 100 % des sujets.'
            },
            {
              type: 'mcq',
              prompt: 'Sur le sujet « L\'ambition démesurée fait-elle le grand créateur ? », quel épisode de l\'Ion est le plus pertinent ?',
              options: [
                'La victoire d\'Ion à Épidaure uniquement',
                'L\'aplomb d\'Ion prétendant être le meilleur général de la Grèce grâce à Homère (541a–b), ridiculisé par Socrate',
                'La description des jardins des Muses',
                'L\'éloge d\'Hésiode'
              ],
              answer: 1,
              explain: 'Bel usage ciblé : l\'ambition sans savoir d\'Ion vire au ridicule — contrepoint comique à la démesure tragique de Claude Lantier.'
            },
            {
              type: 'fill',
              prompt: 'Complète cette transition vers La République, livre X :',
              textBefore: 'Si l\'Ion interroge d\'abord l\'',
              textAfter: ' de la parole poétique (don divin sans savoir), le livre X de La République déplace le procès vers la valeur ontologique et morale de l\'imitation.',
              choices: ['origine', 'utilité politique', 'rentabilité financière', 'syntaxe'],
              answer: 'origine',
              explain: 'Transition d\'or pour articuler les deux textes de Platon !'
            },
            {
              type: 'mcq',
              prompt: 'Quel philosophe moderne (prolongement X-ENS) prolonge la tension de l\'Ion en écrivant que le génie ne peut expliquer scientifiquement comment il crée ?',
              options: [
                'Emmanuel Kant (Critique de la faculté de juger, § 46)',
                'René Descartes (Discours de la méthode)',
                'Karl Marx (Le Capital)',
                'Auguste Comte'
              ],
              answer: 0,
              explain: 'Kant (§ 46) dialogue directement avec l\'*Ion* : le génie « donne ses règles à l\'art » sans pouvoir formuler de recette scientifique reproductible.'
            }
          ]
        },
        {
          id: 'u4_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Section 1 complète', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS SECTION 1 — Relie chaque notion ou figure à sa signification exacte :',
              pairs: [
                ['Pierre d\'Héraclée', 'Aimant transmettant la theia dunamis en chaîne'],
                ['Tynnichos de Chalcis', 'Poète médiocre auteur d\'un seul péan divin'],
                ['Protée', 'Divinité changeante comparée à Ion fuyant la réfutation'],
                ['Hermèneus', 'Interprète — le rhapsode est interprète d\'interprètes']
              ],
              explain: 'Les 4 piliers de l\'*Ion* sont gravés dans le marbre !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS SECTION 1 — Quelle synthèse résume le plus rigoureusement l\'apport d\'Ion au thème « Les arcanes de la création » ?',
              options: [
                'L\'Ion démontre que la poésie est une science exacte supérieure aux mathématiques.',
                'L\'Ion situe l\'arcane de la création hors du créateur (force divine magnétique), au prix d\'une dépossession cognitive que nuance ironiquement le calcul mercantile du rhapsode.',
                'L\'Ion prouve que la création dépend avant tout de la fortune matérielle.',
                'L\'Ion propose un manuel technique pour écrire des épopées.'
              ],
              answer: 1,
              explain: 'Synthèse parfaite, nuancée et sans aucune caricature !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS SECTION 1 — Clique sur l\'unique phrase comportant une erreur :',
              lines: [
                'Ion est traduit par Monique Canto dans l\'édition prescrite pour 2026-2027.',
                'Dans Ion, le mot grec enthousiasmos revient à chaque page pour définir la transe poétique.',
                'Socrate démontre que chaque technè possède un objet déterminé qui lui est propre.',
                'En 542b, Ion choisit le titre d\'« homme divin » plutôt que celui d\'homme injuste.'
              ],
              answer: 1,
              explain: 'Tu ne te fais plus piéger : seul l\'adjectif *entheos* et le verbe *enthousiazein* figurent dans le dialogue, jamais le nom *enthousiasmos* !'
            },
            {
              type: 'order',
              prompt: '👑 BOSS SECTION 1 — Assemble les 3 mouvements canoniques de l\'Ion dans l\'ordre :',
              answer: ['1. Le test de la technè (530a–533c)', '2. L\'aimant et la chaîne des inspirés (533c–536d)', '3. L\'objet propre, le stratège et le choix final (536d–542b)'],
              distractors: ['4. Le mythe d\'Er (614b–621d)'],
              explain: 'SECTION 1 MAÎTRISÉE ! Direction Section 2 : *La République*, livre X (595a–608b).'
            }
          ]
        }
      ]
    }
  ];
});
