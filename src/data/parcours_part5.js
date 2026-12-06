// LettresPrépa Major — Parcours Progressif Style Duolingo (Partie 5 : Sections 5 & 6 — Unités 16 à 20)
// Méthodologie Dissertation, Méthodologie Résumé CPGE, Confrontations Triangulaires & Marathon Major X-ENS
// 5 Unités · 30 Leçons + 5 Coffres · 120 Questions variées

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART5 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 16 — MÉTHODOLOGIE DISSERTATION I : SUJET, PROBLÉMATIQUE & PLAN
    // =========================================================================
    {
      id: 'u16',
      num: 16,
      section: 5,
      sectionTitle: 'Section 5 · Méthodologie Concours (Dissertation & Résumé)',
      title: 'Dissertation I : Sujet, Problématique & Plan Croisé',
      subtitle: 'Déconstruire un sujet, bâtir une problématique tendue et éradiquer à jamais le plan tiroir.',
      color: '#E53935',
      colorDark: '#B71C1C',
      chapterId: 'ch7',
      nodes: [
        {
          id: 'u16_n1', type: 'lesson', kind: 'method', icon: 'star',
          title: 'Règles exactes des 6 concours scientifiques', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque concours CPGE scientifique à son format exact d\'épreuve écrite :',
              pairs: [
                ['X-ENS', '4h · Dissertation seule (haute exigence conceptuelle)'],
                ['Mines-Ponts', '3h · Dissertation seule (gestion du temps très serrée !)'],
                ['Centrale-Supélec', '4h · Résumé 200 mots ±10 % + Dissertation 1800 mots MAX'],
                ['CCINP', '4h · Résumé 100 mots ±10 % + Dissertation']
              ],
              explain: 'Connaître le format exact de chaque banque évite les accidents fatals (comme dépasser 1800 mots à Centrale ou mal gérer les 3h des Mines !).'
            },
            {
              type: 'mcq',
              prompt: 'À Centrale-Supélec, quel lien existe entre le texte du résumé et le sujet de la dissertation ?',
              options: [
                'Aucun lien du tout',
                'La dissertation prolonge directement une citation ou un enjeu issu du texte résumé (ou du même thème) — il faut la discuter dans tous ses replis grâce aux 3 œuvres',
                'La dissertation doit recopier le texte résumé',
                'La dissertation ne mobilise que 2 œuvres'
              ],
              answer: 1,
              explain: 'En lisant attentivement le texte du résumé à Centrale et CCINP, tu éclaires déjà les enjeux conceptuels de la dissertation (sans jamais confondre les deux exercices !).'
            },
            {
              type: 'mcq',
              prompt: 'Pour une épreuve double de 4h (Centrale-Supélec ou CCINP), quelle répartition horaire est la plus stratégique ?',
              options: [
                '2h30 pour le résumé + 1h30 pour la dissertation',
                '1h15 maximum pour le résumé (y compris décompte exact) + 2h45 pour la dissertation (dont 35 min brouillon/plan et 15 min relecture)',
                '30 min pour le résumé sans recomptage + 3h30 dissertation',
                'Commencer par rédiger la dissertation au propre sans plan'
              ],
              answer: 1,
              explain: 'Le **1h15 / 2h45** est le standard des majors : assez de soin pour sécuriser 16/20 au résumé, et presque 3 heures pleines pour bâtir une dissertation magistrale.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la règle concernant les références culturelles extérieures (Aristote, Kant, Balzac, Valéry…) en dissertation CPGE ?',
              options: [
                'Elles doivent remplacer l\'une des 3 œuvres au programme',
                'Elles sont interdites partout, même à X-ENS',
                'Les 3 œuvres au programme restent toujours le cœur (90–95 %) ; 1 ou 2 brèves références extérieures pertinentes sont un bonus à X-ENS/Mines si elles dialoguent avec le corpus',
                'Il faut citer au moins 15 philosophes différents'
              ],
              answer: 2,
              explain: 'Ne transforme jamais une copie scientifique en dissertation de Terminale ! Le corpus (Platon, Zola, Woolf) est ton laboratoire obligatoire.'
            }
          ]
        },
        {
          id: 'u16_n2', type: 'lesson', kind: 'method', icon: 'puzzle',
          title: 'Analyser les termes du sujet & problématiser', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Sur le sujet « Le créateur ne sait jamais tout à fait ce qu\'il fait », quel groupe de mots est le VRAI piège qui change tout le plan ?',
              options: [
                'Le mot « Le »',
                'La nuance restrictive « tout à fait » (qui invite à dépasser une opposition binaire savoir absolu / ignorance totale)',
                'Le verbe « fait » uniquement',
                'Aucun mot n\'est important, il suffit de réciter le thème'
              ],
              answer: 1,
              explain: 'Chaque mot compte ! Les adverbes restrictifs (« seulement », « ne… que », « tout à fait », « toujours », « nécessairement ») contiennent souvent la clé de la 3e partie !'
            },
            {
              type: 'spot_error',
              prompt: 'Parmi ces 4 problématiques sur « La création est-elle un don ou une conquête ? », clique sur celle qui est FAIBLE / PLATE (à bannir) :',
              lines: [
                'Si la grâce imprévisible semble présider à l\'étincelle créatrice, le don ne reste-t-il pas stérile tant qu\'il n\'est pas converti en conquête matérielle et laborieuse ?',
                'Dans quelle mesure peut-on se demander si la création est un don ou une conquête dans les trois œuvres au programme ?',
                'L\'œuvre résulte-t-elle d\'un privilège reçu gratuitement, ou d\'un arrachement patient sur la matière, sur soi et sur l\'histoire ?',
                'Faut-il renoncer au mythe du don pour faire de la création une conquête, ou bien l\'effort créateur prépare-t-il justement l\'accueil d\'une grâce imprévue ?'
              ],
              answer: 1,
              explain: 'Bannis à jamais « **Dans quelle mesure peut-on se demander si…** » qui ne fait que répéter l\'énoncé sans dégager aucun paradoxe !'
            },
            {
              type: 'order',
              prompt: 'Remets dans l\'ordre les 4 étapes du brouillon de dissertation (35 minutes chrono) :',
              answer: [
                '1. Déconstruire chaque mot, métaphore et présupposé du sujet',
                '2. Formuler le paradoxe et la problématique en tension',
                '3. Construire le plan en 3 parties progressives confrontant Platon, Zola et Woolf',
                '4. Placer 2 à 3 exemples précis et citations vérifiées par sous-partie'
              ],
              distractors: ['0. Recopier ses fiches de résumé des 3 œuvres dans l\'ordre'],
              explain: 'Un brouillon solide en 35 minutes garantit une rédaction fluide, cohérente et sans hors-sujet.'
            },
            {
              type: 'mini_redact',
              prompt: 'Formule en 15 à 35 mots une problématique tendue (avec paradoxe, SANS « dans quelle mesure ») pour le sujet : « L\'argent corrompt-il ou libère-t-il la création ? »',
              sourceExcerpt: 'Tension : l\'argent semble opposé à la gratuité de l\'art (Naudet, recette d\'Ion), mais son absence écrase le créateur (Woolf 500 £, ruine de Claude).',
              minWords: 15,
              maxWords: 35,
              requiredGroups: [
                { concept: 'corruption / dépendance / vénal', words: ['corromp', 'venal', 'marche', 'asservi', 'trahi', 'gratuit', 'poison'] },
                { concept: 'liberté / autonomie / condition matérielle', words: ['libere', 'liberte', 'autonomie', 'independance', 'condition', 'materiel', 'moyen'] }
              ],
              modelAnswer: 'Si la logique marchande menace d\'asservir la gratuité de l\'art, l\'indépendance financière ne constitue-t-elle pas pourtant la condition concrète sans laquelle la liberté créatrice reste illusoire ?',
              explain: 'Tendue, élégante et dialectique : cette question appelle naturellement les 3 parties du plan !'
            }
          ]
        },
        {
          id: 'u16_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Stratège', xp: 25, gems: 20
        },
        {
          id: 'u16_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Éradiquer le plan tiroir & bâtir un plan dialectique', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel est le défaut mortel de ce plan sur « Créer, est-ce rivaliser avec Dieu ? » :\nI. Pour Platon, seul Dieu crée\nII. Pour Zola, Claude veut être Dieu\nIII. Pour Woolf, créer dépend de 500 £',
              options: [
                'Il manque une 4e partie',
                'C\'est un **plan tiroir par œuvre** : aucune progression dialectique ni confrontation au sein des parties — sanctionné sévèrement par tous les jurys CPGE',
                'Il est trop philosophique',
                'Il n\'a aucun défaut'
              ],
              answer: 1,
              explain: 'Règle absolue : **les titres de tes parties doivent être des IDÉES qui répondent au sujet**, jamais des noms d\'auteurs !'
            },
            {
              type: 'order',
              prompt: 'Ordonne les 3 mouvements d\'un plan dialectique progressif sur « Faut-il s\'oublier soi-même pour créer ? » :',
              answer: [
                'I. L\'effacement du moi ordinaire semble ouvrir l\'accès à la grande création (Ion, incandescence, éclairs de Claude)',
                'II. Pourtant, une perte de soi subie mène à l\'irresponsabilité ou à l\'autodestruction (Rép. X, suicide de Claude, femmes effacées de Woolf)',
                'III. Créer suppose donc non de s\'anéantir, mais de conquérir un « soi » autonome pour le décentrer vers l\'universel (androgynie, Sandoz)'
              ],
              distractors: ['IV. Résumé de la biographie des trois auteurs'],
              explain: 'Admire la progression : **Thèse approfondie → Limites/Renversement → Dépassement conceptuel** (et les 3 œuvres dialoguent partout !).'
            },
            {
              type: 'mcq',
              prompt: 'Quelle différence distingue une vraie **3e partie de dépassement** d\'une mauvaise 3e partie « tiède » (« ça dépend un peu des deux ») ?',
              options: [
                'Une vraie 3e partie change le niveau d\'analyse en introduisant une distinction conceptuelle nouvelle (ex. moyen vs fin, oubli subi vs décentrement choisi, contrainte oppressive vs contrainte féconde)',
                'Une vraie 3e partie répète la 1re partie avec d\'autres mots',
                'Une vraie 3e partie ne cite plus les œuvres',
                'Une vraie 3e partie est très courte (10 lignes)'
              ],
              answer: 0,
              explain: 'Le secret des 18/20 ! Ta 3e partie **lève la contradiction** entre I et II grâce à une **distinction conceptuelle**.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque sujet binaire à la **distinction conceptuelle** qui débloque une 3e partie de Major :',
              pairs: [
                ['L\'argent corrompt-il ou libère-t-il l\'art ?', 'Argent-moyen d\'autonomie (500 £) vs argent-fin (Naudet/Ion)'],
                ['Liberté totale ou contraintes ?', 'Contraintes subies/oppressives vs contraintes choisies/fécondes'],
                ['S\'oublier soi-même pour créer ?', 'Perte de soi subie/aliénation vs décentrement lucide (androgynie)'],
                ['Le doute paralyse-t-il ou féconde-t-il ?', 'Doute subi/paralysant (Claude VIII) vs doute critique/exigeant (Bongrand, Socrate)']
              ],
              explain: 'Mémorise cette technique de la **distinction conceptuelle** : elle transforme instantanément n\'importe quel plan scolaire en plan d\'Ulm !'
            }
          ]
        },
        {
          id: 'u16_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Calibrer sous-parties et équilibre du corpus', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Combien de grandes parties et de sous-parties forment l\'architecture idéale d\'une dissertation CPGE ?',
              options: [
                '2 parties sans sous-parties',
                '3 grandes parties progressives, comportant chacune 2 ou 3 sous-parties argumentatives distinctes (6 à 9 paragraphes bien charpentés)',
                '5 petites parties de 10 lignes',
                'Un bloc continu sans alinéas'
              ],
              answer: 1,
              explain: 'L\'architecture **3 × 2 ou 3 × 3** (équilibrée en longueur !) offre une lisibilité et une puissance démonstrative imbattables.'
            },
            {
              type: 'mcq',
              prompt: 'Au sein d\'une même sous-partie (ex. I.A), faut-il obligatoirement forcer les 3 œuvres ensemble ?',
              options: [
                'Oui, toujours les 3 œuvres dans chaque phrase',
                'Non ! Une sous-partie peut développer finement 1 œuvre principale confrontée à 1 autre, tant que chaque GRANDE partie (I, II, III) mobilise et fait dialoguer les 3 œuvres de manière équilibrée',
                'On ne doit mettre qu\'une œuvre par grande partie',
                'On peut oublier Virginia Woolf si on aime Platon'
              ],
              answer: 1,
              explain: 'Très bonne règle d\'équilibre : éviter le saupoudrage superficiel (3 lignes par œuvre) tout en assurant la présence vivante des 3 œuvres dans I, II et III.'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur le titre de sous-partie qui est MAL FORMULÉ (descriptif/narratif au lieu d\'être argumentatif) :',
              lines: [
                'A. L\'inspiration divine dépossède le poète de toute maîtrise rationnelle (Ion, 534b).',
                'B. Dans le chapitre V de L\'Œuvre, Claude expose Plein air au Salon des Refusés.',
                'C. L\'exclusion matérielle et spatiale étouffe le génie avant même son expression (Woolf, I–III).',
                'D. La fiction lucide révèle des vérités sociales que le discours historique passe sous silence.'
              ],
              answer: 1,
              explain: 'Au brouillon, ne formule JAMAIS une sous-partie comme un simple résumé d\'intrigue ! Remplace-la par l\'**idée démontrée** (« L\'incompréhension d\'un public conformiste fragilise l\'inventeur »).'
            },
            {
              type: 'mcq',
              prompt: 'En copie manuscrite de concours, doit-on écrire les titres apparents (I. / A. / B.) dans la dissertation ?',
              options: [
                'Oui, en gros et surlignés en jaune',
                'NON ! En français-philosophie CPGE, on n\'écrit JAMAIS de titres apparents : la structure se marque par des sauts de ligne entre parties, des alinéas entre sous-parties et des transitions rédigées',
                'Oui, uniquement à X-ENS',
                'Uniquement les chiffres romains I, II, III'
              ],
              answer: 1,
              explain: 'Code impératif des concours littéraires et scientifiques français : **zéro titre apparent**, zéro puce, rédaction entièrement suivie et aérée !'
            }
          ]
        },
        {
          id: 'u16_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'S\'entraîner à diagnostiquer 4 sujets pièges', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Sujet : « Peut-on — et doit-on — percer les arcanes de la création ? » Quel piège fait chuter la moitié des candidats ?',
              options: [
                'Oublier de traiter distinctement les deux verbes : « peut-on » (possibilité de connaissance) ET « doit-on » (légitimité morale/esthétique)',
                'Parler de Platon',
                'Définir le mot arcane',
                'Faire 3 parties'
              ],
              answer: 0,
              explain: 'Face à une question double, traite **explicitement les deux volets** dès la problématique et dans la progression du plan.'
            },
            {
              type: 'mcq',
              prompt: 'Sujet citation : « Il faut avoir du génie ou en crever ! » (Zola). Quelle erreur ruine immédiatement la copie ?',
              options: [
                'Attribuer la phrase à Claude Lantier',
                'Attribuer la phrase à la thèse personnelle de Zola en oubliant le contrepoint de Sandoz (« Allons travailler ») et la discussion avec Platon et Woolf',
                'Nuancer l\'impératif « Il faut »',
                'Citer le chapitre IX'
              ],
              answer: 1,
              explain: 'Toujours vérifier **qui parle** dans une citation-sujet tirée d\'un roman ou d\'un dialogue !'
            },
            {
              type: 'mcq',
              prompt: 'Sujet : « La création doit-elle être utile ? » Quel passage du programme constitue le pivot incontournable ?',
              options: [
                'République X, 607d (« non seulement agréable, mais utile aux États et à la vie humaine »)',
                'La naissance de Jacques à Bennecourt',
                'Le chat sans queue à Oxbridge',
                'Le concours d\'Épidaure'
              ],
              answer: 0,
              explain: 'Repérer immédiatement le passage-matrice du sujet (ici *Rép. X*, 607d) ancre ta copie au cœur du programme !'
            },
            {
              type: 'mcq',
              prompt: 'Sujet Centrale-Supélec : combien de mots ta dissertation doit-elle faire au MAXIMUM ?',
              options: ['1000 mots', '1500 mots', '1800 mots maximum (environ 5 à 6 pages standard)', '3000 mots'],
              answer: 2,
              explain: 'À Centrale-Supélec, le plafond de **1800 mots** est strictement contrôlé : écris dense, précis et sans délayage !'
            }
          ]
        },
        {
          id: 'u16_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 16', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle caractéristique définit un véritable PLAN DE MAJOR en CPGE scientifique ?',
              options: [
                'Trois parties chronologiques (Antiquité, XIXe s., XXe s.)',
                'Trois parties progressives (thèse → renversement/limite → dépassement conceptuel) confrontant Platon, Zola et Woolf au sein de chacune d\'elles, sans titres apparents',
                'Deux parties Pour / Contre avec des puces',
                'Une seule œuvre étudiée en profondeur'
              ],
              answer: 1,
              explain: 'La règle d\'or gravée pour toute ta prépa !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule consigne FAUSSE sur la dissertation CPGE :',
              lines: [
                'À Mines-Ponts, l\'épreuve dure 3 heures et consiste en une dissertation seule.',
                'Une problématique efficace met en scène une tension paradoxale plutôt qu\'un « Dans quelle mesure » vide.',
                'En copie de concours, il faut écrire en majuscules et souligner les titres « I. », « II. », « III. ».',
                'Les 3 œuvres doivent être soulignées à la main (ou mises en italique au clavier) : Ion, La République, L\'Œuvre, Un lieu à soi.'
              ],
              answer: 2,
              explain: 'JAMAIS de titres apparents dans une dissertation de Français-Philosophie CPGE !'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS — Relie chaque erreur de brouillon à son remède Major :',
              pairs: [
                ['Plan tiroir par œuvre', 'Classer par idées et croiser Platon, Zola et Woolf dans I, II, III'],
                ['3e partie molle (« un peu des deux »)', 'Introduire une distinction conceptuelle qui dépasse l\'opposition'],
                ['Hors-sujet « récitation du thème »', 'Déconstruire chaque mot et adverbe restrictif de l\'énoncé'],
                ['Manque de temps à Mines-Ponts (3h)', 'Limiter le brouillon à 30 min max et garder 10 min de relecture']
              ],
              explain: 'Unité 16 maîtrisée ! Passons à la rédaction d\'élite (Intro, AEIC, Transitions, Style).'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle citation exacte du corpus permet de lancer une problématique sur « Fiction et vérité » ?',
              options: [
                '« Des mensonges vont couler de mes lèvres, mais peut-être s\'y mêlera-t-il un peu de vérité » (Woolf, I) confrontée à « de trois rangs après le roi et la vérité » (Platon, Rép. X, 597e)',
                '« Allons travailler » uniquement',
                '« Le chat sans queue »',
                '« Le pont des Saints-Pères »'
              ],
              answer: 0,
              explain: 'Une confrontation directe d\'une puissance imparable !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 17 — MÉTHODOLOGIE DISSERTATION II : INTRO, AEIC, STYLE & LANGUE
    // =========================================================================
    {
      id: 'u17',
      num: 17,
      section: 5,
      sectionTitle: 'Section 5 · Méthodologie Concours (Dissertation & Résumé)',
      title: 'Dissertation II : Intro 4 Temps, AEIC & Style Major',
      subtitle: 'Maîtriser l\'architecture de l\'introduction, du paragraphe AEIC, des transitions, de la conclusion et de la langue.',
      color: '#D81B60',
      colorDark: '#AD1457',
      chapterId: 'ch7',
      nodes: [
        {
          id: 'u17_n1', type: 'lesson', kind: 'method', icon: 'star',
          title: 'L\'Introduction en 4 temps (zéro faux pas)', xp: 20,
          questions: [
            {
              type: 'order',
              prompt: 'Remets dans l\'ordre strict les 4 étapes obligatoires d\'une introduction de dissertation CPGE :',
              answer: [
                '1. Amorce sobre et ciblée (paradoxe, étymologie ou fait esthétique précis)',
                '2. Citation intégrale du sujet, analyse de ses termes et présentation rapide des 3 œuvres',
                '3. Problématique tendue (question(s) mettant au jour le nœud du problème)',
                '4. Annonce fluide et naturelle des 3 mouvements du plan'
              ],
              distractors: ['5. Citation de la conclusion dès la première ligne'],
              explain: 'Une introduction réussie fait 15 à 20 lignes denses, en **un seul paragraphe** (ou deux au maximum), sans saut de ligne entre les 4 étapes.'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase d\'annonce de plan qui est LOURDE / SCOLAIRE (à remplacer) :',
              lines: [
                'Nous examinerons d\'abord en quoi le mystère inspiré semble échapper à la raison, avant d\'en dévoiler les coulisses matérielles et laborieuses, pour enfin montrer comment travail et liberté se fécondent.',
                'Dans un premier temps nous allons parler de l\'inspiration, puis dans un deuxième temps nous verrons le travail, et enfin dans un troisième temps nous ferons une synthèse.',
                'Si la création apparaît d\'abord comme une rupture avec la vie ordinaire, un second moment révélera combien elle s\'y enracine, ce qui nous conduira à penser leur fécondation réciproque.',
                'Après avoir mesuré la séduction trompeuse des fictions, il conviendra d\'en réévaluer la portée cognitive, afin de définir les conditions d\'une fiction lucide.'
              ],
              answer: 1,
              explain: 'Évite les formules mécaniques (« Dans un premier temps nous allons parler de… ») : annonce la **progression logique** de ta pensée avec des verbes précis !'
            },
            {
              type: 'mcq',
              prompt: 'Si le sujet comporte une citation longue (ex. 3 lignes de Sartre ou Baudelaire), que faut-il faire dans l\'introduction ?',
              options: [
                'Ne jamais la recopier, le correcteur la connaît',
                'L\'intégrer fidèlement (en entier ou en ses membres essentiels) entre guillemets en nommant son auteur si indiqué, puis en dégager immédiatement la tension',
                'La reléguer en conclusion',
                'La résumer en un seul mot'
              ],
              answer: 1,
              explain: 'Une copie doit toujours être **autonome** : le lecteur doit comprendre le sujet exact dès l\'introduction.'
            },
            {
              type: 'mcq',
              prompt: 'Comment présenter les trois œuvres en introduction sans tomber dans le catalogue ennuyeux (« Nous utiliserons trois œuvres : premièrement… ») ?',
              options: [
                'En les insérant directement dans la montée vers le paradoxe (ex. « tandis que Platon…, Zola… et Woolf… »)',
                'En faisant une liste à puces',
                'En ne les nommant pas du tout dans l\'introduction',
                'En résumant leurs intrigues sur 20 lignes'
              ],
              answer: 0,
              explain: 'Présenter les 3 œuvres **en tension dès l\'introduction** (2–3 phrases max) montre déjà que tu maîtrises leur dialogue !'
            }
          ]
        },
        {
          id: 'u17_n2', type: 'lesson', kind: 'method', icon: 'puzzle',
          title: 'Le Paragraphe AEIC et les Transitions', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Décode chaque lettre de la méthode **AEIC** pour construire un paragraphe en béton :',
              pairs: [
                ['A — Argument', 'Énoncer clairement l\'idée directrice dès la 1re phrase du paragraphe'],
                ['E — Exemple & Citation', 'Ancrer dans un épisode précis + courte citation référencée (Stephanus/chapitre)'],
                ['I — Interprétation', 'Analyser 1 ou 2 mots clés de la citation ou du procédé littéraire'],
                ['C — Confrontation / Lien', 'Rebondir sur une autre œuvre et rattacher explicitement au sujet']
              ],
              explain: 'Un paragraphe qui s\'arrête à E (« comme on le voit chez Zola ») plafonne à 11/20. C\'est **I + C** qui propulsent la copie vers 17–19/20 !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi faut-il TOUJOURS commenter une citation courte plutôt que de la poser seule en fin de paragraphe ?',
              options: [
                'Pour allonger artificiellement la copie',
                'Parce qu\'une citation n\'est jamais une preuve par autorité : analyser sa métaphore, sa syntaxe ou son locuteur prouve que tu penses AVEC le texte',
                'Parce que les citations longues sont interdites par la loi',
                'Pour éviter d\'indiquer le chapitre'
              ],
              answer: 1,
              explain: 'Exemple : après « médiocre accouplée à médiocre » (603b), commente la métaphore de l\'**engendrement** !'
            },
            {
              type: 'order',
              prompt: 'Construis une **transition modèle** entre la Partie I (l\'art comme don mystérieux) et la Partie II (l\'art comme labeur et conditions matérielles) :',
              answer: [
                'Bilan : Ainsi, l\'acte créateur semble d\'abord excéder tout calcul rationnel.',
                'Limite : Toutefois, s\'en tenir à ce mystère risque d\'ériger le génie en miracle inaccessible et d\'occulter son coût réel.',
                'Ouverture II : Il convient dès lors d\'entrer dans les coulisses laborieuses et matérielles qui conditionnent toute œuvre.'
              ],
              distractors: ['Passons maintenant à la deuxième partie sur Zola et Woolf.'],
              explain: 'Une vraie transition comporte 3 micro-temps en 3–4 lignes : **Bilan de I → Limite/Objection → Nécessité de II**.'
            },
            {
              type: 'mcq',
              prompt: 'Que doit contenir une **Conclusion** de dissertation de calibre Major (10–12 lignes) ?',
              options: [
                'Un nouvel argument jamais vu dans le devoir',
                '1) Un bilan synthétique progressif répondant franchement à la problématique, puis 2) une clausule frappante ou une ouverture pertinente (mieux vaut aucune ouverture qu\'une question banale !)',
                'Uniquement une citation sans commentaire',
                'Un résumé de la vie des trois auteurs'
              ],
              answer: 1,
              explain: 'Règle d\'or : **jamais de nouvel exemple majeur** en conclusion, et préfère une belle **phrase de clôture** à une question d\'ouverture bateau (« Et avec l\'IA aujourd\'hui ? » si mal amenée).'
            }
          ]
        },
        {
          id: 'u17_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de la Plume', xp: 25, gems: 20
        },
        {
          id: 'u17_n3', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Orthographe, Syntaxe & Connecteurs (zéro faute !)', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Chasse aux fautes de langue fatales aux concours ! Clique sur la phrase FAUTIVE :',
              lines: [
                'Bien que Socrate admire Homère, il subordonne la poésie à la recherche du vrai.',
                'Malgré que Claude travaille avec acharnement, sa volonté se trouve paralysée.',
                'Quoique la narratrice ironise volontiers, son diagnostic économique reste implacable.',
                'Aussi Sandoz conclut-il le roman par un sobre appel au travail.'
              ],
              answer: 1,
              explain: '**« Malgré que » est une faute grave** (hors « malgré qu\'il en ait ») ! Écris toujours **« Bien que + subjonctif »** ou « **Malgré + nom** ».'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la faute d\'accord de participe passé dans cette copie :',
              lines: [
                'Les conditions matérielles que Virginia Woolf a analysées conditionnent la liberté de l\'esprit.',
                'Christine s\'est donnée entièrement à Claude au chapitre VI.',
                'Les deux femmes se sont parlées longuement dans le laboratoire de Mary Carmichael.',
                'Les illusions que Platon a dénoncées au livre X séduisent la partie irrationnelle de l\'âme.'
              ],
              answer: 2,
              explain: 'Piège grammatical classique ! On parle **À** quelqu\'un (COI, pas COD !) → **« se sont parlé »** (invariable !). Idem : *elles se sont succédé, elles se sont nui, elles se sont plu*.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque connecteur logique à son usage exact (zéro confusion !) :',
              pairs: [
                ['Or', 'Introduit une mineure / un fait nouveau qui relance un raisonnement'],
                ['En effet', 'Justifie et prouve l\'affirmation qui précède'],
                ['En fait / En réalité', 'Rectifie une apparence fausse (jamais synonyme de « en effet » !)'],
                ['Aussi (+ inversion sujet-verbe)', 'Introduit une conséquence (« Aussi Platon conclut-il… »)']
              ],
              explain: 'Confondre « en effet » et « en fait », ou oublier l\'inversion après « Aussi » en tête de phrase, trahit immédiatement une langue mal maîtrisée.'
            },
            {
              type: 'mcq',
              prompt: 'Choisis l\'orthographe 100 % exacte de cette phrase de dissertation :',
              options: [
                'Quelque soit son génie, Judith échoue ; quelque brillants que soient ses dons, la société l\'étouffe.',
                'Quel que soit son génie, Judith échoue ; quelque brillants que soient ses dons, la société l\'étouffe.',
                'Quels que soient son génie, Judith échoue ; quelques brillants que soient ses dons.',
                'Quelque soit son génie ; quels que brillants que soient ses dons.'
              ],
              answer: 1,
              explain: 'Règle d\'or : devant **être** → **quel que** en 2 mots accordé avec le sujet (*quel que soit son génie*) ; devant un **adjectif** → **quelque** adverbe INVARIABLE (= *si… que*, *quelque brillants que soient…*) !'
            }
          ]
        },
        {
          id: 'u17_n4', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Enrichir son lexique critique (verbes de Major)', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Remplace chaque verbe mou/scolaire par son verbe analytique de niveau Major :',
              pairs: [
                ['Platon « dit que c\'est faux »', 'Platon **récuse / déconstruit** la prétention au savoir'],
                ['Woolf « montre que ça vient de l\'argent »', 'Woolf **indexe / arrime** la liberté intellectuelle aux conditions matérielles'],
                ['Zola « rend le mythe moins magique »', 'Zola **démystifie / désenchante** la figure romantique du génie'],
                ['Woolf « renverse l\'idée de Platon »', 'Woolf **subvertit / infléchit** le procès platonicien de la fiction']
              ],
              explain: 'Un verbe précis économise dix mots creux et donne immédiatement de l\'autorité à ta prose !'
            },
            {
              type: 'mini_redact',
              prompt: 'Réécris cette phrase molle en prose de Major (12 à 26 mots) : « Dans son livre, Zola dit que Claude est très fort pour voir les choses mais qu\'il n\'arrive pas à les finir. »',
              sourceExcerpt: 'Objectif : remplacer les mots mous (« livre, dit, très fort, choses ») par un lexique précis (L\'Œuvre, visionnaire, impuissance, exécution).',
              minWords: 12,
              maxWords: 26,
              requiredGroups: [
                { concept: 'Zola / L\'Œuvre / Claude', words: ['zola', 'oeuvre', 'claude'] },
                { concept: 'vision / génie vs impuissance / achèvement', words: ['vision', 'genie', 'impuissance', 'inachev', 'execution', 'paraly', 'echec'] }
              ],
              modelAnswer: 'Dans L\'Œuvre, Zola dramatise l\'écart tragique qui sépare la puissance visionnaire de Claude de son impuissance à achever la toile.',
              explain: 'Compare les deux phrases : la seconde vaut instantanément 4 points de plus sur la note de style !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi doit-on éviter les guillemets paresseux (« la "création" est un "mystère" ») ?',
              options: [
                'Parce que les guillemets servent UNIQUEMENT aux citations exactes, aux termes empruntés au sujet ou à une mise à distance ironique précise',
                'Parce que les guillemets sont interdits en français',
                'Parce que ça coûte trop de mots en dissertation',
                'Parce que seuls les titres prennent des guillemets'
              ],
              answer: 0,
              explain: 'Les guillemets d\'excuse (« le "génie" ») donnent une impression de flou intellectuel : assume tes concepts ou définis-les !'
            },
            {
              type: 'mcq',
              prompt: 'Comment doit-on noter un titre d\'œuvre (*Ion*, *La République*, *L\'Œuvre*, *Un lieu à soi*) sur une copie manuscrite de concours ?',
              options: [
                'Entre guillemets uniquement',
                'En le **soulignant** proprement (équivalent manuscrit de l\'italique), tandis que les titres de tableaux ou chapitres peuvent être soulignés ou entre guillemets',
                'En tout majuscules',
                'Sans aucune marque typographique'
              ],
              answer: 1,
              explain: 'Convention typographique absolue : **italique** au clavier = **souligné** à la main !'
            }
          ]
        },
        {
          id: 'u17_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Oral & Khôlle de Français-Philo en MPSI', xp: 25,
          questions: [
            {
              type: 'order',
              prompt: 'Remets dans l\'ordre les 4 temps gagnants d\'un exposé oral CPGE (10 min, Mines / X / khôlle) :',
              answer: [
                '1. Présentation rapide du texte, thèse centrale et mouvement logique (2 min)',
                '2. Problématique et annonce claire du plan de discussion (1 min)',
                '3. Discussion argumentée en 2 ou 3 axes mêlant analyse du texte et références culturelles (6 min)',
                '4. Conclusion nette répondant à la problématique (1 min)'
              ],
              distractors: ['5. Lire mot à mot tout le texte pendant 5 minutes'],
              explain: 'Ce calibrage de 10 minutes fait la différence dès les premières khôlles de MPSI jusqu\'aux oraux de Mines-Ponts et de l\'X !'
            },
            {
              type: 'mcq',
              prompt: 'Pendant l\'entretien de 10 minutes qui suit l\'exposé oral, le jury te pose une objection solide contre l\'un de tes arguments. Quelle est la réaction de Major ?',
              options: [
                'T\'entêter agressivement pour prouver que tu as toujours raison',
                'Accueillir l\'objection avec calme (« Vous avez raison sur ce point ; cela invite précisément à distinguer… »), reformuler et approfondir le débat',
                'Dire « Je ne sais pas » et te taire',
                'Relire tes notes sans regarder l\'examinateur'
              ],
              answer: 1,
              explain: 'L\'entretien teste ta **souplesse intellectuelle** et ta capacité à penser en direct : rebondir sur une objection rapporte énormément de points !'
            },
            {
              type: 'mcq',
              prompt: 'Les textes donnés à l\'oral de Polytechnique (X) et de Mines-Ponts portent-ils obligatoirement sur le thème annuel « Les arcanes de la création » ?',
              options: [
                'Oui, toujours sur les 3 œuvres au programme',
                'NON ! Les oraux de l\'X et des Mines portent sur des textes de **culture générale variés** (philosophie, société, sciences, art, politique) — où tu peux toutefois mobiliser tes œuvres si elles éclairent le sujet',
                'Ils portent uniquement sur Platon',
                'Il n\'y a pas d\'oral de français à l\'X'
              ],
              answer: 1,
              explain: 'Information stratégique vitale pour un MPSI : cultive dès la sup ta culture générale au-delà du seul thème de l\'année !'
            },
            {
              type: 'mcq',
              prompt: 'En fin d\'épreuve écrite, quelle est la meilleure méthode pour rentabiliser tes 10–15 minutes de relecture ?',
              options: [
                'Relire très vite de bout en bout sans objectif',
                'Faire 2 passes ciblées : 1re passe purement grammaticale (accords verbe/sujet, participes passés, homophones) ; 2e passe typographique (titres soulignés, majuscules, ponctuation, mots oubliés)',
                'Réécrire toute la conclusion au dernier moment',
                'Rendre sa copie 15 minutes en avance'
              ],
              answer: 1,
              explain: 'On ne rend JAMAIS une copie en avance ! Une double passe ciblée sauve typiquement 2 à 3 points de langue.'
            }
          ]
        },
        {
          id: 'u17_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 17', xp: 40,
          questions: [
            {
              type: 'spot_error',
              prompt: '👑 BOSS — Clique sur la seule phrase contenant une FAUTE DE FRANÇAIS :',
              lines: [
                'Quels que soient les obstacles matériels, Jane Austen préserve la justesse de sa voix.',
                'Les deux héroïnes de Mary Carmichael se sont succédées dans le laboratoire.',
                'Aussi Socrate conclut-il à l\'absence de technè chez le rhapsode.',
                'Bien que Claude travaille sans relâche, l\'œuvre idéale se dérobe sans cesse.'
              ],
              answer: 1,
              explain: 'On succède **À** quelqu\'un (COI) → **« se sont succédé »** (invariable !).'
            },
            {
              type: 'order',
              prompt: '👑 BOSS — Remets dans l\'ordre les 4 étapes du paragraphe AEIC :',
              answer: ['A — Argument directeur', 'E — Exemple précis & citation courte référencée', 'I — Interprétation micro-textuelle', 'C — Confrontation & retour au sujet'],
              distractors: ['R — Résumé complet de l\'intrigue'],
              explain: 'AEIC = ton réflexe automatique pour chaque paragraphe !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — Quelle transition entre I et II est digne d\'un 18/20 ?',
              options: [
                '« Maintenant nous allons passer à la deuxième partie qui dit le contraire. »',
                '« Si l\'inspiration semble d\'abord affranchir l\'artiste des règles ordinaires, une telle conception masque toutefois le labeur et les bases matérielles sans lesquels aucun don ne s\'accomplit ; il faut donc entrer dans les coulisses concrètes de la création. »',
                '« Platon pense cela. Voyons maintenant Zola et Woolf. »',
                'Aucune transition n\'est nécessaire entre I et II.'
              ],
              answer: 1,
              explain: 'Fluide, dense, logique : bilan + limite + ouverture !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS — En copie manuscrite, comment écris-tu correctement les titres des 3 œuvres ?',
              options: [
                'Ion, La République, L\'Œuvre et Un lieu à soi (tous soulignés à la main)',
                '« Ion », « la république », « L\'oeuvre », « Une chambre à soi »',
                'ION, LA REPUBLIQUE, L\'OEUVRE, UN LIEU A SOI',
                'Sans souligner ni majuscules'
              ],
              answer: 0,
              explain: 'Unité 17 validée ! Direction le champ de bataille le plus rentable des concours : le Résumé de texte CPGE (Unité 18).'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 18 — MÉTHODOLOGIE RÉSUMÉ CPGE : DÉCOMPTE, ÉNONCIATION & COMPRESSION
    // =========================================================================
    {
      id: 'u18',
      num: 18,
      section: 5,
      sectionTitle: 'Section 5 · Méthodologie Concours (Dissertation & Résumé)',
      title: 'Résumé CPGE : Décompte Officiel & Compression Chirurgicale',
      subtitle: 'Maîtriser les règles exactes Centrale (200 mots) / CCINP (100 mots), l\'énonciation interne et les techniques de condensation.',
      color: '#FF9600',
      colorDark: '#D97706',
      chapterId: 'ch8',
      nodes: [
        {
          id: 'u18_n1', type: 'lesson', kind: 'method', icon: 'star',
          title: 'Les 5 lois d\'airain du Résumé CPGE', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque règle du résumé CPGE à sa sanction ou sa justification :',
              pairs: [
                ['Énonciation interne (« je/nous » de l\'auteur)', 'Interdiction absolue de « l\'auteur affirme que » ou « ce texte montre »'],
                ['Fourchette ±10 % stricte', 'CCINP : [90 ; 110] mots · Centrale : [180 ; 220] mots'],
                ['Reformulation intégrale', 'Éviter tout collage servile ; ne garder que les termes techniques irremplaçables'],
                ['Neutralité et ordre logique fidèle', 'Suivre le mouvement exact du texte sans rien ajouter ni critiquer']
              ],
              explain: 'Ces 4 règles forment le contrat inviolable du résumé de texte en prépa scientifique !'
            },
            {
              type: 'spot_error',
              prompt: 'Clique sur la phrase qui VIOLE gravement le pacte d\'énonciation du résumé CPGE :',
              lines: [
                'Nous attribuons volontiers le génie à un miracle parce que cette croyance excuse notre paresse.',
                'Pourtant, l\'atelier révèle un labeur ingrat que l\'œuvre achevée dissimule soigneusement.',
                'Dans le troisième paragraphe, l\'auteur nuance son propos en expliquant que la routine mécanique échoue aussi.',
                'L\'inspiration véritable jaillit ainsi d\'un métier longuement pratiqué, ouvert à l\'imprévu.'
              ],
              answer: 2,
              explain: 'Faute rédhibitoire (« Dans le troisième paragraphe, l\'auteur nuance… ») ! On remplace directement par : « **Cependant, la routine mécanique échoue aussi…** »'
            },
            {
              type: 'mcq',
              prompt: 'Tu résumes au CCINP un texte philosophique qui parle de l\'imitation sans jamais nommer Platon. Peux-tu ajouter « comme le dit Platon au livre X » dans ton résumé ?',
              options: [
                'Oui, cela montre ta culture du programme !',
                'JAMAIS ! Le résumé exige une fidélité absolue au seul texte source : toute référence extérieure ajoutée est une faute grave',
                'Oui, uniquement en conclusion du résumé',
                'Seulement s\'il reste des mots libres'
              ],
              answer: 1,
              explain: 'Piège redoutable des candidats de sup ! Garde Platon, Zola et Woolf pour la **dissertation**, JAMAIS en ajout dans le résumé !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle stratégie de calibration des mots recommande-t-on pour ne jamais subir de pénalité de comptage ?',
              options: [
                'Viser pile 110 mots au CCINP ou 220 à Centrale',
                'Viser le cœur de la fourchette (97–103 mots au CCINP, 195–205 à Centrale) et indiquer honnêtement son décompte exact',
                'Écrire 125 mots et inscrire « 108 mots » en bas',
                'Ne pas compter les apostrophes'
              ],
              answer: 1,
              explain: 'Viser le centre de la cible absorbe toute divergence marginale de décompte d\'un correcteur à l\'autre (et ne JAMAIS tricher sur le total annoncé !).'
            }
          ]
        },
        {
          id: 'u18_n2', type: 'lesson', kind: 'method', icon: 'puzzle',
          title: 'Maîtriser le Décompte Officiel Mot à Mot', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque cas typographique piège à son décompte officiel CPGE :',
              pairs: [
                ['l\'art · d\'une · qu\'il', '2 mots chacun (élision)'],
                ['aujourd\'hui · quelqu\'un', '1 mot chacun (exception lexicalisée)'],
                ['chef-d\'œuvre', '3 mots (chef + d\' + œuvre)'],
                ['c\'est-à-dire', '4 mots (c\' + est + à + dire)']
              ],
              explain: 'Retiens ces 4 étalons par cœur — ils reviennent dans 90 % des copies !'
            },
            {
              type: 'word_count',
              prompt: 'Test chrono Décompte CPGE : combien de mots compte exactement cette phrase ?\n« Aujourd\'hui, c\'est-à-dire au XXIe siècle, crée-t-on encore des chefs-d\'œuvre ? »',
              sample: 'Aujourd\'hui, c\'est-à-dire au XXIe siècle, crée-t-on encore des chefs-d\'œuvre ?',
              options: [12, 13, 14, 15],
              answer: 15,
              explain: '**15 mots** : Aujourd\'hui (1) c\' (2) est (3) à (4) dire (5) au (6) XXIe (7) siècle (8) crée (9) [-t- = 0] on (10) encore (11) des (12) chefs (13) d\' (14) œuvre (15) !'
            },
            {
              type: 'word_count',
              prompt: 'Test chrono n° 2 : combien de mots compte cette phrase avec nombres et symboles ?\n« 500 £ valent-elles plus que 10 % d\'un héritage ? »',
              sample: '500 £ valent-elles plus que 10 % d\'un héritage ?',
              options: [10, 11, 12, 13],
              answer: 11,
              explain: '**11 mots** : 500 (1) £ (2) valent (3) elles (4) plus (5) que (6) 10 (7) % (8) d\' (9) un (10) héritage (11).'
            },
            {
              type: 'word_count',
              prompt: 'Test chrono n° 3 : combien de mots compte cette phrase ?\n« Y a-t-il, peut-être, un au-delà de l\'imitation ? »',
              sample: 'Y a-t-il, peut-être, un au-delà de l\'imitation ?',
              options: [9, 10, 11, 12],
              answer: 11,
              explain: '**11 mots** : Y (1) a (2) [-t- = 0] il (3) peut (4) être (5) un (6) au (7) delà (8) de (9) l\' (10) imitation (11) !'
            }
          ]
        },
        {
          id: 'u18_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Compteur d\'Élite', xp: 25, gems: 20
        },
        {
          id: 'u18_n3', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Les 6 techniques de compression syntaxique', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque tournure lourde à sa compression chirurgicale de Major :',
              pairs: [
                ['« peintres, sculpteurs, musiciens et poètes » (6 mots)', '« les artistes » (2 mots — hyperonyme)'],
                ['« l\'écrivain qui refuse de suivre les modes » (9 mots)', '« l\'écrivain anticonformiste » (4 mots — adjectivation)'],
                ['« mettre en évidence le fait que » (6 mots)', '« révéler que » (2 mots — verbe plein)'],
                ['« parce que cela entraîne le fait que » (7 mots)', '« : » (deux-points logique = 0 mot !)']
              ],
              explain: 'Gagner 15 à 20 mots par compression élégante te permet de **sauver toutes les nuances logiques** du texte source !'
            },
            {
              type: 'mini_redact',
              prompt: 'Atelier Compression (8 à 16 mots MAX, énonciation interne obligatoire) : condense cette phrase de 31 mots sans perdre l\'idée !\n« L\'artiste qui refuse de se soumettre aux goûts faciles de la foule contemporaine risque souvent de subir les moqueries, l\'indifférence et la pauvreté de la part de son époque. »',
              sourceExcerpt: 'L\'artiste qui refuse de se soumettre aux goûts faciles de la foule contemporaine risque souvent de subir les moqueries, l\'indifférence et la pauvreté de la part de son époque.',
              minWords: 7,
              maxWords: 16,
              forbidExternal: true,
              requiredGroups: [
                { concept: 'artiste anticonformiste / refusant la mode', words: ['artiste', 'createur', 'refus', 'anticonformist', 'independant', 'audac', 'mode', 'foule', 'public'] },
                { concept: 'rejet / incompréhension / misère', words: ['moquer', 'indifference', 'pauvrete', 'misere', 'rejet', 'incompri', 'isolement', 'mepris', 'echec'] }
              ],
              modelAnswer: 'L\'artiste qui rejette les goûts faciles subit souvent moqueries, indifférence et misère.',
              explain: '14 mots officiels CPGE pour une phrase de 31 mots : division par 2 en gardant 100 % du sens !'
            },
            {
              type: 'mini_redact',
              prompt: 'Atelier Énonciation + Compression (8 à 18 mots MAX) : résume cet extrait SANS jamais dire « l\'auteur dit que » !\n« Je ne prétends nullement que la richesse fabrique mécaniquement des génies ; je soutiens seulement que la pauvreté détruit les vocations en leur volant le temps et le repos. »',
              sourceExcerpt: 'Je ne prétends nullement que la richesse fabrique mécaniquement des génies ; je soutiens seulement que la pauvreté détruit les vocations en leur volant le temps et le repos.',
              minWords: 8,
              maxWords: 18,
              forbidExternal: true,
              requiredGroups: [
                { concept: 'richesse ne suffit pas / ne fabrique pas', words: ['richesse', 'argent', 'aisance', 'genie', 'suffi', 'fabriq', 'garant'] },
                { concept: 'pauvreté brise / temps', words: ['pauvrete', 'misere', 'detrui', 'etouffe', 'brise', 'temps', 'vocation'] }
              ],
              modelAnswer: 'Si la richesse ne garantit nullement le génie, la pauvreté étouffe les vocations faute de temps.',
              explain: 'Admire l\'économie du « Si…, … » (16 mots exacts) et le respect absolu de l\'énonciation interne !'
            },
            {
              type: 'mcq',
              prompt: 'Comment faut-il traiter les exemples illustratifs (anecdotes, listes de noms propres) dans un résumé de texte CPGE ?',
              options: [
                'Recopier soigneusement tous les exemples',
                'Supprimer les exemples purement illustratifs pour ne retenir que l\'**idée générale** qu\'ils démontrent (sauf si un exemple est l\'objet central du texte)',
                'Les remplacer par ses propres exemples',
                'Mettre des points de suspension « etc. »'
              ],
              answer: 1,
              explain: 'Élaguer les exemples illustratifs est la première source de gain de mots (et bannis « etc. » en résumé !).'
            }
          ]
        },
        {
          id: 'u18_n4', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Chasse aux défauts mortels dans un résumé', xp: 25,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Dans ce mini-résumé d\'élève, clique sur la phrase qui contient un DÉFAUT DE MÉTHODE grave (collage / commentaire / ajout) :',
              lines: [
                'Affranchi du mécénat, l\'artiste moderne subit désormais les lois du marché.',
                'Or le succès récompense plus volontiers l\'audace édulcorée que la véritable invention.',
                'Comme le montre magnifiquement Émile Zola dans L\'Œuvre avec Fagerolles, c\'est profondément injuste.',
                'Pour éviter tant la compromission que la stérilité, il faut accepter l\'imperfection et travailler obstinément.'
              ],
              answer: 2,
              explain: 'Double faute mortelle en une seule phrase : **ajout d\'une référence hors du texte source** (Zola/Fagerolles) + **jugement de valeur personnel** (« magnifiquement », « profondément injuste ») !'
            },
            {
              type: 'mcq',
              prompt: 'Un texte source de 800 mots s\'exprime à la première personne du singulier (« Je crois que… »). À quelle personne dois-tu rédiger le résumé ?',
              options: [
                '« L\'auteur croit que… »',
                'À la 1re personne du singulier (« Je… ») ou en reformulation assertive directe, en respectant intégralement le système d\'énonciation du texte',
                'À la 2e personne (« Tu crois que… »)',
                'Au passé simple narratif'
              ],
              answer: 1,
              explain: 'Tu es la **voix condensée de l\'auteur** : s\'il dit « je », tu dis « je » ; s\'il dit « nous », tu dis « nous » !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE : combien de mots compte cette phrase piège ?\n« N\'est-ce pas au-delà d\'une simple imitation qu\'opère l\'art ? »',
              sample: 'N\'est-ce pas au-delà d\'une simple imitation qu\'opère l\'art ?',
              options: [12, 13, 14, 15],
              answer: 14,
              explain: '**14 mots** : N\' (1) est (2) ce (3) pas (4) au (5) delà (6) d\' (7) une (8) simple (9) imitation (10) qu\' (11) opère (12) l\' (13) art (14) !'
            },
            {
              type: 'mcq',
              prompt: 'Lors de la lecture préparatoire du texte à résumer (15–20 min), quelle méthode assure de ne manquer aucune articulation ?',
              options: [
                'Résumer phrase par phrase dans l\'ordre linéaire sans vue d\'ensemble',
                'Découper le texte en grandes unités logiques (thèse, concessions, objections, synthèse), repérer tous les connecteurs charnières, puis attribuer un budget de mots proportionnel à chaque mouvement',
                'Lire seulement le début et la fin',
                'Surligner tous les exemples anecdotiques'
              ],
              answer: 1,
              explain: 'Le **budget de mots par mouvement** (ex. sur 100 mots : §1 = 22 mots, §2 = 28 mots, §3 = 25 mots, §4 = 25 mots) garantit un équilibre et une fidélité parfaits !'
            }
          ]
        },
        {
          id: 'u18_n5', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Entraînement Express : 4 mini-résumés chronos', xp: 25,
          questions: [
            {
              type: 'order',
              prompt: 'Reconstitue le résumé ultra-condensé (4 blocs logiques) d\'un texte sur l\'IA et la création :',
              answer: [
                'Les algorithmes recombinent statistiquement les styles passés,',
                'mais ignorent le risque vital et l\'épreuve du sens.',
                'Comme jadis la photographie, ils libèrent l\'art de la simple copie',
                'et recentrent l\'œuvre humaine sur sa nécessité intérieure.'
              ],
              distractors: ['L\'auteur affirme ensuite que Platon avait raison.'],
              explain: 'Quatre mouvements nets, zéro commentaire externe, connecteurs lumineux (« mais », « Comme », « et ») !'
            },
            {
              type: 'mini_redact',
              prompt: 'Condense cet extrait en 10 à 20 mots MAX (énonciation interne) :\n« L\'idée que l\'on croit tenir parfaite dans sa tête n\'est qu\'un brouillard tant que la main n\'a pas affronté la résistance concrète de la pierre, de la toile ou du langage. »',
              sourceExcerpt: 'L\'idée que l\'on croit tenir parfaite dans sa tête n\'est qu\'un brouillard tant que la main n\'a pas affronté la résistance concrète de la pierre, de la toile ou du langage.',
              minWords: 10,
              maxWords: 20,
              forbidExternal: true,
              requiredGroups: [
                { concept: 'idée mentale / brouillard / imparfaite', words: ['idee', 'pensee', 'brouillard', 'flou', 'vague', 'mentale', 'tete'] },
                { concept: 'matière résistante / geste / main', words: ['matiere', 'resistance', 'obstacle', 'main', 'geste', 'materiau', 'concret'] }
              ],
              modelAnswer: 'Avant d\'affronter la résistance concrète du matériau, l\'idée mentale demeure un simple brouillard.',
              explain: '14 mots seulement au lieu de 34 — et tu peux t\'entraîner sur **10 textes complets de 500–850 mots** dans l\'onglet **Atelier Résumé** !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE final : combien de mots compte cette phrase de modèle ?\n« Avant d\'affronter la résistance concrète du matériau, l\'idée mentale demeure un simple brouillard. »',
              sample: 'Avant d\'affronter la résistance concrète du matériau, l\'idée mentale demeure un simple brouillard.',
              options: [13, 14, 15, 16],
              answer: 15,
              explain: '**15 mots** : Avant (1) d\' (2) affronter (3) la (4) résistance (5) concrète (6) du (7) matériau (8) l\' (9) idée (10) mentale (11) demeure (12) un (13) simple (14) brouillard (15).'
            },
            {
              type: 'mcq',
              prompt: 'Au CCINP, un candidat rend un résumé de 86 mots pour une consigne de 100 mots ±10 %. Quel est son statut ?',
              options: [
                'Parfait, on a toujours le droit d\'être plus court',
                'HORS FOURCHETTE [90 ; 110] → pénalité automatique de barème !',
                'Accepté si la dissertation est longue',
                'Hors fourchette uniquement au-dessus de 110'
              ],
              answer: 1,
              explain: 'La borne **basse** (90 au CCINP, 180 à Centrale) est tout aussi stricte que la borne haute !'
            }
          ]
        },
        {
          id: 'u18_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 18 (Maître du Résumé)', xp: 45,
          questions: [
            {
              type: 'word_count',
              prompt: '👑 BOSS RÉSUMÉ — Décompte officiel CPGE ultime :\n« Peut-être aujourd\'hui l\'artiste s\'efface-t-il devant son chef-d\'œuvre ? »',
              sample: 'Peut-être aujourd\'hui l\'artiste s\'efface-t-il devant son chef-d\'œuvre ?',
              options: [11, 12, 13, 14],
              answer: 13,
              explain: '**13 mots** : Peut (1) être (2) aujourd\'hui (3, exception!) l\' (4) artiste (5) s\' (6) efface (7) [-t- = 0] il (8) devant (9) son (10) chef (11) d\' (12) œuvre (13) !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS RÉSUMÉ — Clique sur la seule affirmation FAUSSE sur le résumé CPGE :',
              lines: [
                'Au CCINP, un résumé de 100 mots ±10 % doit compter entre 90 et 110 mots inclus.',
                'À Centrale-Supélec, un résumé de 200 mots ±10 % doit compter entre 180 et 220 mots inclus.',
                'Il est recommandé de commencer son résumé par « Dans cet article intéressant, l\'auteur nous explique que… ».',
                'La ponctuation isolée (virgules, deux-points, points-virgules) compte pour 0 mot.'
              ],
              answer: 2,
              explain: 'C\'est l\'interdit n° 1 du résumé CPGE !'
            },
            {
              type: 'mini_redact',
              prompt: '👑 BOSS RÉSUMÉ — Condense en 9 à 18 mots MAX (zéro formule externe) :\n« Ce que nous appelons la postérité n\'est nullement un tribunal impartial : le temps efface des chefs-d\'œuvre faute d\'archives et célèbre parfois des médiocres au gré des luttes sociales. »',
              sourceExcerpt: 'Ce que nous appelons la postérité n\'est nullement un tribunal impartial : le temps efface des chefs-d\'œuvre faute d\'archives et célèbre parfois des médiocres au gré des luttes sociales.',
              minWords: 9,
              maxWords: 18,
              forbidExternal: true,
              requiredGroups: [
                { concept: 'postérité non impartiale / faillible', words: ['posterite', 'impartial', 'juge', 'tribunal', 'temps', 'faillible', 'injuste'] },
                { concept: 'oubli / rapports de force / archives', words: ['oubli', 'efface', 'archive', 'hasard', 'social', 'lutte', 'force', 'mediocre'] }
              ],
              modelAnswer: 'Loin d\'être impartiale, la postérité oublie des chefs-d\'œuvre et consacre au gré des rapports sociaux.',
              explain: 'SECTION 5 MAÎTRISÉE ! Tu domines maintenant toute la méthodologie Dissertation + Résumé. Dernière ligne droite : Section 6 (Croisements & Marathon Major X-ENS) !'
            },
            {
              type: 'pairs',
              prompt: '👑 BOSS RÉSUMÉ — Relie chaque règle de comptage à son résultat exact :',
              pairs: [
                ['« a-t-il » (-t- euphonique)', '2 mots'],
                ['« aujourd\'hui » (locution soudée)', '1 mot'],
                ['« c\'est-à-dire »', '4 mots'],
                ['« 20 % »', '2 mots']
              ],
              explain: 'Tu comptes désormais aussi précisément que notre moteur officiel `FrenchEngine` !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 19 — CONFRONTATIONS TRIANGULAIRES PLATON × ZOLA × WOOLF
    // =========================================================================
    {
      id: 'u19',
      num: 19,
      section: 6,
      sectionTitle: 'Section 6 · Croisements Triangulaires & Marathon Major X-ENS',
      title: 'Confrontations Triangulaires : les 10 Axes Croisés',
      subtitle: 'Tisser des dialogues serrés entre Platon, Zola et Woolf sur chaque grand axe du programme.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch6',
      nodes: [
        {
          id: 'u19_n1', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Duel 1 : Inspiration, Travail & Savoir', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Axe « Origine de l\'œuvre » : associe chaque auteur à son modèle explicatif :',
              pairs: [
                ['Platon (Ion)', 'Force divine magnétique (theia dunamis) privant de raison'],
                ['Zola (Claude)', 'Vision géniale minée par une fêlure nerveuse héréditaire'],
                ['Zola (Sandoz)', 'Travail obstiné, méthode et acceptation de l\'imperfection'],
                ['Woolf', 'Conditions matérielles (500 £, lieu) + lignée + esprit incandescent']
              ],
              explain: 'Quatre réponses distinctes sur la même question : le cœur d\'un plan dialectique réussi !'
            },
            {
              type: 'mcq',
              prompt: 'Sur le sujet « Le créateur sait-il ce qu\'il fait ? », quelle confrontation triangulaire est la plus pertinente ?',
              options: [
                'Platon nie le savoir de l\'artiste (Ion 532c, Rép. X 602b) ; Zola montre l\'écart entre savoir voir et pouvoir exécuter (Claude vs Sandoz) ; Woolf exige la lucidité sur les conditions sociales tout en visant une incandescence dépassant le calcul',
                'Les trois auteurs répondent simplement oui',
                'Les trois auteurs répondent simplement non',
                'Seul Platon traite cette question'
              ],
              answer: 0,
              explain: 'Triangulation impeccable ! Chaque œuvre apporte une nuance irremplaçable.'
            },
            {
              type: 'fill',
              prompt: 'Complète cette phrase de synthèse reliant les 3 auteurs sur « Don et Travail » :',
              textBefore: 'Alors que l\'Ion fait du poème une dispensation gratuite (theia moira), Zola répond par l\'impératif stoïque « Allons travailler » et Woolf par le travail ',
              textAfter: ' de générations de femmes préparant Judith Shakespeare.',
              choices: ['collectif et historique', 'solitaire et secret', 'purement divin', 'académique'],
              answer: 'collectif et historique',
              explain: 'Remarque la progression : **grâce verticale** (Platon) → **labeur individuel** (Sandoz) → **labeur collectif historique** (Woolf) !'
            },
            {
              type: 'order',
              prompt: 'Ordonne cette progression dialectique sur « La technique suffit-elle à créer ? » :',
              answer: [
                'Platon (Ion, Rép. X) rappelle que sans technè ni savoir, l\'artiste reste ignorant ;',
                'mais Zola (Dubuche, Fagerolles) prouve que la pure recette technique tue la vie ;',
                'enfin Woolf (Austen, Shakespeare) montre que la grande technique devient invisible dans l\'incandescence.'
              ],
              distractors: ['et conclut qu\'il faut supprimer les ateliers.'],
              explain: 'Trois œuvres = trois étapes logiques d\'une même démonstration !'
            }
          ]
        },
        {
          id: 'u19_n2', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Duel 2 : Vérité, Fiction & Miroirs', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Axe « Vérité & Illusion » : relie chaque motif à sa signification exacte :',
              pairs: [
                ['Miroir de Socrate (Rép. X, 596d)', 'Reproduit sans peine des apparences dépourvues de réalité'],
                ['Miroir grossissant (Woolf, II)', 'Déforme la réalité en doublant la taille de l\'ego masculin'],
                ['« Mensonges mêlés de vérité » (Woolf, I)', 'La fiction assumée éclaire ce que les archives officielles taisent'],
                ['Femme aux pierreries (Zola, XII)', 'L\'illusion peinte supplante le réel vivant jusqu\'au suicide']
              ],
              explain: 'Un quatuor d\'analyses imparable sur tout sujet touchant au vrai, au mensonge ou à l\'illusion !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la fable fictive de **Judith Shakespeare** (Woolf, III) constitue-t-elle la meilleure réfutation moderne du livre X de La République ?',
              options: [
                'Parce qu\'elle prouve qu\'une fiction assumée peut démontrer une vérité historique et sociologique plus puissamment que les livres d\'histoire existants (Trevelyan)',
                'Parce qu\'elle imite un lit en bois',
                'Parce qu\'elle cite Platon',
                'Parce qu\'elle nie toute vérité'
              ],
              answer: 0,
              explain: 'Là où Platon condamne la fiction comme écran devant l\'être, Woolf en fait un **révélateur de vérité** !'
            },
            {
              type: 'mini_redact',
              prompt: 'En 15 à 35 mots, confronte Platon (République X, 597e) et Virginia Woolf (chap. I) sur le rapport entre fiction et vérité.',
              sourceExcerpt: 'Platon : l\'imitateur produit des apparences au 3e rang du vrai (597e). Woolf : des mensonges assumés mêlés d\'un peu de vérité (I) dévoilent le réel social.',
              minWords: 15,
              maxWords: 35,
              requiredGroups: [
                { concept: 'Platon / 3e rang / apparence / simulacre', words: ['platon', 'trois', '3e', 'apparence', 'simulacre', 'imitation', 'republique'] },
                { concept: 'Woolf / mensonge / vérité', words: ['woolf', 'mensonge', 'fiction', 'verite', 'devoile', 'revel'] }
              ],
              modelAnswer: 'Tandis que Platon relègue la fiction imitative à trois rangs de la vérité (Rép. X, 597e), Woolf réhabilite ses « mensonges » assumés (chap. I) comme un détour fécond révélant la vérité sociale.',
              explain: 'Une phrase de confrontation digne d\'une copie primée !'
            },
            {
              type: 'mcq',
              prompt: 'Dans L\'Œuvre, quelle tension interne traverse le rapport de Zola à la vérité ?',
              options: [
                'Zola ne s\'intéresse jamais à la vérité',
                'Claude veut d\'abord peindre la vérité crue du plein air, puis s\'égare dans le mensonge halluciné de la femme-idole ; Sandoz, lui, maintient le cap d\'une vérité romanesque observée',
                'Fagerolles incarne la vérité pure',
                'Zola copie le miroir de Platon'
              ],
              answer: 1,
              explain: 'Zola occupe ainsi une position charnière entre la vérité naturaliste et le piège hallucinatoire de l\'image !'
            }
          ]
        },
        {
          id: 'u19_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Croisements', xp: 25, gems: 20
        },
        {
          id: 'u19_n3', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Duel 3 : Art vs Vie & Argent vs Liberté', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Axe « L\'Argent dans la création » : associe les 3 visages de l\'argent dans le corpus :',
              pairs: [
                ['Calcul caché sous la transe', 'Ion surveillant les larmes pour rire de sa recette (535e)'],
                ['Corruption spéculative vs pauvreté broyante', 'Naudet/Fagerolles vs rente épuisée de Claude (L\'Œuvre, VII–IX)'],
                ['Rempart concret d\'indépendance', '500 £ de rente guérissant peur et rancœur (Woolf, II, VI)'],
                ['Renoncement bourgeois stérilisant', 'Dubuche épousant la dot de Régine Margaillan (L\'Œuvre, VI)']
              ],
              explain: 'Toutes les facettes de l\'argent réunies : calcul, corruption, manque mortel et libération !'
            },
            {
              type: 'mcq',
              prompt: 'Sur le sujet « Faut-il sacrifier sa vie à son œuvre ? », comment articuler Christine, Sandoz et la « toile d\'araignée » de Woolf ?',
              options: [
                'Claude sacrifie Christine et Jacques en croyant l\'art rival de la vie ; Sandoz défend le mariage (VI) tout en avouant que le travail dévore son existence (IX) ; Woolf prouve que la fiction reste « attachée à la vie par ses quatre coins » (III)',
                'Tous trois conseillent de sacrifier sa famille',
                'Aucun des trois n\'aborde le lien entre art et vie',
                'Sandoz quitte sa femme pour peindre'
              ],
              answer: 0,
              explain: 'Articulation d\'une précision chirurgicale !'
            },
            {
              type: 'mcq',
              prompt: 'Comment le livre X de La République (606a–608b) intervient-il lui aussi sur le sujet « L\'art et la vie » ?',
              options: [
                'Il n\'en parle pas',
                'Platon subordonne la poésie à la « vie humaine » (607d) et redoute qu\'elle n\'affaiblisse notre conduite morale dans les épreuves réelles de la vie (606a)',
                'Platon dit que l\'art remplace la vie',
                'Platon recommande le suicide devant la toile'
              ],
              answer: 1,
              explain: 'Ne laisse JAMAIS Platon de côté sur un sujet « Art et vie » : 606a et 607d y répondent de plein fouet !'
            },
            {
              type: 'spot_error',
              prompt: 'Repère la comparaison FAUSSE ou abusive dans ce paragraphe croisé :',
              lines: [
                'Chez Zola, la rivalité mortelle entre Christine et la femme peinte illustre un art qui dévore la vie.',
                'Chez Woolf, la métaphore de la toile d\'araignée (chap. III) souligne au contraire que la fiction s\'ancre dans la vie concrète.',
                'Chez Platon (Ion, 535e), l\'aveu de la recette montre que le rhapsode reste étranger à toute préoccupation matérielle.',
                'Chez Zola encore, le mariage paisible de Sandoz nuance le mythe romantique du créateur nécessairement solitaire.'
              ],
              answer: 2,
              explain: 'L\'aveu de la recette (535e) prouve justement que le rhapsode est **très attentif** à ses gains matériels !'
            }
          ]
        },
        {
          id: 'u19_n4', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Duel 4 : Solitude, Public, Institutions & Échec', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Axe « Public & Institutions » : relie chaque scène aux mécanismes de réception :',
              pairs: [
                ['Chaîne aimantée jusqu\'au spectateur (Ion, 535e)', 'Le public est le dernier anneau indispensable à la propagation'],
                ['Foule riant de Plein air puis acclamant Fagerolles (L\'Œuvre, V, X)', 'Conformisme du public et triomphe de l\'audace édulcorée'],
                ['Pelouse et bibliothèque fermées d\'Oxbridge (Woolf, I)', 'Exclusion institutionnelle ancrée dans l\'architecture'],
                ['Auditoire des étudiantes de Cambridge (Woolf, I & VI)', 'Public émancipateur appelé à prolonger l\'œuvre dans l\'histoire']
              ],
              explain: 'Tu peux désormais nuancer n\'importe quel sujet sur le public : foule aveugle vs auditoire actif et solidaire !'
            },
            {
              type: 'mcq',
              prompt: 'Compare deux expériences de la solitude : le **hangar rue Tourlaque** de Claude (Zola, IX) vs la **chambre fermant à clé** de Woolf (I, VI) :',
              options: [
                'Elles ont exactement le même effet destructeur',
                'La chambre de Woolf (avec fenêtre sur Londres !) est une solitude choisie, protectrice et reliée à une lignée collective, alors que le hangar de Claude devient un enfermement névrotique coupé du monde et des amis',
                'Woolf conseille de ne jamais sortir de sa chambre',
                'Claude est heureux dans son hangar'
              ],
              answer: 1,
              explain: 'Contraste spatial magnifique : **retrait fécond avec fenêtre sur le monde** (Woolf) vs **enfermement morbide** (Claude) !'
            },
            {
              type: 'mini_redact',
              prompt: 'En 15 à 35 mots, oppose le suicide de Claude (Zola, XII) et celui de Judith Shakespeare (Woolf, III) pour éclairer les causes de l\'échec créateur.',
              sourceExcerpt: 'Claude se tue devant sa toile par impuissance névrotique et quête d\'absolu ; Judith se tue écrasée par les entraves sociales qui lui interdisent d\'exercer son génie.',
              minWords: 15,
              maxWords: 35,
              requiredGroups: [
                { concept: 'Claude / psychologique / absolu / impuissance', words: ['claude', 'impuissance', 'absolu', 'nevrose', 'felure', 'interieur', 'toile'] },
                { concept: 'Judith / social / matériel / patriarcat', words: ['judith', 'social', 'materiel', 'patriarcat', 'entrave', 'condition', 'societe'] }
              ],
              modelAnswer: 'Tandis que Claude se tue vaincu par une impuissance intérieure et une fêlure face à l\'absolu (Zola, XII), Judith Shakespeare périt écrasée par des entraves purement sociales et matérielles (Woolf, III).',
              explain: 'Parallèle d\'anthologie pour tout sujet sur l\'échec, le génie ou le tragique de la création !'
            },
            {
              type: 'mcq',
              prompt: 'Comment la figure de **Bongrand** (L\'Œuvre, VII & X) enrichit-elle le débat sur les institutions face à Platon et Woolf ?',
              options: [
                'Membre de l\'Institut mais intègre et inquiet, il montre que la reconnaissance institutionnelle ne garantit ni la paix de l\'esprit ni la faveur durable du public',
                'Il est corrompu comme Naudet',
                'Il refuse de parler à Claude',
                'Il incarne la victoire facile'
              ],
              answer: 0,
              explain: 'Bongrand est le personnage-nuance par excellence de *L\'Œuvre* !'
            }
          ]
        },
        {
          id: 'u19_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Duel 5 : Identité, Effacement du Moi & Divin', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Axe « Le Moi du créateur » : distingue les 3 formes d\'effacement ou d\'affirmation de soi :',
              pairs: [
                ['Dépossession irrationnelle (Ion, 534b)', 'Le dieu chasse l\'intellect du poète pour parler par sa bouche'],
                ['Aliénation et ego blessé (Claude, X & XII)', 'Veut « se faire lui-même » mais se dissout devant son idole'],
                ['Effacement lucide et androgyne (Woolf, III & VI)', 'L\'esprit incandescent dépasse son sexe et ses griefs vers l\'universel'],
                ['Ombre noire du « JE » (Mr A, Woolf VI)', 'L\'ego viril hypertrophié qui stérilise la page']
              ],
              explain: 'Distinction capitale pour ne jamais confondre extase subie, aliénation pathologique et impersonnalité conquise !'
            },
            {
              type: 'mcq',
              prompt: 'Comment évolue la figure du **divin** d\'une œuvre à l\'autre dans le corpus 2026-2027 ?',
              options: [
                'Elle reste identique',
                'Chez Platon, le divin est la seule vraie source créatrice (Muse / phutourgos) ; chez Zola, l\'artiste moderne veut détrôner Dieu (« être Dieu ») et se brise contre l\'Ange ; chez Woolf, le ciel est vide et la création se joue sur terre (500 £, histoire)',
                'Woolf rétablit les Muses grecques',
                'Zola affirme que seul Dieu peut peindre'
              ],
              answer: 1,
              explain: 'Quelle trajectoire historique vertigineuse : **théocentrisme antique → prométhéisme tragique du XIXe → sécularisation matérialiste du XXe** !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette phrase de conclusion transversale :',
              textBefore: 'Réunis autour des « arcanes de la création », Platon, Zola et Woolf montrent que créer ne relève ni du pur miracle tombé du ciel ni d\'une recette mécanique, mais d\'une conquête humaine unissant lucidité critique, ',
              textAfter: ' et liberté matérielle.',
              choices: ['travail obstiné', 'vanité rhapsodique', 'spéculation financière', 'colère identitaire'],
              answer: 'travail obstiné',
              explain: 'Triade conclusive limpide : **lucidité critique** (Platon) + **travail obstiné** (Zola/Sandoz) + **liberté matérielle et androgyne** (Woolf) !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle citation de Jean-Paul Sartre (*Qu\'est-ce que la littérature ?*, 1948) peut servir d\'ouverture brillante en conclusion ?',
              options: [
                '« Un des principaux motifs de la création artistique est certainement le besoin de nous sentir essentiels par rapport au monde. »',
                '« Je pense donc je suis. »',
                '« L\'enfer, c\'est l\'atelier. »',
                '« Rien ne se crée, tout se perd. »'
              ],
              answer: 0,
              explain: 'Sujet d\'ailleurs donné par des professeurs de MPSI dès la rentrée 2026 : cette formule de Sartre résonne magnifiquement avec Claude, Sandoz et Woolf !'
            }
          ]
        },
        {
          id: 'u19_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: 'Épreuve Boss · Unité 19 (Maître des Croisements)', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS CROISEMENTS — Associe chaque pont transversal d\'élite à son trio d\'exemples :',
              pairs: [
                ['Pont de l\'Argent', 'Recette d\'Ion (535e) · Rente épuisée / Naudet (Zola) · 500 £ (Woolf)'],
                ['Pont du Miroir', 'Miroir d\'apparences (Rép. X) · Refus du décalque académique (Zola) · Miroir grossissant (Woolf)'],
                ['Pont de la Dépossession', 'Poète hors de lui (Ion) · Claude possédé par l\'idole (Zola) · Incandescence androgyne (Woolf)'],
                ['Pont de l\'Avenir', 'Défense en prose (607d) · « Allons travailler » (XII) · Renaissance de Judith dans cent ans (VI)']
              ],
              explain: 'Ces 4 ponts valent de l\'or pur le jour des concours !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS CROISEMENTS — Quel triangle d\'espaces symbolise les trois œuvres dans une belle amorce ou conclusion ?',
              options: [
                'L\'agora / cité idéale (Platon), l\'atelier / Salon (Zola), la chambre fermant à clé / bibliothèque (Woolf)',
                'La mer, la montagne et la forêt',
                'Épidaure, Plassans et Bombay uniquement',
                'Trois musées parisiens'
              ],
              answer: 0,
              explain: 'Image spatiale forte qui donne immédiatement du relief à ta copie !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS CROISEMENTS — Clique sur la seule affirmation fausse dans cette synthèse :',
              lines: [
                'Platon, Zola et Woolf mettent chacun la création en abyme dans la forme même de leur œuvre.',
                'Dans L\'Œuvre, l\'absence de femmes artistes créatrices illustre en creux le diagnostic historique d\'Un lieu à soi.',
                'Les trois auteurs s\'accordent pour affirmer que la création est une naissance isolée et solitaire sans aucun lien avec la société.',
                'La clausule de République X (607d) trouve un écho fécond dans le plaidoyer en prose de Woolf pour la valeur humaine de la fiction.'
              ],
              answer: 2,
              explain: 'C\'est l\'exact contraire ! Tous trois inscrivent la création dans un tissu relationnel, social ou politique (chaîne aimantée/cité, bande/Salon, lignée collective) !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS CROISEMENTS — Prêt(e) pour l\'Unité 20, le Marathon Ultime Major X-ENS ?',
              options: ['Oui — visons 18+/20 aux concours !', 'Non, je préfère un plan tiroir'],
              answer: 0,
              explain: 'Direction l\'Unité 20 : le Marathon Final Major X-ENS !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 20 — MARATHON FINAL MAJOR X-ENS / MINES / CENTRALE (ÉPREUVE ULTIME)
    // =========================================================================
    {
      id: 'u20',
      num: 20,
      section: 6,
      sectionTitle: 'Section 6 · Croisements Triangulaires & Marathon Major X-ENS',
      title: 'Marathon Final : Calibre Major X-ENS / Mines / Centrale',
      subtitle: '6 épreuves de synthèse haute intensité : citations croisées, contresens mortels, décompte expert et Boss Ultime.',
      color: '#FFC800',
      colorDark: '#E5A400',
      chapterId: 'ch12',
      nodes: [
        {
          id: 'u20_n1', type: 'lesson', kind: 'error', icon: 'bug',
          title: 'Sprint 1 : Les 4 contresens qui coûtent l\'admissibilité', xp: 30,
          questions: [
            {
              type: 'spot_error',
              prompt: 'Épreuve Jury X-ENS — Repère immédiatement la phrase disqualifiante :',
              lines: [
                'Dans Ion (534d), l\'exemple de Tynnichos de Chalcis appuie la thèse d\'une origine divine du beau chant.',
                'Au livre X de La République (597e), le poète tragique est placé à trois rangs de la vérité.',
                'À la fin du livre X au programme, Platon introduit le mythe d\'Er pour réhabiliter les poètes dans l\'au-delà.',
                'En 607d, Socrate laisse néanmoins ouverte la possibilité d\'une défense rationnelle en prose de la poésie.'
              ],
              answer: 2,
              explain: 'Réflexe d\'acier acquis : le programme coupe STRICTEMENT en **608b** !'
            },
            {
              type: 'spot_error',
              prompt: 'Épreuve Jury Mines-Ponts — Repère le contresens d\'énonciation :',
              lines: [
                'Dans L\'Œuvre, Pierre Sandoz joue le rôle de double littéraire d\'Émile Zola.',
                'Zola écrit dans L\'Œuvre qu\'il faut absolument « avoir du génie ou en crever », prônant ainsi le suicide héroïque de l\'artiste incompris.',
                'Bongrand rappelle au chapitre VII que la joie réside dans l\'élan ascendant (« monter ») plus que dans la gloire.',
                'Au chapitre XII, Sandoz conclut sobrement l\'enterrement de Claude par « Allons travailler. »'
              ],
              answer: 1,
              explain: 'Ne jamais confondre la parole tragique de Claude (chap. IX) avec la leçon globale de Zola !'
            },
            {
              type: 'spot_error',
              prompt: 'Épreuve Jury Centrale-Supélec — Repère la caricature sur Virginia Woolf :',
              lines: [
                'Dans Un lieu à soi, Virginia Woolf ancre la liberté intellectuelle dans 500 £ de rente et un lieu fermant à clé.',
                'La métaphore de la toile d\'araignée (chap. III) rappelle l\'attachement concret de la fiction à la vie.',
                'Woolf défend l\'idée qu\'une écrivaine doit rester constamment consciente de son sexe et écrire dans une colère vengeresse contre les hommes.',
                'La romancière fictive Mary Carmichael innove en écrivant « Chloé aimait Olivia » (chap. V).'
              ],
              answer: 2,
              explain: 'Woolf affirme exactement l\'inverse (chap. IV & VI) : **« il est fatal de penser à son sexe »** et la colère déforme la forme !'
            },
            {
              type: 'spot_error',
              prompt: 'Épreuve Jury CCINP — Repère la faute de méthode de résumé :',
              lines: [
                'Le résumé au CCINP doit être calibré entre 90 et 110 mots inclus (100 mots ±10 %).',
                'Dans un résumé, le tiret euphonique « -t- » dans « crée-t-on » ne compte pas pour un mot.',
                'Pour bien montrer qu\'on respecte le texte, il faut commencer chaque paragraphe par « L\'auteur souligne ensuite que… ».',
                'On reformule sans recopier de longues séquences du texte source et sans ajouter de référence extérieure.'
              ],
              answer: 2,
              explain: 'Interdit absolu du résumé CPGE : toujours l\'énonciation interne directe !'
            }
          ]
        },
        {
          id: 'u20_n2', type: 'lesson', kind: 'quote', icon: 'book',
          title: 'Sprint 2 : Duel de Citations Multi-Œuvres', xp: 30,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe ces 4 citations-chocs à leur référence exacte :',
              pairs: [
                ['« tu es incapable de parler d\'Homère par art et par science »', 'Platon, Ion, 532c'],
                ['« des objets apparents, mais sans aucune réalité »', 'Platon, République X, 596e (Glaucon)'],
                ['« une véritable paralysie de la volonté »', 'Zola, L\'Œuvre, chap. VIII (narrateur)'],
                ['« les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires »', 'Woolf, Un lieu à soi, chap. IV']
              ],
              explain: 'Quatre citations de niveau 19/20, avec leurs repères au millimètre !'
            },
            {
              type: 'pairs',
              prompt: 'Associe ces 4 autres citations décisives à leur contexte exact :',
              pairs: [
                ['« si je les fais pleurer, je rirai de la recette » (Ion, 535e)', 'Ion surveillant son public du haut de l\'estrade'],
                ['« médiocre accouplée à médiocre » (Rép. X, 603b)', 'L\'imitation alliée à la partie irrationnelle de l\'âme'],
                ['« Qu\'est-ce que ça me fout de les avoir faits… » (L\'Œuvre, X)', 'Claude amer au Salon face aux jeunes peintres qui l\'imitent'],
                ['« il est fatal, pour quiconque écrit, de penser à son sexe » (VI)', 'Woolf exposant l\'idéal de l\'esprit androgyne']
              ],
              explain: 'Citations + contextes exacts = zéro effet de récitation mécanique !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette citation exacte de Platon (République X, 607b) :',
              textBefore: 'Socrate rappelle l\'existence d\'une « ancienne ',
              textAfter: ' entre la philosophie et la poésie ».',
              choices: ['querelle / brouille', 'amitié', 'confusion', 'hiérarchie financière'],
              answer: 'querelle / brouille',
              explain: 'Repère indispensable pour tout sujet sur art et savoir ou art et vérité !'
            },
            {
              type: 'fill',
              prompt: 'Complète cette citation exacte de Zola (L\'Œuvre, chap. IX) :',
              textBefore: 'Sandoz confesse dans l\'atelier nocturne de Claude : « ',
              textAfter: ' a pris mon existence. »',
              choices: ['Le travail', 'La peinture', 'L\'argent', 'Le Salon'],
              answer: 'Le travail',
              explain: 'Rappelle toujours cette confession pour nuancer la figure de Sandoz !'
            }
          ]
        },
        {
          id: 'u20_chest', type: 'chest', icon: 'chest',
          title: 'Coffre d\'Or du Major', xp: 35, gems: 30
        },
        {
          id: 'u20_n3', type: 'lesson', kind: 'method', icon: 'pen',
          title: 'Sprint 3 : Décompte Expert & Compression Élite', xp: 30,
          questions: [
            {
              type: 'word_count',
              prompt: 'Décompte CPGE Expert n° 1 :\n« C\'est-à-dire qu\'aujourd\'hui encore, l\'art n\'a-t-il pas besoin d\'un lieu à soi ? »',
              sample: 'C\'est-à-dire qu\'aujourd\'hui encore, l\'art n\'a-t-il pas besoin d\'un lieu à soi ?',
              options: [17, 18, 19, 20],
              answer: 19,
              explain: '**19 mots** : C\' (1) est (2) à (3) dire (4) qu\' (5) aujourd\'hui (6, exception !) encore (7) l\' (8) art (9) n\' (10) a (11) [-t- = 0] il (12) pas (13) besoin (14) d\' (15) un (16) lieu (17) à (18) soi (19) !'
            },
            {
              type: 'word_count',
              prompt: 'Décompte CPGE Expert n° 2 :\n« Au XIXe siècle, 500 £ assurent-elles l\'autonomie d\'un chef-d\'œuvre ? »',
              sample: 'Au XIXe siècle, 500 £ assurent-elles l\'autonomie d\'un chef-d\'œuvre ?',
              options: [12, 13, 14, 15],
              answer: 14,
              explain: '**14 mots** : Au (1) XIXe (2) siècle (3) 500 (4) £ (5) assurent (6) elles (7) l\' (8) autonomie (9) d\' (10) un (11) chef (12) d\' (13) œuvre (14) !'
            },
            {
              type: 'mini_redact',
              prompt: 'Compression Élite (10 à 20 mots MAX, énonciation interne) :\n« On se trompe lourdement lorsqu\'on oppose la liberté du créateur aux règles formelles : sans l\'appui d\'une contrainte exigeante, l\'imagination se dissout dans des rêveries molles. »',
              sourceExcerpt: 'On se trompe lourdement lorsqu\'on oppose la liberté du créateur aux règles formelles : sans l\'appui d\'une contrainte exigeante, l\'imagination se dissout dans des rêveries molles.',
              minWords: 10,
              maxWords: 20,
              forbidExternal: true,
              requiredGroups: [
                { concept: 'règles / contraintes soutiennent la liberté', words: ['regle', 'contrainte', 'liberte', 'appui', 'oppose'] },
                { concept: 'imagination / rêveries molles', words: ['imagination', 'reverie', 'molle', 'dissou', 'sans consistance', 'vague'] }
              ],
              modelAnswer: 'Loin d\'entraver la liberté, les contraintes formelles l\'appuient et préservent l\'imagination des rêveries molles.',
              explain: '18 mots ciselés comme du marbre !'
            },
            {
              type: 'mcq',
              prompt: 'Un candidat à Centrale-Supélec rend un résumé de 202 mots et une dissertation de 1740 mots. Sa calibration est-elle optimale ?',
              options: [
                'Oui, 100 % optimale : 202 est au cœur de [180 ; 220] et 1740 respecte le plafond strict de 1800 mots',
                'Non, le résumé devait faire 100 mots',
                'Non, la dissertation est trop courte (il fallait 2500 mots)',
                'Non, 202 mots dépassent la limite de 200'
              ],
              answer: 0,
              explain: 'Calibration d\'orfèvre pour Centrale-Supélec !'
            }
          ]
        },
        {
          id: 'u20_n4', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Sprint 4 : Construire 3 Plans Complets en Express', xp: 30,
          questions: [
            {
              type: 'order',
              prompt: 'Sujet X-ENS : « Créer, est-ce rivaliser avec Dieu ? » — Ordonne les 3 parties du plan Major :',
              answer: [
                'I. L\'ombre du divin hante la création, entre dépossession sacrée (Ion) et ambition prométhéenne (Claude III)',
                'II. Mais rivaliser avec Dieu mène à l\'impuissance tragique (Claude XII), au simulacre (Rép. X) ou à l\'occultation sociale (Woolf)',
                'III. La création féconde renonce à l\'hybris divine pour s\'accomplir à hauteur d\'homme dans le travail et l\'histoire (Sandoz, Woolf VI)'
              ],
              distractors: ['IV. Exposé sur la mythologie grecque'],
              explain: 'Plan X-ENS impeccable : progressif, conceptuel, croisé !'
            },
            {
              type: 'order',
              prompt: 'Sujet Mines-Ponts : « Imiter, est-ce renoncer à créer ? » — Ordonne les 3 parties :',
              answer: [
                'I. L\'imitation servile nie la création, du simulacre (Rép. X) aux pastiches opportunistes (Fagerolles) et à la phrase masculine subie (Woolf)',
                'II. Pourtant, toute création humaine s\'appuie sur l\'observation du réel (Zola) et l\'héritage collectif des prédécesseurs (Woolf IV)',
                'III. Créer consiste dès lors en une imitation transfigurée qui déplace le réel et l\'héritage pour faire surgir l\'inédit (« Chloé aimait Olivia »)'
              ],
              distractors: ['IV. Liste des peintres impressionnistes'],
              explain: 'Trois parties fluides qui répondent au sujet sans jamais juxtaposer les auteurs !'
            },
            {
              type: 'mcq',
              prompt: 'Sujet CCINP : « Le doute paralyse-t-il ou féconde-t-il le créateur ? » — Quel quatuor d\'exemples assure la note maximale ?',
              options: [
                'Paralysie de la volonté (Claude VIII) + doute patriarcal intériorisé (Woolf II–III) VS suffisance sans doute d\'Ion + doute lucide de Bongrand (VII), Socrate et de la narratrice (Woolf I)',
                'Uniquement Claude Lantier',
                'Uniquement Descartes',
                'Uniquement l\'Ion'
              ],
              answer: 0,
              explain: 'Confronter le **doute paralysant** (Claude, femmes intimidées), la **suffisance aveugle** (Ion, Fagerolles) et le **doute fécond** (Bongrand, Socrate, Woolf) crée un devoir magistral !'
            },
            {
              type: 'mcq',
              prompt: 'Sur le sujet « La création est-elle un pouvoir ou une vulnérabilité ? », quel passage de Platon prouve le mieux que l\'art détient un pouvoir redoutable ?',
              options: [
                'L\'aveu que la poésie peut corrompre même les hommes de bien (Rép. X, 605c) et l\'image de l\'amoureux luttant contre son charme (607c–e)',
                'Le fait qu\'Ion soit d\'Éphèse',
                'Le lit en bois du menuisier',
                'Le nom de Glaucon'
              ],
              answer: 0,
              explain: 'Si la poésie n\'avait aucun pouvoir, Platon n\'aurait jamais eu besoin de la bannir de la cité juste !'
            }
          ]
        },
        {
          id: 'u20_n5', type: 'lesson', kind: 'compare', icon: 'scale',
          title: 'Sprint 5 : Prolongements X-ENS & Culture Esthétique', xp: 30,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque référence philosophique/littéraire de prolongement X-ENS à son dialogue avec le programme :',
              pairs: [
                ['Aristote, Poétique', 'Réhabilite la mimèsis et la catharsis en réponse directe à République X'],
                ['Balzac, Le Chef-d\'œuvre inconnu (Frenhofer)', 'Ancêtre direct de Claude Lantier brisé par l\'absolu pictural'],
                ['Paul Valéry (« les dieux donnent le premier vers »)', 'Synthèse brillante entre l\'inspiration (Ion) et le labeur (Sandoz)'],
                ['Kant, Critique de la faculté de juger (§ 46)', 'Le génie original donne ses règles à l\'art sans recette scientifique']
              ],
              explain: 'Quatre références d\'élite à distiller avec sobriété (en amorce, contrepoint bref ou ouverture) !'
            },
            {
              type: 'pairs',
              prompt: 'Associe ces 4 autres prolongements esthétiques majeurs à leur idée-force :',
              pairs: [
                ['Nietzsche (Humain, trop humain, § 155)', 'Nous divinisons le génie par paresse pour ne pas voir le travail d\'atelier'],
                ['Alain (Système des beaux-arts)', 'L\'artiste pense en faisant, au contact résistant de la matière'],
                ['Baudelaire (Salon de 1859)', 'Contre la simple copie de la nature : l\'imagination reine des facultés'],
                ['Sartre (Qu\'est-ce que la littérature ?)', 'Créer répond au besoin de nous sentir essentiels par rapport au monde']
              ],
              explain: 'Une culture philosophique solide qui couronne ta maîtrise intégrale des 3 œuvres au programme !'
            },
            {
              type: 'mcq',
              prompt: 'Comment intégrer Aristote ou Kant dans une copie X-ENS sans risquer de sortir du programme ?',
              options: [
                'En consacrant toute la Partie II à Kant',
                'En une ou deux phrases chirurgicales qui prolongent ou éclairent directement Platon, Zola ou Woolf (toujours au centre du paragraphe)',
                'En remplaçant Woolf par Balzac',
                'En citant Kant en allemand sans traduire'
              ],
              answer: 1,
              explain: 'Le dosage fait tout : le prolongement est une épice d\'élite, jamais le plat principal !'
            },
            {
              type: 'mini_redact',
              prompt: 'Rédige en 15 à 35 mots une clausule finale magistrale (conclusion) synthétisant la leçon commune de Platon, Zola et Woolf sur « Les arcanes de la création ».',
              sourceExcerpt: 'Articuler : lucidité critique (Platon), labeur humain persévérant (Zola/Sandoz) et conditions concrètes d\'une liberté créatrice ouverte à l\'avenir (Woolf).',
              minWords: 15,
              maxWords: 35,
              requiredGroups: [
                { concept: 'Platon / lucidité / vérité / raison', words: ['platon', 'lucidite', 'verite', 'raison', 'critique', 'savoir'] },
                { concept: 'Zola / travail / labeur', words: ['zola', 'sandoz', 'travail', 'labeur', 'effort', 'obstin'] },
                { concept: 'Woolf / liberté / conditions / avenir', words: ['woolf', 'liberte', 'materiel', 'condition', 'avenir', 'collecti', 'judith'] }
              ],
              modelAnswer: 'Loin du miracle impénétrable, les arcanes de la création révèlent une conquête humaine unissant lucidité critique (Platon), travail obstiné (Zola) et liberté matérielle conquise pour l\'avenir (Woolf).',
              explain: 'Clausule de niveau Major Ulm / X !'
            }
          ]
        },
        {
          id: 'u20_boss', type: 'lesson', kind: 'boss', icon: 'crown',
          title: '👑 BOSS ULTIME · MAJOR X-ENS 2027', xp: 100,
          questions: [
            {
              type: 'pairs',
              prompt: '👑 BOSS ULTIME 1/4 — Relie ces 4 piliers absolus du programme 2026-2027 :',
              pairs: [
                ['Ion, 534b (trad. Monique Canto)', '« chose légère, ailée et sacrée » — inspiration sans intellect'],
                ['République X, 597e & 607d (trad. Georges Leroux)', '3e rang de la vérité + porte ouverte en prose pour l\'utilité civique'],
                ['L\'Œuvre, IX & XII (Émile Zola)', '« lutte contre l\'Ange » / « génie ou en crever » vs « Allons travailler »'],
                ['Un lieu à soi, I, III, VI (trad. Marie Darrieussecq)', '500 £ + lieu clos + Judith Shakespeare + esprit incandescent et androgyne']
              ],
              explain: 'Tout le programme officiel tenu dans la paume de ta main !'
            },
            {
              type: 'spot_error',
              prompt: '👑 BOSS ULTIME 2/4 — Détecte l\'unique faute subtile (grammaire ou contenu) :',
              lines: [
                'Le mot arcane, dérivé du latin arca, est un nom masculin désignant à la fois un mystère et des coulisses secrètes.',
                'En résumé CPGE, « c\'est-à-dire » compte pour 4 mots et « aujourd\'hui » pour 1 seul mot.',
                'Dans Ion, Socrate prouve que le rhapsode est le seul véritable stratège grâce à sa connaissance d\'Homère.',
                'Dans Un lieu à soi, les 500 £ sont une condition nécessaire mais non suffisante de l\'incandescence créatrice.'
              ],
              answer: 2,
              explain: 'Socrate tourne précisément en dérision cette prétention absurde d\'Ion (541a–d) !'
            },
            {
              type: 'word_count',
              prompt: '👑 BOSS ULTIME 3/4 — Ultime test de décompte officiel CPGE :\n« Aujourd\'hui, la création n\'exige-t-elle pas à la fois lucidité, travail et liberté ? »',
              sample: 'Aujourd\'hui, la création n\'exige-t-elle pas à la fois lucidité, travail et liberté ?',
              options: [13, 14, 15, 16],
              answer: 14,
              explain: '**14 mots** : Aujourd\'hui (1, exception) la (2) création (3) n\' (4) exige (5) [-t- = 0] elle (6) pas (7) à (8) la (9) fois (10) lucidité (11) travail (12) et (13) liberté (14) !'
            },
            {
              type: 'mcq',
              prompt: '👑 BOSS ULTIME 4/4 — Quelle formule incarne le mieux l\'état d\'esprit d\'un futur Major MPSI en Français-Philosophie ?',
              options: [
                'Improviser la veille du concours avec 3 citations approximatives',
                'Maîtriser chirurgicalement les 3 œuvres et leurs repères, croiser Platon, Zola et Woolf dans chaque partie, calibrer ses résumés au mot près et relire sa langue sans merci',
                'Rédiger un plan tiroir de 12 pages à Centrale-Supélec',
                'Négliger le français parce que les maths suffisent en MPSI'
              ],
              answer: 1,
              explain: '🏆 FÉLICITATIONS, MAJOR ! Tu as franchi les 20 Unités et les 120 Leçons du Parcours « Les arcanes de la création ». Aux concours, le français est souvent le plus gros levier de places gagnées : tu es armé(e) pour majorer !'
            }
          ]
        }
      ]
    }
  ];
});
