// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 6 : Section 7 — Unités 21 à 24)
// Analyse Express, Figures de Style, Culture Littéraire & Études de Livres, Langue d'Élite & Oral CPGE
// 4 Unités · 24 Leçons + 4 Coffres · 96 Questions variées (7 types)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART6 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 21 — ANALYSE EXPRESS : PERTINENCE, PROCÉDÉS & CHASSE À LA PARAPHRASE
    // =========================================================================
    {
      id: 'u21',
      num: 21,
      section: 7,
      sectionTitle: 'Section 7 · Analyse Express, Culture Littéraire & Style de Major',
      title: 'Analyse Express : Pertinence & Chasse à la Paraphrase',
      subtitle: 'Distinguer en un éclair l\'analyse féconde du contresens, de la paraphrase et du hors-sujet.',
      color: '#E53935',
      colorDark: '#B71C1C',
      chapterId: 'ch9',
      nodes: [
        {
          id: 'u21_n1', type: 'lesson', kind: 'method', icon: 'star',
          title: 'Paraphrase vs Analyse : les réflexes décisifs', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Sur la phrase d\'Ion (535e) « si je les fais pleurer, c\'est moi qui rirai de l\'argent », quelle remarque est une VRAIE analyse (et non une paraphrase) ?',
              options: [
                'Ion dit que quand les spectateurs pleurent il rit parce qu\'il gagne de l\'argent.',
                'Le chiasme antithétique (pleurer/rirai) démystifie brutalement la transe sacrée en dévoilant le calcul vénal du rhapsode.',
                'Ion gagne beaucoup d\'argent grâce à ses spectacles en Grèce.',
                'Platon aime bien montrer que les gens pleurent au théâtre.'
              ],
              answer: 1,
              explain: 'Une vraie analyse nomme un procédé précis (chiasme antithétique) et dégage immédiatement sa portée conceptuelle (démystification de l\'extase).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque défaut d\'analyse de texte à son exemple typique :',
              pairs: [
                ['Paraphrase plate', '« Claude veut peindre la vie moderne, les gares et les rues »'],
                ['Contresens', '« Socrate admire sans réserve le génie rationnel d\'Ion »'],
                ['Anachronisme', '« Platon défend le roman naturaliste dans La République X »'],
                ['Confusion de locuteur', '« C\'est Christine qui prononce "Allons travailler" à la fin »']
              ],
              explain: 'Identifier ces 4 pathologies d\'analyse t\'immunise instantanément en khôlle, en commentaire et en dissertation !'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la SEULE remarque NON PERTINENTE (paraphrase / contresens) sur la théorie des trois lits (Rép. X, 597b) :',
              lines: [
                '1. La tripartition Dieu / menuisier / peintre place l\'artiste au-dessous de l\'artisan manuel.',
                '2. Le peintre ne copie que l\'apparence d\'un lit sous un angle partiel (phantasma).',
                '3. Platon prouve ainsi que le peintre est au deuxième rang, juste après Dieu, grâce à son imagination.',
                '4. L\'exemple visuel du peintre sert de tremplin pour viser Homère et les poètes tragiques.'
              ],
              answer: 2,
              explain: 'Contresens d\'ordre ! C\'est le menuisier (dèmiourgos) qui est au 2e rang ; le peintre/poète chute au 3e rang !'
            },
            {
              type: 'order',
              prompt: 'Ordonne les 4 temps d\'une micro-analyse de citation réussie (en khôlle comme en copie) :',
              answer: [
                '1. Situer brièvement le locuteur et le contexte précis',
                '2. Citer exactement un segment court entre guillemets',
                '3. Interpréter un mot clé ou un procédé stylistique du segment',
                '4. Relier l\'interprétation à la problématique du sujet'
              ],
              distractors: ['0. Raconter toute la biographie de l\'auteur depuis sa naissance'],
              explain: 'Cette boucle en 4 étapes empêche totalement la paraphrase et le « collage de citation muette ».'
            }
          ]
        },
        {
          id: 'u21_n2', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges d\'analyse sur Platon (Ion & Rép. X)', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Lorsqu\'on analyse « Le poète est chose légère, ailée et sacrée » (Ion, 534b), quel est le piège n°1 à déjouer ?',
              options: [
                'Oublier de citer la traduction de Marie Darrieussecq',
                'Prendre cet éloge lyrique au premier degré sans voir son retournement ironique (la perte de raison, ekphrôn)',
                'Mentionner la pierre d\'Héraclée',
                'Citer le mot grec entheos'
              ],
              answer: 1,
              explain: 'L\'éloge poétique de 534b est à double tranchant : la sacralité s\'achète par la dépossession intellectuelle !'
            },
            {
              type: 'fill',
              prompt: 'Dans La République X (607d), Socrate ne bannit pas définitivement toute poésie : il laisse ses défenseurs plaider sa cause « en ___ ».',
              choices: ['prose', 'vers', 'musique', 'secret'],
              answer: 'prose',
              explain: '« En prose » signifie par le discours rationnel (logos), dépouillé de la séduction du rythme et du mètre.'
            },
            {
              type: 'spot_error',
              prompt: 'Détecte l\'erreur d\'analyse sur l\'épisode du miroir tournant (République X, 596d) :',
              lines: [
                '1. Promener un miroir imite tout le cosmos en un instant sans aucun savoir véritable.',
                '2. L\'expérience montre que la facilité universelle du mimètès trahit son vide ontologique.',
                '3. Le reflet du miroir produit des apparences (phainomena) et non des êtres réels.',
                '4. Socrate recommande au philosophe d\'utiliser un miroir pour connaître l\'Idée du Bien.'
              ],
              answer: 3,
              explain: 'Contresens total ! Le miroir produit des simulacres trompeurs (3e rang), jamais la connaissance dialectique de l\'Idée.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la référence au « Mythe d\'Er » est-elle NON PERTINENTE dans une analyse sur le programme CPGE 2026-2027 ?',
              options: [
                'Parce qu\'elle appartient à Homère',
                'Parce que le programme officiel de La République X s\'arrête strictement en 608b (le Mythe d\'Er 614b–621d est hors-programme)',
                'Parce que Socrate n\'en parle pas dans La République',
                'Parce qu\'elle est trop courte'
              ],
              answer: 1,
              explain: 'Borne officielle absolue du BO : 595a–608b uniquement !'
            }
          ]
        },
        {
          id: 'u21_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Pièges d\'analyse sur Zola & Woolf', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Dans L\'Œuvre (Ch. V), la phrase « On n\'avait jamais vu une farce pareille ! » devant Plein air est :',
              options: [
                'Le jugement esthétique personnel de Zola contre Manet',
                'Du discours indirect libre rapportant ironiquement l\'aveuglement de la foule bourgeoise',
                'Une réplique de Bongrand',
                'Une critique prononcée par Sandoz'
              ],
              answer: 1,
              explain: 'Piège classique de l\'analyse stylistique : ne jamais attribuer au narrateur une phrase au discours indirect libre qui raille la foule !'
            },
            {
              type: 'mcq',
              prompt: 'Dans Un lieu à soi (Ch. III), quelle erreur factuelle invalide immédiatement une analyse de Judith Shakespeare ?',
              options: [
                'La traiter comme une expérience de pensée sociologique',
                'Affirmer que Judith était historiquement la véritable sœur dramaturge de William Shakespeare découverte dans les archives',
                'Mentionner sa sépulture anonyme près des autobus',
                'La relier au concept d\'esprit incandescent'
              ],
              answer: 1,
              explain: 'Judith Shakespeare est une FICTION allégorique inventée par Woolf (« Imaginons… ») pour compenser le silence des archives !'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la proposition NON PERTINENTE (contresens) sur la fin d\'Un lieu à soi (Ch. VI) :',
              lines: [
                '1. La scène du couple montant dans un taxi apaise la tension de la guerre des sexes.',
                '2. L\'« esprit androgyne » (Coleridge) associe les facultés masculine et féminine pour créer librement.',
                '3. « Il est fatal de penser à son sexe » met en garde contre la crispation militante qui paralyse l\'œuvre.',
                '4. Woolf recommande donc aux femmes d\'abandonner les 500 £ et d\'imiter exactement la phrase masculine.'
              ],
              answer: 3,
              explain: 'Double contresens ! Woolf réaffirme les 500 £ à la dernière page ET conseille aux femmes d\'inventer leur propre phrase (Ch. IV–V).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 28 mots, explique pourquoi la formule « Il faut avoir du génie ou en crever ! » (Zola, Ch. IX) s\'oppose à l\'éthique de Sandoz.',
              sourceExcerpt: 'Confronte l\'absolu destructeur de Claude et le travail lucide de Sandoz (« Allons travailler »).',
              minWords: 12,
              maxWords: 28,
              requiredGroups: [
                { concept: 'Claude / génie / absolu', words: ['claude', 'genie', 'absolu', 'ultimatum', 'hybris', 'mort'] },
                { concept: 'Sandoz / travail / discipline', words: ['sandoz', 'travail', 'discipline', 'labeur', 'quotidien', 'lucid'] }
              ],
              modelAnswer: 'L\'ultimatum mortel de Claude enferme la création dans l\'absolu du génie, tandis que Sandoz choisit la discipline lucide du travail quotidien.',
              explain: 'Synthèse nerveuse, précise, zéro paraphrase !'
            }
          ]
        },
        { id: 'u21_chest', type: 'chest', title: 'Coffre Analyse Express', icon: 'chest', xp: 25, gems: 25 },
        {
          id: 'u21_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Bâtir une problématique d\'extrait en 60 secondes', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle caractéristique distingue une problématique d\'analyse de texte de niveau Major ?',
              options: [
                'Elle commence toujours par « Est-ce que… ? » pour obtenir une réponse par oui ou non',
                'Elle met en lumière une TENSION interne au texte (procédés ↔ enjeu conceptuel) qui ouvre un parcours progressif',
                'Elle recopie mot pour mot le titre du chapitre',
                'Elle pose quatre questions sans lien entre elles'
              ],
              answer: 1,
              explain: 'Une problématique d\'extrait saisit toujours un paradoxe ou une dynamique propre au passage (« Comment… tout en… ? »).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque extrait célèbre à sa meilleure problématique d\'analyse :',
              pairs: [
                ['Ion 534b (poète ailé)', 'Comment l\'éloge sacré masque-t-il une dépossession de la raison ?'],
                ['Zola Ch. I (nuit d\'orage)', 'Comment l\'œil du peintre transforme-t-il aussitôt la femme réelle en matière picturale ?'],
                ['Woolf Ch. I (pelouse/repas)', 'Comment le récit concret ancre-t-il la pensée créatrice dans le corps et l\'économie ?'],
                ['Rép. X 607d (défense en prose)', 'Comment un exil civique sévère reste-t-il ouvert au débat rationnel ?']
              ],
              explain: 'Chaque problématique unit un ressort formel (éloge, regard, récit concret, nuance) à un enjeu profond du programme !'
            },
            {
              type: 'fill',
              prompt: 'En explication de texte, relever une figure de style (métaphore, anaphore, chiasme) sans analyser son ___ ne rapporte aucun point.',
              choices: ['effet de sens', 'nombre de syllabes', 'nom en latin', 'numéro de ligne'],
              answer: 'effet de sens',
              explain: 'Règle d\'or absolue : Procédé repéré → Effet de sens → Lien à la problématique.'
            },
            {
              type: 'word_count',
              prompt: 'Échauffement rapide du compteur CPGE : combien de mots officiels compte cette analyse concise ?',
              sample: 'L\'œuvre d\'art n\'est-elle aujourd\'hui qu\'un chef-d\'œuvre d\'apparence ?',
              options: [12, 13, 15, 16],
              answer: 15,
              explain: '15 mots exacts : L\'(1) œuvre(2) d\'(3) art(4) n\'(5) est(6) elle(7) aujourd\'hui(8, exception=1) qu\'(9) un(10) chef(11) d\'(12) œuvre(13) d\'(14) apparence(15).'
            }
          ]
        },
        {
          id: 'u21_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Relier un extrait aux 3 œuvres en un éclair', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Si tu commentes l\'aveu d\'Ion sur sa recette financière (535e), quel croisement avec Zola et Woolf est le plus pertinent ?',
              options: [
                'Dire que les trois auteurs adorent l\'argent',
                'Opposer l\'argent vénal qui fausse l\'art (Ion, Naudet/Fagerolles) à l\'argent libérateur qui protège l\'indépendance créatrice (les 500 £ de Woolf)',
                'Dire que Zola et Woolf ne parlent jamais d\'argent',
                'Affirmer que Platon réclame 500 £ pour les poètes'
              ],
              answer: 1,
              explain: 'Distinction conceptuelle magistrale : argent-finalité (vénalité) vs argent-moyen (autonomie).'
            },
            {
              type: 'mcq',
              prompt: 'Quel écho exact relie le suicide de Judith Shakespeare (Woolf, Ch. III) à celui de Claude Lantier (Zola, Ch. XI) ?',
              options: [
                'Tous deux meurent riches et célèbres',
                'Tous deux incarnent un échec tragique de la vocation, mais causé par une oppression sociale externe chez Judith et une fêlure face à l\'absolu chez Claude',
                'Tous deux se suicident au Salon des Refusés',
                'Aucun lien thématique possible'
              ],
              answer: 1,
              explain: 'Comparer deux scènes en pointant BOTH leur point commun ET leur différence structurale est la marque du niveau Major !'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque motif d\'analyse à son duo d\'œuvres le plus éclairant :',
              pairs: [
                ['Le miroir (reflet déformant)', 'Platon Rép. X (miroir tournant) × Woolf Ch. II (femme miroir grossissant)'],
                ['L\'atelier et la matière', 'Platon Rép. X (menuisier) × Zola (atelier de Claude & bureau de Sandoz)'],
                ['La foule et le public', 'Platon Ion (20 000 spectateurs) × Zola Ch. V (rires du Salon des Refusés)'],
                ['Effacement du moi / ego', 'Platon Ion (ekphrôn) × Woolf Ch. VI (esprit incandescent & androgyne)']
              ],
              explain: 'Ces 4 passerelles prêtes à l\'emploi fonctionnent sur presque TOUS les sujets de concours !'
            },
            {
              type: 'mcq',
              prompt: 'Que faut-il faire en 30 secondes avant de rédiger ou prononcer une analyse express ?',
              options: [
                'Commencer à écrire dès la première ligne sans lire la fin du texte',
                'Repérer le mouvement du texte (ruptures, connecteurs « Mais », « Pourtant »), le ton (ironie, tragique) et l\'enjeu central',
                'Compter le nombre de virgules',
                'Réciter la table des matières du livre'
              ],
              answer: 1,
              explain: 'Les connecteurs de rupture (« Mais déjà », « Pourtant », « Ainsi ») livrent presque toujours l\'architecture exacte de l\'extrait.'
            }
          ]
        },
        {
          id: 'u21_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Boss Unité 21 — Sprint Analyse Express', xp: 35,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Dans cette analyse express de la clausule « Allons travailler » (Zola, Ch. XII), repère la SEULE affirmation NON PERTINENTE :',
              lines: [
                '1. La brièveté impérative des deux mots tranche avec l\'exaltation verbale de Claude.',
                '2. Le pluriel « Allons » associe Sandoz et Bongrand dans une solidarité active face au deuil.',
                '3. Sandoz ignore totalement le doute et prouve que le travail garantit un bonheur facile.',
                '4. La formule réhabilite l\'effort quotidien comme réponse terrestre à l\'impuissance romantique.'
              ],
              answer: 2,
              explain: 'Contresens ! Sandoz doute profondément et avoue au Ch. IX que « le travail a pris mon existence ».'
            },
            {
              type: 'mcq',
              prompt: 'Face à un extrait d\'Un lieu à soi comparant le festin d\'Oxbridge aux pruneaux de Fernham, quel élément est LE PLUS PERTINENT ?',
              options: [
                'Lister les calories des perdreaux et des pruneaux',
                'Montrer que l\'ironie culinaire concrétise une thèse matérialiste : l\'indépendance de l\'esprit dépend de fondations économiques accumulées',
                'Affirmer que Woolf aime la gastronomie française',
                'Conclure que les collèges masculins devraient fermer'
              ],
              answer: 1,
              explain: 'Du détail concret (gastronomie) à la thèse philosophique (matérialisme des conditions de création).'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 28 mots, analyse la métaphore woolfienne du « petit poisson d\'idée » chassé par le bedeau d\'Oxbridge.',
              sourceExcerpt: 'Relie l\'image de la pêche, l\'interruption sociale et la fragilité de la création.',
              minWords: 12,
              maxWords: 28,
              requiredGroups: [
                { concept: 'Poisson / idée / fragilité', words: ['poisson', 'idee', 'fragil', 'elan', 'pensee', 'fuir', 'plonge'] },
                { concept: 'Interruption / exclusion / bedeau', words: ['bedeau', 'interrup', 'exclus', 'pelouse', 'social', 'institution'] }
              ],
              modelAnswer: 'La fuite du « petit poisson d\'idée » devant le bedeau illustre la fragilité de l\'élan créateur, aussitôt brisé par l\'exclusion institutionnelle.',
              explain: 'Micro-analyse chirurgicale : citation courte + procédé + enjeu !'
            },
            {
              type: 'mcq',
              prompt: 'Quel pourcentage de la note perd un candidat qui cite une œuvre extérieure (Balzac, Valéry) en oubliant l\'une des 3 œuvres au programme ?',
              options: [
                'Aucun, le jury adore qu\'on oublie Platon',
                'Un malus massif (note souvent plafonnée sous 8–9/20) : les 3 œuvres au programme sont OBLIGATOIRES !',
                'Uniquement -0,5 point',
                'Cela donne un bonus de +3 points'
              ],
              answer: 1,
              explain: 'Règle absolue des concours scientifiques : la culture générale enrichit le corpus officiel, elle ne le remplace JAMAIS !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 22 — FIGURES DE STYLE, RHÉTORIQUE & PROSE DE MAJOR
    // =========================================================================
    {
      id: 'u22',
      num: 22,
      section: 7,
      sectionTitle: 'Section 7 · Analyse Express, Culture Littéraire & Style de Major',
      title: 'Figures de Style, Rhétorique & Prose de Major',
      subtitle: 'Maîtriser les 24 figures essentielles, leur effet de sens et les connecteurs d\'élite.',
      color: '#D81B60',
      colorDark: '#AD1457',
      chapterId: 'ch12',
      nodes: [
        {
          id: 'u22_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Figures d\'analogie & de substitution', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque figure d\'analogie ou de substitution à son exemple précis :',
              pairs: [
                ['Métaphore', '« La lampe dans la colonne vertébrale » (Woolf)'],
                ['Comparaison', '« Chaque rire le frappait comme un soufflet » (Zola)'],
                ['Personnification', '« La peinture reprenait son homme, jalouse et impitoyable » (Zola)'],
                ['Synecdoque', 'Un « pied vivant » résumant toute la femme sous la toile (Balzac)']
              ],
              explain: 'Chaque image véhicule un choix de pensée : ne les confonds jamais !'
            },
            {
              type: 'mcq',
              prompt: 'Quand Woolf parle de « vivre de sa plume » à propos d\'Aphra Behn, quelle figure de substitution emploie-t-on ?',
              options: ['Une antiphrase', 'Une métonymie (l\'instrument désigne l\'activité d\'écriture)', 'Une hyperbole', 'Une litote'],
              answer: 1,
              explain: 'La métonymie substitue l\'instrument matériel (« la plume ») à l\'activité intellectuelle (écrire).'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'est-ce qu\'une « périphrase » ? Exemple dans Platon (La République X, 595c) :',
              options: [
                'Un jeu de mots sonore',
                'Une expression descriptive remplaçant un nom propre : « le premier maître et guide des poètes tragiques » pour Homère',
                'Une répétition en début de phrase',
                'Un adoucissement de la mort'
              ],
              answer: 1,
              explain: 'La périphrase souligne ici le prestige culturel immense d\'Homère avant même que Socrate ne le conteste.'
            },
            {
              type: 'fill',
              prompt: 'Faire parler un mort ou une entité abstraite (comme les Lois chez Platon) s\'appelle une ___.',
              choices: ['prosopopée', 'litote', 'synecdoque', 'antithèse'],
              answer: 'prosopopée',
              explain: 'La prosopopée donne voix à une abstraction pour dramatiser le débat d\'idées.'
            }
          ]
        },
        {
          id: 'u22_n2', type: 'lesson', kind: 'concept', icon: 'puzzle',
          title: 'Figures d\'opposition : Antithèse, Oxymore, Chiasme, Ironie', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle différence nette distingue l\'antithèse de l\'oxymore ?',
              options: [
                'L\'oxymore est toujours comique, l\'antithèse toujours tragique',
                'L\'oxymore colle deux termes contradictoires dans un MÊME groupe syntaxique (« muraille de peinture », « obscure clarté »), tandis que l\'antithèse oppose deux pôles dans la phrase',
                'Il n\'y a aucune différence',
                'L\'antithèse ne s\'utilise qu\'en poésie'
              ],
              answer: 1,
              explain: 'Exemple parfait : « arrivé là-haut / monter » (antithèse chez Bongrand) vs « génie incomplet » / « obscure clarté » (oxymore).'
            },
            {
              type: 'mcq',
              prompt: 'Dans « Si je les fais pleurer, c\'est moi qui rirai ; si je les fais rire, c\'est moi qui pleurerai » (Ion, 535e), quel schéma reconnais-tu ?',
              options: ['A-B / A-B (parallélisme)', 'A-B / B-A (chiasme)', 'A-A / B-B (anaphore)', 'Une prétérition'],
              answer: 1,
              explain: 'Le chiasme en miroir (pleurer/rire ↔ rire/pleurer) met en relief le calcul cynique qui renverse l\'émotion du public.'
            },
            {
              type: 'mcq',
              prompt: 'En quoi consiste l\'antiphrase (ressort classique de l\'ironie chez Socrate et Woolf) ?',
              options: [
                'Dire exactement le contraire de ce qu\'on pense en laissant des indices au lecteur',
                'Citer mot pour mot un autre auteur',
                'Utiliser des phrases très longues',
                'Supprimer tous les adjectifs'
              ],
              answer: 0,
              explain: 'Socrate louant le « merveilleux savoir » d\'Ion pratique une antiphrase ironique redoutable.'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque figure d\'opposition à son effet analytique majeur :',
              pairs: [
                ['Paradoxe', 'Heurte l\'opinion commune (doxa) pour ouvrir une vérité profonde'],
                ['Antithèse', 'Cristallise une tension dialectique entre deux réalités'],
                ['Oxymore', 'Condense une contradiction interne indissociable'],
                ['Antiphrase', 'Disqualifie l\'adversaire avec connivence critique et humour']
              ],
              explain: 'Connaître l\'effet de chaque figure te donne immédiatement des phrases analytiques brillantes !'
            }
          ]
        },
        {
          id: 'u22_n3', type: 'lesson', kind: 'concept', icon: 'book',
          title: 'Insistance, Amplification, Atténuation & Construction', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque figure à sa définition exacte :',
              pairs: [
                ['Anaphore', 'Répétition d\'un même terme en début de phrases ou propositions'],
                ['Gradation', 'Progression d\'intensité croissante ou décroissante'],
                ['Litote', 'Dire moins pour suggérer beaucoup plus'],
                ['Zeugme', 'Rattacher un complément concret et un abstrait au même verbe']
              ],
              explain: 'Quatre figures incontournables en analyse littéraire et en rhétorique.'
            },
            {
              type: 'mcq',
              prompt: 'Dans « On ne peut bien penser, bien aimer, bien dormir, si l\'on n\'a pas bien dîné » (Woolf, Ch. I), quel procédé renforce l\'allure de loi universelle ?',
              options: ['Une synecdoque', 'Un parallélisme ternaire (« bien + infinitif ») suivi d\'une chute concrète (« bien dîné »)', 'Un zeugme', 'Une prosopopée'],
              answer: 1,
              explain: 'Le rythme ternaire + répétition de « bien » ancre l\'aphorisme dans la mémoire et lie spirituel et corporel !'
            },
            {
              type: 'mcq',
              prompt: 'Comment nomme-t-on une description si vive et sensorielle que le lecteur croit voir la scène (ex. : le festin d\'Oxbridge ou l\'atelier de Claude) ?',
              options: ['Une prétérition', 'Une hypotypose', 'Un euphémisme', 'Une métonymie'],
              answer: 1,
              explain: 'L\'hypotypose donne à voir une scène comme un tableau vivant — procédé phare chez Zola et Woolf !'
            },
            {
              type: 'fill',
              prompt: 'Attribuer à un mot un adjectif qui convient logiquement à un mot voisin (ex. : « une salle hilare », « des poses glacées ») est une ___.',
              choices: ['hypallage', 'anaphore', 'hyperbole', 'litote'],
              answer: 'hypallage',
              explain: 'L\'hypallage transfère une émotion ou une sensation humaine sur un lieu ou un objet.'
            }
          ]
        },
        { id: 'u22_chest', type: 'chest', title: 'Coffre Rhétorique', icon: 'chest', xp: 25, gems: 25 },
        {
          id: 'u22_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Verbes de Major & Connecteurs d\'Élite', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Remplace chaque formule faible par son équivalent de niveau Major :',
              pairs: [
                ['« Platon est contre la poésie »', 'Platon instruit le procès ontologique de la mimèsis'],
                ['« Ça montre que… »', 'Cet épisode atteste / corrobore le fait que…'],
                ['« Au final… »', 'En définitive / Au terme de cette réflexion…'],
                ['« Suite à cet échec… »', 'À la suite de ce revers / Consécutivement à cet échec…']
              ],
              explain: 'Bannir « ça », « au final » et « suite à » élève instantanément le registre académique de ta copie !'
            },
            {
              type: 'mcq',
              prompt: 'Quel est l\'emploi RIGOUREUX du connecteur « en effet » en dissertation ?',
              options: [
                'Pour ajouter une nouvelle idée sans lien avec la précédente',
                'UNIQUEMENT pour justifier, prouver ou expliquer l\'affirmation que l\'on vient juste d\'énoncer',
                'Pour opposer deux thèses contraires',
                'Pour conclure un devoir'
              ],
              answer: 1,
              explain: 'Les jurys de Centrale et des Mines dénoncent les « en effet » employés à tort comme simples chevilles d\'addition.'
            },
            {
              type: 'mcq',
              prompt: 'Pour introduire une transition dialectique brillante entre une Partie I et une Partie II, quelle tournure est la plus efficace ?',
              options: [
                '« Maintenant je vais parler d\'autre chose dans une deuxième partie. »',
                '« Pourtant, réduire la création à cette seule dimension se heurte à une limite décisive : … »',
                '« Passons à Zola qui dit le contraire. »',
                '« En effet, il y a aussi un autre point de vue. »'
              ],
              answer: 1,
              explain: 'Une vraie transition fait le bilan de la partie précédente, exhibe sa limite interne et rend nécessaire l\'étape suivante !'
            },
            {
              type: 'mini_redact',
              prompt: 'En 12 à 26 mots, réécris en prose de Major : « Au final, ça montre que Woolf dit que les femmes n\'ont pas de lieu pour faire des livres. »',
              sourceExcerpt: 'Remplace « au final, ça montre, dit, faire des livres » par des termes académiques précis.',
              minWords: 12,
              maxWords: 26,
              requiredGroups: [
                { concept: 'Woolf / femmes / création', words: ['woolf', 'femme', 'crea', 'ecri', 'littera', 'fiction'] },
                { concept: 'conditions matérielles / lieu', words: ['lieu', 'materiel', 'chambre', 'espace', 'economi', 'autonom'] }
              ],
              modelAnswer: 'En définitive, Woolf démontre que l\'absence d\'un espace autonome et de ressources matérielles entrave la création littéraire féminine.',
              explain: 'Net, conceptuel, élégant : +3 points d\'aisance stylistique !'
            }
          ]
        },
        {
          id: 'u22_n5', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Traquer les lourdeurs & tics de copie', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Repère la phrase qui contient un PLÉONASME ou une FAUTE DE REGISTRE à bannir absolument :',
              lines: [
                '1. Socrate déconstruit méthodiquement la prétention épistémique du rhapsode.',
                '2. L\'exigence d\'absolu rend la tâche de Claude difficile, voire même impossible.',
                '3. Woolf ancre l\'indépendance intellectuelle dans la sécurité financière.',
                '4. Sandoz répond au désespoir romantique par une discipline quotidienne.'
              ],
              answer: 1,
              explain: '« Voire même » est un pléonasme fautif ! « Voire » signifie déjà « et même » : écris simplement « voire impossible ».'
            },
            {
              type: 'mcq',
              prompt: 'Quelle phrase emploie le mot « avatar » dans son VÉRITABLE sens académique ?',
              options: [
                'Claude subit un grave avatar au Salon des Refusés.',
                'Claude Lantier apparaît comme un avatar moderne du mythe antique de Pygmalion.',
                'J\'ai eu un petit avatar dans ma conclusion.',
                'Cet avatar financier ruine l\'atelier.'
              ],
              answer: 1,
              explain: 'Un « avatar » désigne une incarnation ou métamorphose successive d\'un même mythe ou type (jamais une « mésaventure » !).'
            },
            {
              type: 'mcq',
              prompt: 'Quelle formulation est la PLUS rigoureuse concernant le nom « alternative » ?',
              options: [
                'Sandoz propose une autre alternative à Claude.',
                'Claude s\'enferme dans une alternative mortelle : avoir du génie ou en crever.',
                'Il existe trois alternatives possibles.',
                'Une nouvelle alternative plus simple.'
              ],
              answer: 1,
              explain: 'Une alternative est le choix binaire global entre deux branches (ici génie OU mort) — on ne parle pas d\'« une autre alternative ».'
            },
            {
              type: 'fill',
              prompt: 'En français soutenu, on n\'écrit pas « en terme de création », mais « en ___ de création » (ou mieux : « sous l\'angle de »).',
              choices: ['termes', 'terme', 'thermes', 'therme'],
              answer: 'termes',
              explain: 'Toujours au pluriel dans la locution « en termes de » !'
            }
          ]
        },
        {
          id: 'u22_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Boss Unité 22 — Maître de Rhétorique', xp: 35,
          questions: [
            {
              type: 'mcq',
              prompt: '« Il posa son pinceau et ses dernières illusions. » Quelle figure crée ce raccourci saisissant ?',
              options: ['Un zeugme', 'Une hypotypose', 'Une litote', 'Une périphrase'],
              answer: 0,
              explain: 'Le zeugme unit un objet concret (pinceau) et une abstraction (illusions) sous le même verbe.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la formule de Platon « on congédiera le poète couronné de bandelettes et parfumé de myrrhe » (Rép. III/X) relève-t-elle d\'un euphémisme ironique ?',
              options: [
                'Parce que Platon veut organiser une fête pour le poète',
                'Parce que l\'hommage rituel adoucit formellement la brutalité politique d\'une expulsion hors de la Cité',
                'Parce qu\'elle répète le même mot trois fois',
                'Parce qu\'elle compare le poète à un menuisier'
              ],
              answer: 1,
              explain: 'L\'hommage sacré (« couronné ») voile poliment la fermeté inflexible du bannissement civique.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque figure à l\'auteur/passage qui l\'illustre au mieux :',
              pairs: [
                ['Anaphore (« Il est fatal… »)', 'Virginia Woolf, Un lieu à soi (Ch. VI)'],
                ['Hyperbole (« J\'égorgerais père et mère »)', 'Claude Lantier, Zola, L\'Œuvre (Ch. I)'],
                ['Chiasme (« pleurer / rirai — rire / pleurerai »)', 'Ion d\'Éphèse, Platon, Ion (535e)'],
                ['Allégorie (pierre d\'Héraclée)', 'Socrate, Platon, Ion (533d)']
              ],
              explain: 'Quatre citations-figures prêtes à briller en analyse comme en dissertation !'
            },
            {
              type: 'mcq',
              prompt: 'Entre ces 4 phrases, laquelle a le niveau de langue le plus exigeant pour X-ENS / Mines ?',
              options: [
                'En effet, Platon critique beaucoup Homère et dit qu\'il ment.',
                'Platon subvertit l\'autorité tutélaire d\'Homère en révélant l\'indigence ontologique de la mimèsis.',
                'Au final, Homère n\'est pas très sérieux d\'après Platon.',
                'Ça prouve que les poètes font n\'importe quoi dans la cité.'
              ],
              answer: 1,
              explain: 'Verbe précis (« subvertit »), adjectif juste (« tutélaire ») et concept exact (« indigence ontologique ») : prose de Major !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 23 — CULTURE LITTÉRAIRE & ÉTUDES DE LIVRES MAJEURS
    // =========================================================================
    {
      id: 'u23',
      num: 23,
      section: 7,
      sectionTitle: 'Section 7 · Analyse Express, Culture Littéraire & Style de Major',
      title: 'Culture Littéraire & 18 Chefs-d\'Œuvre de la Création',
      subtitle: 'Balzac, Aristote, Kant, Nietzsche, Valéry, Proust, Wilde, Bourdieu, Benjamin… pour briller partout.',
      color: '#B71C1C',
      colorDark: '#7F1D1D',
      chapterId: 'ch10',
      nodes: [
        {
          id: 'u23_n1', type: 'lesson', kind: 'concept', icon: 'book',
          title: 'Antiquité & Esthétique : Aristote, Ovide, Kant', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pourquoi la Poétique d\'Aristote répond-elle directement à la fin de La République X (607d) ?',
              options: [
                'Aristote bannit Homère encore plus sévèrement',
                'Aristote défend « en prose » l\'utilité cognitive et morale de la poésie (mimèsis intelligible et catharsis purificatrice)',
                'Aristote affirme que le poète est fou',
                'Aristote ne parle jamais de tragédie'
              ],
              answer: 1,
              explain: 'Aristote relève le défi lancé par Platon en 607d : montrer que la poésie est « plus philosophique que l\'histoire » et purifie les passions.'
            },
            {
              type: 'mcq',
              prompt: 'Dans Les Métamorphoses d\'Ovide, pourquoi Pygmalion forme-t-il un contraste saisissant avec Claude Lantier ?',
              options: [
                'Parce que Pygmalion est un peintre impressionniste',
                'Parce que la statue d\'ivoire de Pygmalion prend vie par grâce divine, alors que la Femme peinte de Claude vampirise la femme réelle (Christine)',
                'Parce que Pygmalion détruit sa statue',
                'Parce que Claude sculpte dans l\'ivoire'
              ],
              answer: 1,
              explain: 'Un parallèle mythologique lumineux en accroche ou en développement !'
            },
            {
              type: 'fill',
              prompt: 'Selon Kant (Critique de la faculté de juger, § 46), « le ___ est le talent (don naturel) qui donne ses règles à l\'art ».',
              choices: ['génie', 'miroir', 'marché', 'public'],
              answer: 'génie',
              explain: 'Mais Kant ajoute aussitôt que le génie sans goût ni discipline produit des absurdités originales.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque grande figure antique ou philosophique à son concept clé sur la création :',
              pairs: [
                ['Aristote (Poétique)', 'Catharsis & poésie plus philosophique que l\'histoire'],
                ['Ovide (Métamorphoses)', 'Pygmalion, Orphée, Arachné : désir de vie et hybris'],
                ['Kant (3e Critique)', 'Le génie donne ses règles à l\'art (discipliné par le goût)'],
                ['Nietzsche (Humain, trop humain)', 'Démystification du génie au profit de la conscience d\'artisan']
              ],
              explain: 'Quatre piliers philosophiques qui donnent une profondeur rare à tes copies !'
            }
          ]
        },
        {
          id: 'u23_n2', type: 'lesson', kind: 'concept', icon: 'book',
          title: 'Le XIXe siècle créateur : Balzac, Baudelaire, Flaubert, Shelley', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel personnage de Balzac (Le Chef-d\'œuvre inconnu, 1831) préfigure directement la folie picturale de Claude Lantier ?',
              options: ['Rastignac', 'Frenhofer (devant sa « muraille de peinture » et son unique « pied vivant »)', 'Vautrin', 'Le père Goriot'],
              answer: 1,
              explain: 'Zola s\'inspire explicitement de Frenhofer : dix ans de retouches obsessionnelles qui ensevelissent la toile idéale.'
            },
            {
              type: 'mcq',
              prompt: 'Dans Frankenstein ou le Prométhée moderne (1818), quelle erreur classique disqualifie un candidat ?',
              options: [
                'Souligner l\'hybris démiurgique de Victor',
                'Appeler la créature « Frankenstein » au lieu de désigner le savant Victor Frankenstein',
                'Rappeler que Mary Shelley avait 19 ans',
                'Citer la réplique « Tu es mon créateur, mais je suis ton maître »'
              ],
              answer: 1,
              explain: 'Frankenstein est le créateur, jamais le monstre !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque écrivain du XIXe siècle à sa conception célèbre de la création :',
              pairs: [
                ['Gustave Flaubert', 'Affres du style, « gueuloir » et auteur invisible comme Dieu'],
                ['Charles Baudelaire', 'Alchimie poétique (« de la boue faire de l\'or ») & modernité'],
                ['Oscar Wilde', '« La vie imite l\'art bien plus que l\'art n\'imite la vie »'],
                ['Victor Hugo', 'Le poète-mage éclairant les peuples (contre l\'exil platonicien)']
              ],
              explain: 'Un panorama complet du XIXe siècle, directement mobilisable en accroches et ouvertures !'
            },
            {
              type: 'mcq',
              prompt: 'En quoi l\'idéal d\'impersonnalité de Flaubert dialogue-t-il avec Virginia Woolf ?',
              options: [
                'Flaubert détestait les romans',
                'Comme l\'« esprit incandescent » de Woolf, Flaubert exige que l\'ego mesquin de l\'écrivain s\'efface entièrement devant la justesse de l\'œuvre',
                'Flaubert exigeait une rente de 500 £',
                'Flaubert défendait la transe inconsciente'
              ],
              answer: 1,
              explain: 'Magnifique pont stylistique entre le cabinet de Croisset et l\'essai de Woolf !'
            }
          ]
        },
        {
          id: 'u23_n3', type: 'lesson', kind: 'concept', icon: 'book',
          title: 'Le XXe siècle : Proust, Valéry, Rilke, Zweig', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle phrase célèbre de Marcel Proust (Le Temps retrouvé) renverse radicalement le déclassement platonicien de l\'art ?',
              options: [
                '« La littérature n\'est qu\'un reflet du troisième rang »',
                '« La vraie vie, la vie enfin découverte et éclaircie […] c\'est la littérature »',
                '« Tout art est parfaitement inutile »',
                '« Allons travailler »'
              ],
              answer: 1,
              explain: 'Pour Proust, l\'art n\'éloigne pas du vrai : il arrache le réel à l\'opacité de l\'habitude.'
            },
            {
              type: 'mcq',
              prompt: 'Que révèle la célèbre distinction de Paul Valéry entre le « premier vers » et le « second vers » ?',
              options: [
                'Que le second vers doit toujours rimer en -a',
                'Que l\'étincelle initiale gratuite (« donnée par les dieux ») ne fait jamais œuvre sans le labeur lucide du métier',
                'Qu\'il faut écrire en état d\'extase divine',
                'Que le premier vers est inutile'
              ],
              answer: 1,
              explain: 'Valéry synthétise trouvaille initiale et lucidité constructive — réponse royale à l\'Ion !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque auteur du XXe siècle à son apport sur les arcanes créateurs :',
              pairs: [
                ['Rainer Maria Rilke', 'Nécessité intérieure (« Dois-je écrire ? ») et patience solitaire'],
                ['Stefan Zweig', 'Les manuscrits raturés comme laboratoire secret du génie'],
                ['Paul Valéry', '« L\'enthousiasme n\'est pas un état d\'âme d\'écrivain »'],
                ['Marcel Proust', 'Distinction entre « moi social » et « moi profond » créateur']
              ],
              explain: 'Quatre grandes voix du XXe siècle sur l\'atelier intérieur du créateur !'
            },
            {
              type: 'fill',
              prompt: 'Dans Contre Sainte-Beuve, Proust démontre qu\'un livre est le produit d\'un ___ que celui de nos habitudes sociales.',
              choices: ['autre moi', 'dieu antique', 'calcul financier', 'miroir tournant'],
              answer: 'autre moi',
              explain: 'Formidable outil critique contre les explications biographiques simplistes !'
            }
          ]
        },
        { id: 'u23_chest', type: 'chest', title: 'Coffre Culture Générale', icon: 'chest', xp: 25, gems: 25 },
        {
          id: 'u23_n4', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Sciences humaines : Bourdieu, Beauvoir, Barthes, Benjamin', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Relie chacun de ces quatre grands penseurs modernes à son concept phare :',
              pairs: [
                ['Pierre Bourdieu (Les Règles de l\'art)', 'Champ littéraire & critique de l\'idéologie charismatique du créateur incréé'],
                ['Simone de Beauvoir (Le Deuxième Sexe)', 'Arracher les femmes à l\'immanence domestique vers la transcendance créatrice'],
                ['Roland Barthes (La Mort de l\'auteur)', 'Le texte comme tissu de citations accompli par la naissance du lecteur'],
                ['Walter Benjamin (1935)', 'Perte de l\'« aura » à l\'ère de la reproductibilité technique']
              ],
              explain: 'Ces quatre références illuminent Zola, Woolf et les enjeux contemporains (marché, genre, réception, IA) !'
            },
            {
              type: 'mcq',
              prompt: 'Comment la théorie du « champ artistique » de Pierre Bourdieu éclaire-t-elle L\'Œuvre de Zola ?',
              options: [
                'Elle montre que l\'art n\'a aucun lien avec l\'économie',
                'Elle oppose le pôle commercial à succès immédiat (Naudet/Fagerolles) au pôle d\'avant-garde autonome mais économiquement précaire (Claude)',
                'Elle prouve que Claude était un excellent marchand',
                'Elle concerne uniquement l\'Antiquité grecque'
              ],
              answer: 1,
              explain: 'Bourdieu s\'appuie d\'ailleurs directement sur la génération de Flaubert, Manet et Zola dans Les Règles de l\'art !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la notion d\'« aura » chez Walter Benjamin est-elle précieuse pour ouvrir une conclusion en 2026-2027 ?',
              options: [
                'Parce qu\'elle interdit la photographie',
                'Parce qu\'elle permet de penser la mutation actuelle de la création face aux techniques de reproduction et aux IA génératives',
                'Parce qu\'elle date de l\'Antiquité',
                'Parce qu\'elle confirme que seul le génie divin existe'
              ],
              answer: 1,
              explain: 'Une ouverture moderne, précise et jamais gadget sur les arcanes de la création aujourd\'hui !'
            },
            {
              type: 'mcq',
              prompt: 'Que signifie exactement « la mort de l\'Auteur » chez Roland Barthes (1968) ?',
              options: [
                'Que tous les écrivains meurent jeunes comme Claude',
                'Que le sens d\'un texte n\'est pas verrouillé par l\'intention biographique d\'un Auteur-Dieu mais co-construit par le lecteur',
                'Qu\'il ne faut plus signer les livres',
                'Que les romans ne servent plus à rien'
              ],
              answer: 1,
              explain: 'C\'est la « naissance du lecteur » qui achève la vie plurielle d\'une œuvre.'
            }
          ]
        },
        {
          id: 'u23_n5', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Intégrer la culture générale SANS écraser le corpus', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Où est-il le plus judicieux de placer une référence culturelle extérieure (Balzac, Aristote, Kant, Benjamin) dans une dissertation CPGE ?',
              options: [
                'Dans une grande partie entière à la place de Virginia Woolf',
                'En accroche d\'introduction (3–4 lignes), en bref contrepoint dans une transition ou en ouverture finale — toujours au service du corpus Platon/Zola/Woolf',
                'En citant 20 auteurs différents dans chaque paragraphe (effet catalogue)',
                'Nulle part, même à X-ENS'
              ],
              answer: 1,
              explain: 'Règle d\'or : 90 % sur les 3 œuvres au programme, 10 % maximum de culture ciblée et parfaitement intégrée !'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la MAUVAISE manière d\'utiliser une référence culturelle en copie :',
              lines: [
                '1. Ouvrir l\'introduction par le pied vivant de Frenhofer (Balzac) pour introduire la quête d\'absolu chez Zola.',
                '2. Répondre à la clause de République X (607d) en évoquant brièvement la Poétique d\'Aristote.',
                '3. Empiler en 3 lignes les noms de Kant, Hegel, Heidegger, Sartre, Picasso et Mozart sans rien analyser.',
                '4. Conclure en ouvrant sur la perte de l\'aura (Benjamin) à l\'âge des IA génératives.'
              ],
              answer: 2,
              explain: 'Le « name-dropping » (catalogue de noms sans analyse) irrite immédiatement tous les jurys CPGE !'
            },
            {
              type: 'mini_redact',
              prompt: 'Rédige en 15 à 32 mots une accroche d\'introduction utilisant Balzac (Frenhofer) ou Aristote (catharsis) pour introduire le thème des arcanes de la création.',
              sourceExcerpt: 'Objectif : 1 référence culturelle précise + 1 tension sur la création.',
              minWords: 15,
              maxWords: 32,
              requiredGroups: [
                { concept: 'Balzac/Frenhofer ou Aristote/catharsis', words: ['balzac', 'frenhofer', 'muraille', 'aristote', 'poetique', 'catharsis'] },
                { concept: 'création / œuvre / secret / paradoxe', words: ['creation', 'oeuvre', 'arcane', 'secret', 'absolu', 'mimesis', 'verite', 'paradox'] }
              ],
              modelAnswer: 'Dans Le Chef-d\'œuvre inconnu de Balzac, Frenhofer ensevelit dix ans de génie sous une muraille de peinture : cet échec révèle le paradoxe tragique des arcanes de la création.',
              explain: 'Une accroche courte, cultivée et immédiatement problématisée : le jury est conquis dès la 3e ligne !'
            },
            {
              type: 'mcq',
              prompt: 'Pour briller à l\'oral (khôlle / entretien Centrale / ENS), quelle est la meilleure posture avec ta culture personnelle ?',
              options: [
                'Citer des livres que tu n\'as pas lus en espérant que l\'examinateur n\'y connaisse rien',
                'Mobiliser 2 ou 3 ouvrages vraiment maîtrisés (thèse, scène précise, lien au sujet) afin de répondre sereinement aux relances',
                'Refuser toute question dépassant le programme',
                'Parler uniquement de films de science-fiction'
              ],
              answer: 1,
              explain: 'À l\'oral, un examinateur rebondit TOUJOURS sur le livre extérieur que tu mentionnes : mieux vaut 3 livres connus à fond que 15 survolés !'
            }
          ]
        },
        {
          id: 'u23_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Boss Unité 23 — Grand Oral Culture & Livres', xp: 35,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel duo d\'ouvrages illustre le mieux la démystification du « génie miraculeux » au profit du travail patient ?',
              options: [
                'Nietzsche (Humain, trop humain § 163) & Paul Valéry (Variété)',
                'Victor Hugo (Fonction du poète) & Platon (Ion)',
                'Oscar Wilde & Ovide',
                'Mary Shelley & Roland Barthes'
              ],
              answer: 0,
              explain: 'Nietzsche (conscience d\'artisan) et Valéry (façonner le second vers) s\'allient parfaitement à Sandoz (« Allons travailler »).'
            },
            {
              type: 'mcq',
              prompt: 'Quel auteur analyse les ratures de Beethoven et Balzac pour montrer que « l\'œuvre finie efface les arcanes de sa genèse » ?',
              options: ['Stefan Zweig (Le Mystère de la création artistique)', 'Walter Benjamin', 'Pierre Bourdieu', 'Oscar Wilde'],
              answer: 0,
              explain: 'Conférence lumineuse de 1938 en écho direct avec le titre du thème 2026-2027.'
            },
            {
              type: 'pairs',
              prompt: 'Relie chaque livre de culture générale à l\'œuvre du programme avec laquelle il dialogue le plus directement :',
              pairs: [
                ['Aristote, La Poétique', 'Platon, La République X (réhabilitation de la mimèsis)'],
                ['Balzac, Le Chef-d\'œuvre inconnu', 'Zola, L\'Œuvre (Frenhofer → Claude Lantier)'],
                ['Beauvoir, Le Deuxième Sexe', 'Woolf, Un lieu à soi (émancipation créatrice)'],
                ['Valéry, Variété', 'Platon, Ion (lucidité contre transe enthousiaste)']
              ],
              explain: 'Quatre ponts royaux à retenir par cœur pour les concours !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle citation exacte résume le mieux la thèse de Simone de Beauvoir sur la création dans Le Deuxième Sexe ?',
              options: [
                '« L\'art est une illusion du troisième rang »',
                '« On ne naît pas femme : on le devient » — l\'accès à la création exige de passer de l\'immanence domestique à la transcendance du projet',
                '« La vie imite l\'art »',
                '« Le génie est un don divin gratuit »'
              ],
              answer: 1,
              explain: 'Prolongement philosophique direct d\'Un lieu à soi vingt ans plus tard (1949).'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 24 — ORTHOGRAPHE D'ÉLITE, SYNTAXE CPGE & ORAL (BOSS SUPRÊME)
    // =========================================================================
    {
      id: 'u24',
      num: 24,
      section: 7,
      sectionTitle: 'Section 7 · Analyse Express, Culture Littéraire & Style de Major',
      title: 'Orthographe d\'Élite, Syntaxe CPGE & Oral de Khôlle',
      subtitle: 'Zéro faute éliminatoire en langue, maîtrise de l\'oral et couronnement Major.',
      color: '#E53935',
      colorDark: '#B71C1C',
      chapterId: 'ch11',
      nodes: [
        {
          id: 'u24_n1', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Syntaxe de concours : les 4 pièges mortels', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Choisis la SEULE phrase sans faute de syntaxe :',
              options: [
                'Malgré que Claude travaille, il ne pallie pas à sa fêlure.',
                'Bien que Claude travaille sans relâche, il ne parvient pas à pallier sa fêlure.',
                'Après que Claude ait fini sa toile, il se rappelle de son enfance.',
                'Malgré qu\'il ait du talent, Fagerolles l\'imite.'
              ],
              answer: 1,
              explain: '« Bien que » + subjonctif, « pallier quelque chose » (transitif direct), « après que » + indicatif, « se rappeler quelque chose » !'
            },
            {
              type: 'fill',
              prompt: '« Après que le bedeau l\'___ chassée de la pelouse, la narratrice perd son idée. » (mode exigé par après que)',
              choices: ['a', 'ait', 'eût', 'soit'],
              answer: 'a',
              explain: '« Après que » + INDICATIF ! Le subjonctif après « après que » est une faute relevée chaque année dans les rapports de jury.'
            },
            {
              type: 'mcq',
              prompt: 'Laquelle de ces phrases utilise correctement « se rappeler » et « se souvenir » ?',
              options: [
                'Sandoz se rappelle de Plassans avec émotion.',
                'Sandoz se rappelle Plassans (ou : se souvient de Plassans) avec émotion.',
                'Sandoz se souvient Plassans avec émotion.',
                'Sandoz s\'en rappelle de Plassans.'
              ],
              answer: 1,
              explain: 'On « se rappelle quelque chose » (COD direct) mais on « se souvient DE quelque chose » (COI).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque règle syntaxique à son exemple IRREPROCHABLE :',
              pairs: [
                ['Pallier (transitif direct)', 'Pallier le manque d\'instruction'],
                ['Après que + indicatif', 'Après qu\'Aphra Behn a ouvert la voie'],
                ['Bien que + subjonctif', 'Bien que le jury l\'ait refusé'],
                ['Quel(s) que + être', 'Quels que soient les obstacles']
              ],
              explain: 'Quatre automatismes syntaxiques qui te protègent instantanément de toute pénalité de langue !'
            }
          ]
        },
        {
          id: 'u24_n2', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Homophones & Accords pièges de CPGE', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Choisis la phrase 100 % exacte :',
              options: [
                'Le poète est sensé savoir, quoiqu\'en dise Socrate dans cet antique différent.',
                'Le poète est censé savoir, quoi qu\'en dise Socrate dans cet antique différend.',
                'Le poète est censé savoir, quoiqu\'en dise Socrate dans cet antique différend.',
                'Le poète est sensé savoir, quoi qu\'en dise Socrate dans cet antique différent.'
              ],
              answer: 1,
              explain: 'Censé (= supposé) · Quoi que (2 mots = quelle que soit la chose que) · Différend (D = querelle) !'
            },
            {
              type: 'mcq',
              prompt: 'Accorde sans faute : « Les œuvres qu\'elle s\'est ___ refuser ; les écrivaines qui se sont ___. »',
              options: [
                'faites / succédées',
                'fait / succédé',
                'faite / succédé',
                'fait / succédées'
              ],
              answer: 1,
              explain: '« Fait » + infinitif = TOUJOURS invariable ! « Se succéder » (succéder À) = TOUJOURS invariable !'
            },
            {
              type: 'fill',
              prompt: '« Woolf réclame ___ de moyens matériels, ___ une rente de 500 £. »',
              choices: ['davantage / voire', 'd\'avantage / voir', 'davantage / voir', 'd\'avantage / voire'],
              answer: 'davantage / voire',
              explain: 'Davantage (en 1 mot = plus) et voire (avec e = et même).'
            },
            {
              type: 'spot_error',
              prompt: 'Trouve la SEULE phrase comportant une faute d\'accord ou d\'orthographe :',
              lines: [
                '1. Socrate leur démontre que le rhapsode ne possède aucune science.',
                '2. La tâche quotidienne de Sandoz absorbe toute son existence.',
                '3. Le menuisier fabrique le deuxième lit parmi les trois lits de Platon.',
                '4. Socrate leurs oppose la mesure et le calcul de l\'âme rationnelle.'
              ],
              answer: 3,
              explain: 'Devant un verbe, le pronom « leur » est TOUJOURS invariable : jamais de S !'
            }
          ]
        },
        {
          id: 'u24_n3', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Maîtriser la Khôlle & l\'Oral de Français CPGE', xp: 25,
          questions: [
            {
              type: 'order',
              prompt: 'Ordonne les 4 étapes d\'un exposé d\'oral / khôlle de 10 minutes impeccable :',
              answer: [
                '1. Accroche vive, lecture/définition des termes et problématique tendue (1 min 30)',
                '2. Annonce limpide du plan en 2 ou 3 temps progressifs (30 s)',
                '3. Développement argumenté avec citations courtes et voix posée (6 min 30)',
                '4. Conclusion nette répondant au sujet + ouverture maîtrisée vers l\'entretien (1 min 30)'
              ],
              distractors: ['0. Lire ses feuilles tête baissée sans jamais regarder le jury'],
              explain: 'Un oral structuré, chronométré et incarné par le regard vaut immédiatement >15/20 !'
            },
            {
              type: 'mcq',
              prompt: 'Pendant l\'entretien de khôlle, le jury te pose une objection déstabilisante sur ta thèse. Quelle est la réaction Major ?',
              options: [
                'S\'entêter agressivement en disant que le jury a tort',
                'S\'effondrer et renier tout son exposé en bloc',
                'Accueillir la nuance avec calme (« Vous soulevez un point juste… »), reformuler l\'objection et montrer comment elle affine ou déplace ta réflexion',
                'Changer complètement de sujet'
              ],
              answer: 2,
              explain: 'Le jury teste ta souplesse intellectuelle et ta capacité de dialogue, jamais ton entêtement !'
            },
            {
              type: 'mcq',
              prompt: 'À l\'oral de Centrale-Supélec ou de Polytechnique (résumé + commentaire d\'un texte inconnu), quelle est la durée type de préparation ?',
              options: ['5 minutes', '20 à 30 minutes (selon les concours : 30 min à Centrale/X, 20 min en khôlle courante)', '3 heures', 'Aucune préparation'],
              answer: 1,
              explain: 'En 20–30 minutes, tu dois lire deux fois, cerner la thèse et ses articulations, dégager une problématique et noter un plan par mots-clés (jamais tout rédiger !).'
            },
            {
              type: 'word_count',
              prompt: 'Défi ultime de décompte CPGE : combien de mots compte cette phrase piège ?',
              sample: 'Qu\'aujourd\'hui encore, c\'est-à-dire au XXIe siècle, crée-t-on un chef-d\'œuvre à 100 % ?',
              options: [16, 17, 19, 20],
              answer: 19,
              explain: '19 mots exacts : Qu\'(1) aujourd\'hui(2) encore(3) c\'(4) est(5) à(6) dire(7) au(8) XXIe(9) siècle(10) crée(11) on(12, -t- euphonique = 0) un(13) chef(14) d\'(15) œuvre(16) à(17) 100(18) %(19).'
            }
          ]
        },
        { id: 'u24_chest', type: 'chest', title: 'Coffre Suprême Major', icon: 'chest', xp: 30, gems: 30 },
        {
          id: 'u24_n4', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Sujet d\'actualité : Création humaine vs IA générative', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'En quoi l\'IA générative réactive-t-elle l\'image du « miroir tournant » de Platon (La République X, 596d) ?',
              options: [
                'Parce que les serveurs contiennent des miroirs en verre',
                'Parce qu\'elle recombine et produit instantanément des apparences convaincantes sans compréhension vécue ni responsabilité de vérité',
                'Parce que Platon a inventé l\'informatique',
                'Parce qu\'elle interdit la poésie'
              ],
              answer: 1,
              explain: 'Parallèle d\'oral X-ENS/Centrale époustouflant entre le miroir instantané de 596d et les modèles génératifs !'
            },
            {
              type: 'mcq',
              prompt: 'Que répondrait Virginia Woolf à l\'idée qu\'une machine désincarnée pourrait remplacer l\'écrivain ?',
              options: [
                'Elle applaudirait immédiatement',
                'Elle rappellerait que la création s\'enracine dans une expérience corporelle, matérielle et historique vécue (« la lampe dans la colonne vertébrale »)',
                'Elle dirait que la machine a besoin de 500 £',
                'Elle renverrait au Mythe d\'Er'
              ],
              answer: 1,
              explain: 'L\'ancrage corporel et existentiel d\'Un lieu à soi constitue une critique lumineuse de la création désincarnée.'
            },
            {
              type: 'mcq',
              prompt: 'Et que mettrait en lumière Émile Zola face à la création automatisée ?',
              options: [
                'Que le « tempérament » singulier et le combat charnel avec le réel (la « lutte contre l\'Ange ») ne peuvent être délégués sans devenir un produit lisse à la Fagerolles',
                'Que Naudet refuserait de vendre des images générées',
                'Que Claude aimait les copies mécaniques',
                'Rien du tout'
              ],
              answer: 0,
              explain: 'Le produit lisse qui flatte la mode = Fagerolles ; l\'engagement existentiel et risqué = Claude/Sandoz !'
            },
            {
              type: 'mini_redact',
              prompt: 'En 14 à 30 mots, rédige une phrase d\'ouverture de conclusion reliant Walter Benjamin (aura) ou Platon (miroir) à la création à l\'ère de l\'IA.',
              sourceExcerpt: 'Objectif : ouverture élégante, jamais cliché, ancrée dans un concept précis.',
              minWords: 14,
              maxWords: 30,
              requiredGroups: [
                { concept: 'Benjamin/aura ou Platon/miroir', words: ['benjamin', 'aura', 'platon', 'miroir', 'apparence', 'reproduct'] },
                { concept: 'IA / technique / création humaine', words: ['ia', 'intelligence', 'algorith', 'machine', 'numerique', 'technique', 'humain'] }
              ],
              modelAnswer: 'À l\'heure des intelligences artificielles, la perte de l\'aura annoncée par Walter Benjamin réactive l\'enjeu platonicien : que devient la création humaine face au miroir technique ?',
              explain: 'Ouverture de niveau 19/20 : sobre, cultivée et parfaitement reliée au thème !'
            }
          ]
        },
        {
          id: 'u24_n5', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Checklist des 10 dernières minutes de relecture DS', xp: 25,
          questions: [
            {
              type: 'order',
              prompt: 'Ordonne les 4 vérifications prioritaires lors des 10 dernières minutes d\'un DS de Français-Philo :',
              answer: [
                '1. Contrôler le décompte exact du résumé (±10 % et mention du nombre de mots)',
                '2. Vérifier l\'orthographe des titres, auteurs et noms propres (Un lieu à soi, L\'Œuvre, Émile Zola, Socrate, Ion)',
                '3. Traquer les accords sujet-verbe, participes passés et règles pièges (après que, pallier, leur)',
                '4. Relire la transition des parties et la réponse finale de la conclusion à la problématique'
              ],
              distractors: ['0. Tout barrer pour changer entièrement de plan à 5 minutes de la fin'],
              explain: 'Ces 10 minutes de relecture chirurgicale sauvent facilement +2 à +3 points le jour du concours !'
            },
            {
              type: 'mcq',
              prompt: 'En copie manuscrite de concours, comment doit-on typographier les titres d\'œuvres (Ion, La République, L\'Œuvre, Un lieu à soi) ?',
              options: [
                'Entre guillemets uniquement',
                'En les SOULIGNANT systématiquement (équivalent manuscrit de l\'italique imprimé)',
                'Tout en majuscules sans accent',
                'Sans aucune marque typographique'
              ],
              answer: 1,
              explain: 'Les titres d\'œuvres se soulignent à la main (les guillemets servent pour les citations ou les titres d\'articles/chapitres) !'
            },
            {
              type: 'mcq',
              prompt: 'À Centrale-Supélec, que se passe-t-il si ta dissertation dépasse le plafond de 1800 mots ?',
              options: [
                'Le correcteur te félicite pour ta générosité',
                'Une pénalité sévère s\'applique automatiquement (voire arrêt de la correction au-delà du seuil !)',
                'Cela ne concerne que le résumé',
                'La limite est de 5000 mots'
              ],
              answer: 1,
              explain: 'Règle vitale à Centrale-Supélec : résumé 200 mots ±10 % ET dissertation plafonnée à 1800 mots MAX !'
            },
            {
              type: 'mcq',
              prompt: 'En français, les lettres majuscules en début de phrase ou de titre (Émile Zola, L\'Œuvre, À la recherche…) :',
              options: [
                'Ne doivent jamais porter d\'accent',
                'DOIVENT être accentuées (É, À, È, Œ) selon les règles de l\'Académie française',
                'S\'écrivent uniquement en grec',
                'Sont facultatives en CPGE'
              ],
              answer: 1,
              explain: 'Accentuer ses majuscules (« Émile Zola », « À travers… », « L\'Œuvre ») est un signe immédiat de rigueur.'
            }
          ]
        },
        {
          id: 'u24_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'COURONNE ULTIME — Major Français-Philo CPGE', xp: 50,
          questions: [
            {
              type: 'mcq',
              prompt: 'Question de synthèse absolue : quelle formule résume le mieux la confrontation Platon × Zola × Woolf sur « Les arcanes de la création » ?',
              options: [
                'Les trois auteurs sont entièrement d\'accord : seul Dieu crée',
                'De l\'arcane divin qui dépossède le poète (Platon) à l\'atelier tragique où l\'artiste lutte avec le réel (Zola), jusqu\'aux conditions matérielles et à l\'esprit androgyne qui libèrent la voix (Woolf), créer oscille entre mystère, labeur et émancipation',
                'Seul Zola parle véritablement de création',
                'Woolf confirme la condamnation platonicienne de la fiction'
              ],
              answer: 1,
              explain: 'Voici la colonne vertébrale complète de toute l\'année de CPGE 2026-2027 en une phrase !'
            },
            {
              type: 'spot_error',
              prompt: 'Ultime contrôle qualité : repère la SEULE erreur factuelle parmi ces 4 assertions sur le programme :',
              lines: [
                '1. Ion (530a–542b) s\'achève sur le choix ironique d\'Ion qui préfère être nommé « divin » plutôt qu\'« injuste ».',
                '2. La République X au programme s\'arrête en 608b, avant le mythe d\'Er.',
                '3. Dans L\'Œuvre, Claude Lantier se pend devant sa grande toile de la Cité et Sandoz conclut : « Allons travailler. »',
                '4. Dans Une chambre à soi, Virginia Woolf explique que Judith Shakespeare a réussi à faire jouer ses pièces au théâtre du Globe.'
              ],
              answer: 3,
              explain: 'Double piège éliminatoire : 1) Le titre officiel est UN LIEU À SOI ; 2) Judith Shakespeare est refoulée du théâtre et se suicide !'
            },
            {
              type: 'pairs',
              prompt: 'Dernier défi d\'association — 4 citations de Major pour le jour J :',
              pairs: [
                ['Platon, Ion (534b)', '« Chose légère, ailée et sacrée […] hors de sa raison »'],
                ['Platon, Rép. X (597e)', '« Au troisième rang après le roi et la vérité »'],
                ['Zola, L\'Œuvre (Ch. XII)', '« Allons travailler. » (Pierre Sandoz)'],
                ['Woolf, Un lieu à soi (Ch. IV)', '« Les chefs-d\'œuvre ne naissent pas seuls et solitaires »']
              ],
              explain: 'Ces quatre repères t\'ouvrent les portes d\'un 18/20 aux concours !'
            },
            {
              type: 'mcq',
              prompt: 'Tu es prêt pour les concours ! Quelle est l\'attitude gagnante sur toute l\'année de MPSI/MP ?',
              options: [
                'Tout réviser la veille des écrits en avril',
                '15 minutes quotidiennes de Parcours, 1 Analyse Express par semaine, 1 Résumé calibré toutes les deux semaines et des fiches de citations actives',
                'Négliger le français parce que c\'est une filière scientifique (malgré son coeff massif à Centrale et X !)',
                'Apprendre un seul plan tout fait par cœur'
              ],
              answer: 1,
              explain: 'En CPGE scientifique, le Français-Philosophie est le levier le plus rentable du classement (coeff 17/100 à Centrale, 6 à l\'X, 5 aux Mines) : la régularité fait les Majors !'
            }
          ]
        }
      ]
    }
  ];
});
