// LettresPrépa Major — Cours Complet Français-Philosophie CPGE 2026-2027 (« Les arcanes de la création »)
// 12 Chapitres exhaustifs : Thème, Platon (Ion & République X), Zola (L'Œuvre), Woolf (Un lieu à soi),
// Confrontations transversales, Méthode Dissertation, Méthode Résumé, Citations, Prolongements, Oral & Pièges.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.COURSE_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // CHAPITRE 1 — LE THÈME : LES ARCANES DE LA CRÉATION
    // =========================================================================
    {
      id: 'ch1',
      num: 1,
      category: 'Le Thème',
      badge: 'BO n° 21 · 2026-2027',
      color: '#E53935',
      title: 'Anatomie du thème : « Les arcanes de la création »',
      subtitle: 'Étymologie, enjeux philosophiques, 7 axes majeurs et 10 couples conceptuels pour problématiser n\'importe quel sujet.',
      readTime: '12 min',
      summary: 'Comprendre la tension entre « arcane » (secret réservé aux initiés, mystère ou recette d\'atelier) et « création » (engendrement ex nihilo, travail artisanal ou transformation sociale), telle qu\'elle se déploie entre Platon, Zola et Virginia Woolf.',
      sections: [
        {
          heading: '1. Cadre officiel du programme 2026-2027',
          body: 'Fixé par l\'arrêté du **22 avril 2026** (Bulletin officiel n° 21 du 21 mai 2026), le thème « **Les arcanes de la création** » s\'appuie sur **trois œuvres obligatoires** (quatre textes) en CPGE scientifiques (MPSI/MP, PCSI/PC, PSI, MP2I/MPI, PTSI/PT, BCPST, TSI) :\n• **Platon**, *Ion* (trad. Monique Canto) et *La République*, livre X, **595a–608b** uniquement (trad. Georges Leroux).\n• **Émile Zola**, *L\'Œuvre* (1886, 14e roman du cycle des *Rougon-Macquart*, 12 chapitres).\n• **Virginia Woolf**, *Un lieu à soi* (*A Room of One\'s Own*, 1929, trad. Marie Darrieussecq, 6 chapitres).\n*(Note : en prépa ATS, seules les deux premières entrées — Platon et Zola — sont au programme.)*',
          tip: 'En dissertation aux concours, les **trois œuvres** doivent être mobilisées de façon équilibrée et **confrontées au sein de chaque grande partie** (jamais un plan tiroir I. Platon / II. Zola / III. Woolf !).'
        },
        {
          heading: '2. Étymologie et double sens d\'« arcanes »',
          body: 'Le nom masculin **arcane** vient du latin *arcanum* (ce qui est secret, caché), lui-même dérivé d\'*arca* (**le coffre, la boîte fermée** qui protège un trésor). En français classique et philosophique, le pluriel **« les arcanes »** recouvre une **ambiguïté féconde** que tu dois exploiter dans tes problématiques :\n1. **Le mystère impénétrable / sacré** : ce qui échappe à la raison calculatrice — l\'inspiration divine de la Muse dans *Ion*, l\'alchimie du génie, l\'état « incandescent » de l\'esprit chez Woolf.\n2. **Les coulisses cachées / secrets de fabrication** : ce que l\'œuvre achevée dissimule au spectateur — la sueur de l\'atelier, les ratures et la « paralysie de la volonté » chez Zola, mais aussi les **conditions matérielles invisibles** (argent, chambre fermant à clé, éducation, privilèges sociaux) révélées par Woolf.',
          trap: 'Ne réduis jamais « arcanes » à un simple synonyme poétique de « mystère » ! Les arcanes désignent autant le **mystère métaphysique** (Platon) que les **mécanismes psychologiques** (Zola) et les **rouages socio-économiques** (Woolf) dissimulés derrière le chef-d\'œuvre.'
        },
        {
          heading: '3. « Création » : du divin à la fabrication humaine',
          body: 'Du latin *creare* (faire naître, engendrer), la notion de **création** oscille entre trois régimes que le corpus met en tension :\n• **Création comme privilège divin** (*phutourgos* chez Platon, *Rép. X*, 597d) : seul le dieu fait naître l\'essence unique ; l\'artisan (*dèmiourgos*) fabrique une copie et l\'artiste n\'est qu\'un imitateur (*mimètès*) au troisième rang.\n• **Création comme rivalité démiurgique et accouchement douloureux** (*L\'Œuvre* de Zola) : Claude veut « faire des hommes, la seule façon d\'être Dieu » (chap. III) ; Sandoz compare l\'écriture à un enfantement perpétuel.\n• **Création comme pratique matérielle, historique et collective** (*Un lieu à soi* de Woolf) : « les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires » (chap. IV) ; créer suppose du temps, un revenu, un espace clos et une lignée littéraire.',
          quote: '« Les arcanes de la création » : est-ce un secret venu d\'en haut (Platon), un drame intime du corps et du travail (Zola), ou l\'envers matériel et social que l\'histoire cache (Woolf) ?'
        },
        {
          heading: '4. Les 3 focales complémentaires du corpus',
          table: {
            headers: ['Auteur & Œuvre', 'Focale dominante', 'Origine de l\'œuvre', 'Figure du créateur', 'Obstacle principal'],
            rows: [
              ['Platon — Ion & Rép. X', 'Métaphysique & Épistémologique', 'Force divine extérieure (aimant) ou mimèsis illusoire', 'Interprète possédé (Ion) ou imitateur au 3e rang', 'Absence de savoir (technè) et éloignement du Vrai'],
              ['Zola — L\'Œuvre (1886)', 'Psychologique, Physiologique & Esthétique', 'Tempérament, hérédité, lutte corps-à-corps avec le réel', 'Génie incomplet (Claude) vs Travailleur obstiné (Sandoz)', 'Fêlure héréditaire, impuissance, marché et Salon'],
              ['Woolf — Un lieu à soi (1929)', 'Sociologique, Matérialiste & Historique', 'Conditions concrètes (500 £, lieu clos) + esprit androgyne', 'Femme exclue (Judith) ou écrivaine libre et incandescente', 'Pauvreté, interruptions, patriarcat, ressentiment']
            ]
          }
        },
        {
          heading: '5. Les 10 couples conceptuels à dégainer en problématique',
          body: 'Tout sujet de concours (X-ENS, Mines, Centrale, CCINP) réactive l\'une de ces **10 tensions** :\n1. **Inspiration (don) vs Travail (technè / labeur)**\n2. **Dépossession (hors de soi) vs Maîtrise (lucidité, méthode)**\n3. **Création (nouveauté radicale) vs Imitation (mimèsis / copie)**\n4. **Vérité vs Illusion / Mensonge fécond**\n5. **Esprit (idéal, incandescence) vs Matière (corps, argent, lieu)**\n6. **Génie solitaire vs Héritage collectif et tradition**\n7. **L\'Art vs La Vie (sacrifice vital ou fécondation réciproque)**\n8. **Puissance démiurgique vs Impuissance et échec**\n9. **Autonomie de l\'artiste vs Public, institutions et marché**\n10. **Identité / Sexe du créateur vs Universalité impersonnelle (androgynie)**',
          tip: 'Réflexe Major : face à un sujet, identifie immédiatement **2 couples conceptuels** parmi ces 10 pour bâtir une problématique tendue, non triviale et féconde.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 2 — PLATON, ION (530a–542b)
    // =========================================================================
    {
      id: 'ch2',
      num: 2,
      category: 'Platon',
      badge: 'Trad. Monique Canto · 530a–542b',
      color: '#1CB0F6',
      title: 'Platon, Ion : inspiration divine, aimant et procès de la technè',
      subtitle: 'Analyse pas à pas par sections Stephanus, les 6 notions grecques indispensables et l\'ironie socratique.',
      readTime: '14 min',
      summary: 'Dialogue de jeunesse court mais redoutable : Socrate démontre au rhapsode Ion que son talent pour Homère ne repose sur aucun savoir rationnel (technè), mais sur une puissance divine (theia dunamis) qui le dépossède de sa raison.',
      sections: [
        {
          heading: '1. Repères essentiels & mise en scène',
          body: '• **Personnages** : Socrate et **Ion d\'Éphèse**, rhapsode célèbre (récitant professionnel et commentateur d\'Homère, paré de vêtements somptueux et d\'une couronne d\'or) qui revient tout juste victorieux des concours des fêtes d\'Asclépios à **Épidaure** et vise les **Panathénées**.\n• **Sous-titre traditionnel** : *Sur l\'Iliade*. Pagination Stephanus : **530a à 542b**.\n• **Attention** : **Ion n\'est pas un poète** mais un **rhapsode** — un *hermèneus* (interprète) du poète auprès du public (530c), donc « interprète d\'interprètes » (535a).',
          trap: 'Erreur mortelle n° 1 sur Platon : confondre Ion avec un poète ou croire que l\'*Ion* bannit les poètes de la cité ! Le bannissement appartient à *La République*, livre X, pas à l\'*Ion*.'
        },
        {
          heading: '2. Structure en 3 mouvements (pagination Stephanus)',
          table: {
            headers: ['Mouvement', 'Stephanus', 'Argumentation de Socrate', 'Exemples & Figures clés'],
            rows: [
              ['1. L\'épreuve de la technè', '530a–533c', 'Un art (technè) porte sur un tout : celui qui juge Homère devrait juger Hésiode et Archiloque. Or Ion s\'endort dès qu\'on parle d\'un autre poète → ce n\'est ni art ni science.', 'Arithméticien, médecin, peintre Polygnote, sculpteur Dédale, chantre Orphée, Phémios.'],
              ['2. L\'aimant et la chaîne des inspirés', '533c–536d', 'Le don d\'Ion vient d\'une force divine (theia dunamis) comme la pierre d\'Héraclée (aimant). Le dieu ôte la raison au poète pour parler par sa bouche ; la force se transmet en chaîne jusqu\'au public.', 'Pierre de Magnésie / d\'Héraclée, abeilles dans les jardins des Muses, Corybantes, Bacchantes, Tynnichos de Chalcis, recette d\'Ion (535e).'],
              ['3. Recherche de l\'objet propre & aporie', '536d–542b', 'Chaque art possède un objet propre ; le rhapsode ne juge ni chars, ni médecine, ni pêche, ni divination. Ion prétend connaître l\'art du stratège → absurdité. Choix final : homme injuste ou homme divin.', 'Nestor et Antiloque (char), Hécamède (médecin), Iris (pêcheur), Théoclymène (devin), stratège, Protée (541e).']
            ]
          }
        },
        {
          heading: '3. Les 6 concepts grecs à maîtriser parfaitement',
          body: '• **`technè`** (art, savoir-faire rationnel) : compétence transmissible, portant sur un domaine unifié, capable de rendre raison de ce qui est bien ou mal fait.\n• **`epistèmè`** (science, connaissance certaine) : associée à la *technè* en 532c (« ni par art ni par science »).\n• **`theia dunamis`** (533d) : puissance ou force divine qui meut le poète et le rhapsode, à l\'image du magnétisme de la pierre d\'Héraclée.\n• **`theia moira`** (534c, 536d, 542a) : part ou dispensation divine — cadeau gratuit des dieux, non mérité par le travail.\n• **`entheos` / `enthousiazein`** (533e, 534b) : « avoir le dieu en soi », être possédé. *(Attention : le nom « enthousiasmos » n\'apparaît pas dans le texte, seulement l\'adjectif et le verbe !)*\n• **`hermèneus`** (530c, 534e, 535a) : interprète, messager. Le poète est l\'interprète des dieux ; le rhapsode est l\'**interprète d\'interprètes**.',
          tip: 'L\'exemple de **Tynnichos de Chalcis** (534d-e) est une pépite en dissertation : ce poète médiocre n\'a composé qu\'un seul chant magnifique (un péan). Preuve pour Socrate que le dieu choisit délibérément le plus faible instrument humain pour manifester que les beaux poèmes sont **divins, non humains**.'
        },
        {
          heading: '4. Les subtilités de niveau Major (X-ENS)',
          body: '1. **L\'ironie ambiguë de l\'éloge** : l\'image célèbre du poète « chose légère, ailée et sacrée » (534b) n\'est pas un hymne romantique naïf ! En privant le poète de son *nous* (intellect), Socrate lui retire toute **responsabilité cognitive** : le créateur ne sait pas ce qu\'il fait.\n2. **Possession ET calcul mercantile (535e)** : au cœur même de la transe, Ion avoue surveiller les spectateurs du haut de son estrade : s\'il les fait pleurer, « je rirai, moi, de la recette que je ferai ». **Arcane secret** : derrière le prestige sacré se cache un professionnel du spectacle qui monnaye l\'émotion ! (Pont direct vers le marché de l\'art chez Zola et les 500 £ chez Woolf.)\n3. **Le piège du choix final (541e–542b)** : Socrate compare Ion à **Protée** (qui change de forme pour fuir). Il le coince dans une alternative : ou bien Ion possède un art et refuse de le montrer — il est alors *adikos* (injuste / malhonnête) —, ou bien il parle par don divin *sans rien savoir*. Ion choisit d\'être dit « divin » par vanité, scellant son aveu d\'ignorance.',
          quote: '« Car le poète est une chose légère, ailée et sacrée, et il ne peut créer avant d\'être inspiré par un dieu, hors de lui, et de n\'avoir plus sa raison. » (Ion, 534b)'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 3 — PLATON, LA RÉPUBLIQUE, LIVRE X (595a–608b)
    // =========================================================================
    {
      id: 'ch3',
      num: 3,
      category: 'Platon',
      badge: 'Trad. Georges Leroux · 595a–608b',
      color: '#0099E5',
      title: 'Platon, La République (livre X, 595a–608b) : mimèsis, trois lits et bannissement',
      subtitle: 'Du procès ontologique au procès moral et politique : pourquoi Platon expulse la poésie imitative malgré son amour pour Homère.',
      readTime: '15 min',
      summary: 'Changement radical de perspective par rapport à l\'Ion : la création artistique n\'est plus interrogée sous l\'angle de l\'inspiration, mais comme imitation (mimèsis) éloignée de trois rangs de la vérité et corruptrice de l\'âme.',
      sections: [
        {
          heading: '1. Périmètre exact & interlocuteurs',
          body: '• **Interlocuteurs** : Socrate (qui rapporte l\'entretien) et **Glaucon** (frère de Platon).\n• **Périmètre STRICT du BO** : **595a à 608b**. Le passage s\'ouvre sur la justification du rejet de la poésie imitative dans la cité juste (*Callipolis*) et s\'achève sur la possibilité laissée aux amis de la poésie de plaider en prose son utilité (607d–608b).\n• **HORS-PROGRAMME** : la preuve de l\'immortalité de l\'âme et le **mythe d\'Er** (608c–621d) ne font PAS partie du texte au programme.',
          trap: 'Citer le mythe d\'Er ou l\'allégorie de la Caverne (livre VII) comme s\'ils appartenaient à l\'extrait prescrit du livre X signale immédiatement au correcteur une lecture superficielle ou un recours à des fiches génériques.'
        },
        {
          heading: '2. Le procès ontologique : le miroir et les trois lits (595a–598d)',
          body: 'Socrate commence par un aveu touchant (595b-c) : il ressent depuis l\'enfance affection et respect pour Homère, « premier maître et guide » des tragiques, mais **« on doit plus d\'égards à la vérité qu\'à un homme »**.\nPour définir l\'imitation (*mimèsis*), Socrate propose d\'abord l\'expérience du **miroir** (596d-e) : en promenant un miroir partout, on « crée » instantanément le soleil, la terre et soi-même — mais ce ne sont que des **apparences** (*phainomena*), sans réalité. Puis vient la célèbre tripartition des **trois lits** (597b–e) :',
          table: {
            headers: ['Degré de réalité', 'Objet', 'Auteur (terme grec)', 'Rapport à la vérité'],
            rows: [
              ['1er rang (l\'Être)', 'La Forme / l\'Idée unique du lit', 'Le Dieu — Créateur naturel (phutourgos)', 'Vérité même, essence unique et immuable'],
              ['2e rang (Copie)', 'Le lit matériel en bois', 'Le Menuisier — Ouvrier / Artisan (dèmiourgos)', 'Copie particulière qui regarde vers l\'Idée'],
              ['3e rang (Simulacre)', 'Le lit peint sur la toile', 'Le Peintre / Poète tragique — Imitateur (mimètès)', 'Imitation d\'une apparence (phantasma), éloigné de trois rangs du vrai']
            ]
          },
          tip: 'Remarque la preuve d\'unicité de l\'Idée (argument dit du **troisième lit**, 597c) : si le dieu avait créé deux Idées de lit, il en surgirait une troisième dont elles tiendraient leur forme commune — donc l\'Idée est nécessairement unique.'
        },
        {
          heading: '3. Le procès épistémologique : Usager, Fabricant, Imitateur (598d–602b)',
          body: 'Si Homère possédait réellement la science des choses qu\'il chante, il aurait préféré accomplir de grandes actions plutôt que de les imiter ! Or, demande Socrate : quelle cité Homère a-t-il réformée (comme Lycurgue ou Solon) ? Quelle guerre a-t-il gagnée ? Quelle invention technique laisse-t-il (comme Thalès ou Anacharsis) ? Aucune !\nSocrate établit alors une seconde hiérarchie fondée sur le **savoir** (601c–602b) :\n1. **L\'usager** (le cavalier, le flûtiste) possède la **science** (*epistèmè*) car l\'usage révèle la bonté de l\'objet.\n2. **Le fabricant** (le sellier, le luthier) possède une **opinion droite** (*pistis orthè*), guidée par les directives de l\'usager.\n3. **L\'imitateur** (le peintre, le poète) ne possède **ni science ni opinion droite** : il imite simplement ce qui paraît beau à la foule ignorante.',
          quote: '« L\'imitateur ne sait rien qui vaille la peine sur ce qu\'il imite ; l\'imitation n\'est qu\'un jeu sans sérieux. » (République, X, 602b)'
        },
        {
          heading: '4. Le procès psychologique et politique : la séduction des passions (602c–608b)',
          body: 'Comme la peinture exploite les illusions d\'optique (le bâton brisé dans l\'eau, 602c) que seules la **mesure, le calcul et la pesée** corrigent, la poésie s\'adresse à la **partie inférieure et irrationnelle de l\'âme**, avide de pleurs et de plaintes, au détriment de la partie rationnelle (*logistikon*).\n• L\'homme sage supporte le malheur avec retenue — un caractère calme est **difficile à imiter** et peu spectaculaire ; la poésie privilégie donc les caractères emportés et versatiles (604e–605a).\n• **Contagion psychologique** (605c–606d) : en prenant plaisir à compatir aux malheurs fictifs d\'un héros au théâtre, nous nourrissons la partie plaintive de notre âme, qui nous affaiblira face à nos propres épreuves réelles (même mécanisme pour la comédie et le ridicule).\n• **Verdict nuancé (607a–608b)** : seuls les **hymnes aux dieux** et les **éloges des gens de bien** sont admis dans la cité. Mais Socrate évoque l\'**« ancienne querelle entre la philosophie et la poésie »** (607b), avoue être lui-même sensible au **charme** de la poésie (comme un amoureux qui s\'arrache à une passion dangereuse, 607e), et **laisse la porte ouverte** : si la poésie ou ses défenseurs démontrent en prose qu\'elle est non seulement agréable mais **utile aux cités et à la vie humaine** (607d), elle sera accueillie avec joie !',
          tip: 'Confrontation *Ion* vs *République X* : dans *Ion*, le poète est un **vase sacré** traversé par la Muse ; dans *République X*, c\'est un **illusionniste dangereux** qui fabrique des simulacres. Le point commun absolu ? Dans les deux cas, **l\'artiste ne détient aucun savoir vrai**.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 4 — ÉMILE ZOLA, L'ŒUVRE (1886)
    // =========================================================================
    {
      id: 'ch4',
      num: 4,
      category: 'Émile Zola',
      badge: '1886 · 12 Chapitres · Rougon-Macquart XIV',
      color: '#FF9600',
      title: 'Émile Zola, L\'Œuvre : le drame de l\'atelier, le génie incomplet et le travail',
      subtitle: 'Les 12 chapitres, la galerie complète des 12 personnages, le naturalisme, Cézanne/Manet et la lutte contre l\'Ange.',
      readTime: '18 min',
      summary: 'Quatorzième roman des Rougon-Macquart (1886), L\'Œuvre plonge dans les coulisses sanglantes de la création moderne : Claude Lantier s\'épuise à vouloir égaler Dieu sur la toile, tandis que Pierre Sandoz (double de Zola) oppose à la folie du génie l\'obstination du labeur.',
      sections: [
        {
          heading: '1. Contexte, genèse et place dans les Rougon-Macquart',
          body: 'Paru en **1886** chez Charpentier, *L\'Œuvre* est le **14e tome** des *Rougon-Macquart*. **Claude Lantier** est le fils aîné de Gervaise Macquart (*L\'Assommoir*) et d\'Auguste Lantier, déjà apparu dans *Le Ventre de Paris*. Il porte la **fêlure héréditaire** des Macquart (héritée de l\'aïeule Adélaïde Fouque), qui transforme son génie pictural en impuissance névrotique.\n• **Clés historiques** : Claude synthétise des traits de **Paul Cézanne** (ami d\'enfance de Zola à Aix, hanté par l\'inachèvement), d\'**Édouard Manet** (*Plein air* transpose directement *Le Déjeuner sur l\'herbe* au Salon des Refusés de 1863) et de **Claude Monet**.\n• **Mise en abyme** : **Pierre Sandoz** incarne Zola lui-même, formulant au chap. VI son projet de cycle romanesque sur une famille sous le Second Empire.',
          quote: 'Ébauche de Zola : « Avec Claude Lantier, je veux peindre la lutte de l\'artiste contre la nature, l\'effort de la création dans l\'œuvre d\'art, effort de sang et de larmes pour donner sa chair, faire de la vie. »'
        },
        {
          heading: '2. Résumé analytique des 12 chapitres (indispensable !)',
          table: {
            headers: ['Chap.', 'Titre / Temps fort', 'Événements clés & Enjeux pour « Les arcanes de la création »'],
            rows: [
              ['I', 'La nuit d\'orage (quai de Bourbon)', 'Claude recueille Christine Hallegrain (18 ans), venue de Clermont pour être lectrice chez Mme Vanzade. Au matin, il esquisse sa gorge dénudée : déjà la femme s\'efface derrière le modèle. « Pour cette sacrée peinture, j\'égorgerais père et mère. »'],
              ['II', 'L\'atelier & Plein air', 'Sandoz pose pour la grande toile (5m × 3m). Flash-back : trio d\'enfance à Plassans (Claude, Sandoz, Dubuche). Rente de 1000 F et père Malgras. Crise de rage : Claude crève/gratte au couteau la tête peinte comme un meurtre.'],
              ['III', 'La bande à travers Paris', 'Course dans Paris : Dubuche (Beaux-Arts), Mahoudeau (sculpteur), Chaîne (naïf), Fagerolles (habile), Jory (journaliste), Gagnière (théoricien). Café avec Irma Bécot. Soirée chez Sandoz : Claude s\'écrie « faire des hommes, la seule façon d\'être Dieu ».'],
              ['IV', 'Christine modèle', 'Christine revient puis fuit en voyant son visage sur la femme nue ; longues promenades d\'amitié le long des quais. Les modèles Zoé Piédefer et Judith échouent. Trois jours avant le Salon, Christine se déshabille par jalousie et pose nue.'],
              ['V', 'Le Salon des Refusés (15 mai)', 'Plein air, refusé par le jury, déclenche l\'hilarité féroce du public. Seul Bongrand (membre de l\'Institut) félicite Claude. Fagerolles comprend qu\'il faut édulcorer cette audace pour plaire. Le soir, Christine console Claude : ils deviennent amants.'],
              ['VI', 'Bennecourt (4 années)', 'Vie idyllique au bord de la Seine. Christine quitte Mme Vanzade. Naissance de Jacques. Claude repeint peu à peu Christine au soleil, donnant naissance à sa rivale peinte. Visite de Sandoz (théorie du naturalisme et défense du mariage). Dubuche épouse la riche Régine Margaillan.'],
              ['VII', 'Le retour à Paris (rue de Douai)', 'Mahoudeau et Chaîne brouillés communiquent au fusain sur le mur. Bongrand confesse son trac de maître vieillissant (« la joie n\'était pas d\'être arrivé là-haut, mais de monter ») et dénonce Fagerolles et le spéculateur Naudet. Dîner glacial chez Sandoz : la bande se fissure.'],
              ['VIII', 'Les trois refus & le mariage', 'Trois refus consécutifs au Salon (Montmartre enneigé, Batignolles, Carrousel). « Véritable paralysie de la volonté » : reprendre une touche l\'aggrave. Sur le pont des Saints-Pères, illumination : la grande toile de l\'île de la Cité. Mariage civil sans joie en décembre.'],
              ['IX', 'Le grand tableau de la Cité & mort de Jacques', 'Hangar rue Tourlaque (toile de 8m × 5m). Ébauche géniale, puis dérive symboliste avec la femme nue en barque. « Lutte contre l\'Ange ! » / « Il faut avoir du génie ou en crever ! » Confession de Sandoz (« le travail a pris mon existence »). Mort de Jacques (12 ans) : Claude peint aussitôt son cadavre.'],
              ['X', 'Le Salon & L\'Enfant mort', 'Fagerolles, membre du jury, fait admettre L\'Enfant mort par « charité » (faveur humiliante). Triomphe du Déjeuner de Fagerolles (copie affadie de Plein air) ; indifférence devant Bongrand et Claude. « Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? »'],
              ['XI', 'La dislocation de la bande', 'Chaîne tient une baraque de foire ; Dubuche a raté sa vie ; Bennecourt est méconnaissable (bois abattu). Dîner acrimonieux rue de Londres où les amis renient Claude. Au pont des Saints-Pères, Claude résiste à l\'appel de la Seine.'],
              ['XII', 'Le suicide & le cimetière de Saint-Ouen', 'Claude peint la femme nue en idole couverte de pierreries. Révolte de Christine ; nuit d\'amour désespérée où il renie la peinture. À l\'aube, il se pend à l\'échelle face à la toile triomphante. Sandoz brûle la toile et conclut au cimetière : « Allons travailler. »']
            ]
          }
        },
        {
          heading: '3. La galerie des créateurs : un laboratoire sociologique de l\'art',
          body: 'Zola ne peint pas un seul artiste, mais un **système complet de destins créateurs** :\n• **Claude Lantier** : le **génie incomplet**, précurseur intransigeant brisé par l\'écart entre sa vision absolue et son impuissance d\'exécution.\n• **Pierre Sandoz** : l\'**ouvrier de la littérature** (double de Zola), qui survit à l\'angoisse grâce à la discipline quotidienne, au mariage paisible et à l\'acceptation de l\'œuvre imparfaite.\n• **Bongrand** : le **maître consacré mais angoissé**, hanté par son chef-d\'œuvre de jeunesse (*La Noce au village*) et le déclin (proche de Flaubert/Courbet).\n• **Henri Fagerolles** : l\'**opportuniste habile**, qui pille l\'invention de Claude, l\'affadit au goût bourgeois et triomphe au Salon.\n• **Louis Dubuche** : le **conformiste académique** (Beaux-Arts), qui sacrifie l\'art au mariage d\'argent et échoue sur les deux tableaux.\n• **Mahoudeau** (sculpteur rêvant de colossal mais produisant de la grâce), **Gagnière** (paysagiste paralysé par la théorie et l\'amour de la musique), **Chaîne** (naïf dépourvu de don), **Jory** (critique vénal), **Malgras** (vieux marchand de goût) vs **Naudet** (spéculateur capitaliste qui cote la peinture comme la Bourse).',
          tip: 'Utilise cette galerie en dissertation ! Opposer **Claude** (absolu destructeur), **Sandoz** (labeur fécond), **Bongrand** (angoisse de la réussite) et **Fagerolles** (succès par compromission) prouve une maîtrise exceptionnelle du roman.'
        },
        {
          heading: '4. Thèmes décisifs : Art vs Vie, Pygmalion inversé et Hérédité',
          body: '• **Rivalité mortelle de l\'Art et de la Vie** : Christine lutte physiquement contre la « femme de couleurs » qui lui vole son mari. Peindre **Jacques mort** (chap. IX) marque le sommet de cette monstruosité créatrice : le regard du peintre sèche les larmes du père.\n• **Un Pygmalion inversé** : loin de donner vie à sa créature comme Pygmalion, Claude **meurt dévoré par son idole peinte**, tandis que la femme de toile reste seule debout à sa mort.\n• **L\'explication naturaliste vs mythique** : Zola démystifie le génie romantique en l\'inscrivant dans la physiologie (la « fêlure » héréditaire, la névrose), tout en conservant une grandeur épique (« la lutte contre l\'Ange »).',
          trap: 'Attention au **discours indirect libre** chez Zola ! Des formules comme « la lutte contre l\'Ange » ou « une véritable paralysie de la volonté » sont prononcées par le **narrateur** épousant la conscience de Claude — ne les attribue jamais mécaniquement à la thèse personnelle de Zola.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 5 — VIRGINIA WOOLF, UN LIEU À SOI (1929)
    // =========================================================================
    {
      id: 'ch5',
      num: 5,
      category: 'Virginia Woolf',
      badge: '1929 · Trad. Marie Darrieussecq · 6 Chapitres',
      color: '#CE82FF',
      title: 'Virginia Woolf, Un lieu à soi : conditions matérielles, Judith Shakespeare et esprit androgyne',
      subtitle: 'Les 6 chapitres décryptés, le matérialisme woolfien, la forme-sens de l\'essai et ses nuances critiques.',
      readTime: '16 min',
      summary: 'Issu de deux conférences à Cambridge (octobre 1928) devant les étudiantes de Newnham et Girton, Un lieu à soi renverse la métaphysique du génie : créer exige d\'abord 500 livres de rente et une pièce fermant à clé, puis un esprit libéré de la rancœur, « incandescent » et androgyne.',
      sections: [
        {
          heading: '1. Genèse, contexte et dispositif narratif',
          body: '• **Origine** : deux conférences prononcées en octobre 1928 sur « Les femmes et la fiction » devant les étudiantes des collèges féminins de Cambridge (**Newnham** et **Girton**), publiées en essai en **1929** (*A Room of One\'s Own*, trad. officielle de **Marie Darrieussecq** : *Un lieu à soi*).\n• **Contexte** : égalité du droit de vote des femmes britanniques tout juste obtenue en **1928** ; mais Cambridge ne délivrera de diplômes complets aux femmes qu\'en **1948**.\n• **Un « je » fictif et pluriel** : Woolf prévient dès le chap. I (« appelez-moi Mary Beton, Mary Seton, Mary Carmichael ») que « des mensonges vont couler de mes lèvres, mais peut-être s\'y mêlera-t-il un peu de vérité ». Par ce choix formel (récit-essai ironique, digressif, sans ton magistral), elle **refuse l\'autorité surplombante** du traité masculin traditionnel.',
          tip: 'En dissertation sur « Fiction et vérité », confronte directement cette phrase de Woolf (chap. I) au livre X de *La République* : contre Platon qui assimile la fiction à un simulacre mensonger, Woolf prouve que **la fiction est un détour fécond vers la vérité sociale**.'
        },
        {
          heading: '2. Parcours analytique des 6 chapitres',
          table: {
            headers: ['Chap.', 'Lieux & Figures', 'Thèses et étapes décisives'],
            rows: [
              ['I', 'Oxbridge (collège masculin) vs Fernham (collège féminin)', 'Thèse matricielle : une femme doit avoir de l\'argent et un lieu à soi pour écrire de la fiction. Le bedeau chasse la narratrice de la pelouse ; la bibliothèque lui est fermée. Contraste des deux repas (sole/perdrix/vin vs bœuf bouilli/pruneaux/eau) : « on ne peut bien penser, bien aimer, bien dormir si l\'on n\'a pas bien dîné ».'],
              ['II', 'British Museum · Professeur von X · Les 500 livres', 'Enquête sur la pauvreté des femmes : les hommes ont écrit d\'innombrables traités colériques sur leur infériorité (Professeur von X). Image du **miroir grossissant** : les femmes renvoient à l\'homme son image doublée. Révélation de l\'héritage de la tante Mary Beton (**500 £ de rente**), jugé plus décisif que le droit de vote pour tuer la peur et l\'amertume.'],
              ['III', 'Époque élisabéthaine · Judith Shakespeare', 'Paradoxe : omniprésentes dans la fiction, les femmes sont absentes de l\'histoire (Professeur Trevelyan). Expérience de pensée de **Judith Shakespeare** : même génie que William, mais privée d\'école, mariée de force, fuite à Londres, moquée au théâtre, engrossée, suicidée et enterrée à un carrefour anonyme. La fiction est « comme une toile d\'araignée » attachée à la vie. L\'esprit du créateur doit être **« incandescent »** (Shakespeare).'],
              ['IV', 'XVIIe–XIXe s. · Aphra Behn, Austen, Brontë, Eliot', '« Les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires. » Lignage féminin : Lady Winchilsea (génie entravé par la colère), **Aphra Behn** (tournant décisif : première femme à gagner sa vie par sa plume). Au XIXe s., le roman s\'impose car praticable par fragments dans le salon commun (**Jane Austen** cache ses feuillets ; **Charlotte Brontë** laisse percer sa colère dans *Jane Eyre*).'],
              ['V', 'Mary Carmichael · Life\'s Adventure', 'Roman fictif contemporain : phrase révolutionnaire **« Chloé aimait Olivia »** (deux femmes travaillant ensemble dans un laboratoire, reliées entre elles et non définies par un homme). Briser la phrase masculine trop lourde et trouver une phrase propre, sans haine ni revendication.'],
              ['VI', 'Londres · L\'esprit androgyne · Appel final', 'Vue d\'un homme et d\'une femme montant ensemble en taxi : reprise de **Coleridge** (« un grand esprit est androgyne »). « Il est fatal, pour quiconque écrit, de penser à son sexe. » La narratrice cède la place à Woolf elle-même : réponse aux objections matérialistes (« la liberté intellectuelle dépend des choses matérielles ») et exhortation finale pour que **Judith Shakespeare** renaisse grâce au travail collectif.']
            ]
          }
        },
        {
          heading: '3. Les 3 idées-forces à ne pas caricaturer',
          body: '1. **Un matérialisme non réducteur** : certes « la liberté intellectuelle dépend des choses matérielles » (chap. VI), mais l\'argent et le lieu clos ne *créent* pas le chef-d\'œuvre automatiquement : ils **suppriment les entraves** (peur, servilité, amertume, interruptions) pour permettre à l\'esprit d\'atteindre l\'**incandescence**.\n2. **L\'exigence d\'impersonnalité (l\'androgynie)** : Woolf critique autant le chauvinisme masculin que l\'écriture féminine déformée par la colère ou le ressentiment (elle reproche à Charlotte Brontë ses accès d\'indignation personnelle dans *Jane Eyre*). La création réussie consume les griefs du moi.\n3. **La création comme entreprise collective et historique** : contre le mythe du génie solitaire surgissant *ex nihilo*, Woolf montre que chaque grande voix s\'appuie sur les « innombrables femmes obscures » qui ont frayé le chemin.',
          trap: 'Nuance de niveau X-ENS : Woolf s\'adresse surtout à des femmes blanches de classe moyenne/supérieure (étudiantes de Cambridge) ; mentionner brièvement cet angle mort social sans anachronisme moralisateur témoigne d\'une lecture critique lucide.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 6 — CONFRONTATIONS TRANSVERSALES (PLATON × ZOLA × WOOLF)
    // =========================================================================
    {
      id: 'ch6',
      num: 6,
      category: 'Synthèse',
      badge: '10 Axes Transversaux · Clé du 18/20',
      color: '#E53935',
      title: 'Confrontations transversales : faire dialoguer Platon, Zola et Woolf',
      subtitle: 'La matrice complète en 10 axes pour éviter le plan tiroir et tisser des transitions imparables.',
      readTime: '14 min',
      summary: 'Aux concours scientifiques, une dissertation n\'est pas trois exposés juxtaposés : c\'est un débat permanent entre Platon, Zola et Woolf autour d\'un problème précis.',
      sections: [
        {
          heading: '1. Matrice synoptique des 10 axes du programme',
          table: {
            headers: ['Axe de problématique', 'Platon (Ion & Rép. X)', 'Émile Zola (L\'Œuvre)', 'Virginia Woolf (Un lieu à soi)'],
            rows: [
              ['1. Inspiration vs Travail', 'Don divin sans savoir (Ion 534b) ; aucune technè poétique.', 'Génie fou (Claude) opposé au labeur obstiné et sauveur (Sandoz : « Allons travailler »).', 'Rejet du génie tombé du ciel : travail quotidien permis par les conditions matérielles + esprit incandescent.'],
              ['2. Savoir, Vérité & Fiction', 'Le poète ignore ce dont il parle ; la mimèsis est au 3e rang du vrai (Rép. X, 597e).', 'Ambition naturaliste de saisir la vérité de la vie (« faire vrai »), mais dérive hallucinée de Claude.', '« Des mensonges... mêlés d\'un peu de vérité » (I) : la fiction révèle une vérité historique que les archives taisent.'],
              ['3. Création & Divin', 'Seul le Dieu est vrai créateur (phutourgos) ; le poète est son instrument passif.', 'Hybris prométhéenne : « faire des hommes, la seule façon d\'être Dieu » (III) ; lutte contre l\'Ange.', 'Désacralisation complète : la création redescend du ciel vers la table de travail et les 500 £.'],
              ['4. Corps, Matière & Argent', 'L\'âme est transportée hors d\'elle, mais Ion surveille sa recette (535e) !', 'Misère matérielle, rente épuisée, spéculation de Naudet ; création vécue comme accouchement physique.', 'Thèse centrale : corps nourri (dîner), chambre fermant à clé, 500 £ de rente conditionnent la liberté de l\'esprit.'],
              ['5. Solitude vs Communauté', 'Chaîne verticale Dieu → Poète → Rhapsode → Public (aimant).', 'Bande d\'amis de jeunesse qui se disloque par rivalité ; isolement mortel de Claude vs foyer de Sandoz.', 'Solitude spatiale nécessaire (chambre close), mais inscription dans une **lignée collective** (Aphra Behn → Judith).'],
              ['6. Échec & Impuissance', 'Médiocrité dès qu\'on sort de son genre inspiré (Tynnichos, Ion 534c-d).', 'Cœur du roman : « paralysie de la volonté » (VIII), « génie incomplet » (IX), suicide devant la toile.', 'Échecs non pas psychologiques mais **socialement fabriqués** (Judith Shakespeare, Lady Winchilsea).'],
              ['7. L\'Art contre la Vie ?', 'La poésie affaiblit la maîtrise rationnelle de soi dans la vie réelle (Rép. X, 606a).', 'L\'art dévore la vie : Christine jalouse de la toile, Jacques peint mort, suicide de Claude. Sandoz : « le travail a pris mon existence ».', '« La fiction est comme une toile d\'araignée attachée à la vie par ses quatre coins » (III) : l\'art a besoin de l\'expérience vitale.'],
              ['8. Public, Institutions & Critique', 'Le public est le dernier anneau ; le poète flatte la foule ignorante (Rép. X, 602b).', 'Salon officiel, jury conservateur, rires du Salon des Refusés, presse moutonnière (Jory), charité humiliante.', 'Université fermée (Oxbridge), critiques masculins jugeant « futiles » les sujets féminins (football vs mode).'],
              ['9. Identité & Effacement du moi', 'Dépossession radicale : le poète n\'a plus son intellect propre (Ion 534b).', 'Claude veut « se faire lui-même » (X) mais s\'abîme dans son obsession ; Sandoz s\'efface dans son cycle.', 'Effacement fécond : esprit **androgyne** (VI), dépasser la conscience de son sexe pour atteindre l\'universalité.'],
              ['10. Forme réflexive de l\'œuvre', 'Dialogue philosophique qui mime et réfute la séduction poétique tout en usant de mythes/images.', 'Roman naturaliste qui met en abyme sa propre esthétique (Sandoz) et les angoisses de Zola.', 'Essai-fiction au « je » mouvant qui incarne dans sa forme libre la création qu\'il appelle de ses vœux.']
            ]
          }
        },
        {
          heading: '2. Trois ponts inattendus qui font passer de 14 à 18/20',
          body: '• **Pont n° 1 — L\'argent caché dans l\'inspiration** : rapprocher la **recette d\'Ion** (*Ion*, 535e) qui guette les larmes pour compter ses gains, la **spéculation de Naudet** et la rente épuisée de Claude (*L\'Œuvre*), et les **500 livres** libératrices de Woolf : l\'argent est tantôt corruption (Ion/Naudet), tantôt manque mortel (Claude/Judith), tantôt condition de dignité et d\'indépendance (Woolf).\n• **Pont n° 2 — Deux visages de la dépossession de soi** : comparer l\'**extase irrationnelle** du poète privé de raison chez Platon (*Ion*, 534b), l\'**aliénation pathologique** de Claude possédé par la femme peinte (*L\'Œuvre*, XII) et l\'**oubli apaisé du moi** dans l\'esprit incandescent et androgyne chez Woolf (*Un lieu à soi*, III et VI).\n• **Pont n° 3 — La question du miroir** : le **miroir trompeur** du peintre chez Platon (*Rép. X*, 596d) qui ne produit que des apparences, opposé au **miroir grossissant** chez Woolf (chap. II) où la littérature masculine reflète l\'homme au double de sa taille pour asseoir sa domination !',
          tip: 'Mémorise ces 3 ponts (« Argent », « Dépossession », « Miroir ») : ils s\'adaptent à 80 % des sujets de concours et prouvent une vraie intelligence de synthèse.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 7 — MÉTHODOLOGIE DE LA DISSERTATION CPGE
    // =========================================================================
    {
      id: 'ch7',
      num: 7,
      category: 'Méthodologie',
      badge: 'X-ENS · Mines · Centrale · CCINP',
      color: '#1CB0F6',
      title: 'Méthodologie absolue de la Dissertation CPGE (niveau Major)',
      subtitle: 'Analyse du sujet, problématique chirurgicale, plan dialectique croisé, paragraphe AEIC, introduction, conclusion et gestion des 4h.',
      readTime: '15 min',
      summary: 'La dissertation de Français-Philosophie scientifique obéit à des codes stricts et récompensés très généreusement dès qu\'on maîtrise la confrontation des trois œuvres et la progression logique.',
      sections: [
        {
          heading: '1. Les spécificités par concours',
          table: {
            headers: ['Concours', 'Durée', 'Format exact', 'Exigence distinctive du jury'],
            rows: [
              ['X-ENS', '4h', 'Dissertation seule (sans résumé)', 'Forte exigence conceptuelle et philosophique ; possibilité d\'exemples culturels pertinents EN PLUS des 3 œuvres (toujours centrales).'],
              ['Mines-Ponts', '3h', 'Dissertation seule', 'Efficacité, rigueur de construction, 3 œuvres croisées impérativement dans chaque partie ; gestion serrée du temps (3h !).'],
              ['Centrale-Supélec', '4h', 'Résumé (200 mots ±10%) + Dissertation (1800 mots MAX)', 'Attention absolue au plafond de 1800 mots en dissertation et au lien thématique avec le texte du résumé !'],
              ['CCINP', '4h', 'Résumé (100 mots ±10%) + Dissertation', 'Clarté de la langue, fidélité précise aux 3 œuvres, plan nettement articulé et équilibré.'],
              ['e3a-Polytech / PT', '3h–4h', 'Synthèse / Résumé + Dissertation selon filière', 'Respect strict du sujet, citations exactes et correction syntaxique irréprochable.']
            ]
          }
        },
        {
          heading: '2. Étape 1 : Analyser le sujet & construire la problématique (30–40 min)',
          body: 'La plupart des candidats perdent 5 points dès le brouillon parce qu\'ils **récitent le thème** au lieu de traiter **le sujet exact**.\n1. **Déconstruire chaque mot de la citation** : relever les métaphores, les adverbes restrictifs (« seulement », « toujours », « vraiment »), le temps des verbes, le présupposé implicite.\n2. **Identifier le paradoxe** : pourquoi cette affirmation semble-t-elle vraie *à première vue*, mais soulève-t-elle une contradiction ou une limite dès qu\'on la confronte aux 3 œuvres ?\n3. **Formuler une problématique en tension** (1 question centrale + 1 ou 2 sous-questions qui annoncent le mouvement dialectique), JAMAIS une simple reformulation du sujet en « Dans quelle mesure... ? » vide.',
          trap: 'À **Centrale-Supélec** et **CCINP**, la dissertation est souvent une citation tirée d\'un auteur extérieur ou prolongée depuis le texte du résumé : tu dois **discuter la citation dans tous ses replis** (jamais l\'oublier après l\'introduction !).'
        },
        {
          heading: '3. Étape 2 : Le Plan Dialectique Croisé (interdiction du plan tiroir !)',
          body: 'Un plan de Major comporte **3 grandes parties progressives** (thèse approfondie → objection / renversement / complexification → dépassement synthétique), chaque partie comportant **2 ou 3 sous-parties argumentatives**.\n• **Règle d\'or** : chaque grande partie (I, II, III) doit **confronter les 3 œuvres** (ou au moins 2 à 3 œuvres de manière équilibrée sur l\'ensemble), classées par **idées** et JAMAIS par auteur.\n• **Transition obligatoire** entre I→II et II→III : bilan en 2 lignes de ce qui vient d\'être établi + limite précise qui rend indispensable l\'étape suivante.',
          quote: 'Mauvais plan : I. Chez Platon / II. Chez Zola / III. Chez Woolf (note plafonnée à 8/20).\nPlan Major : I. La création suppose un dépassement mystérieux du savoir rationnel (Platon + Claude + incandescence de Woolf) → II. Mais ce mystère dissimule des déterminations matérielles, sociales et laborieuses (Woolf + Sandoz + recette d\'Ion) → III. Créer consiste alors à articuler l\'exigence d\'un travail concret avec la conquête d\'une liberté impersonnelle (Sandoz/Bongrand + androgynie de Woolf + utilité civique entrevue en Rép. X, 607d).'
        },
        {
          heading: '4. Étape 3 : Introduction (4 temps), Paragraphe AEIC et Conclusion (2 temps)',
          body: '**L\'Introduction (15–20 lignes, sans sauter de ligne entre les étapes)** :\n1. **Amorce sobre et ancrée** (paradoxe, fait littéraire ou philosophique — bannis « Depuis la nuit des temps... » !).\n2. **Citation intégrale et analyse du sujet** (présentation rapide des 3 œuvres dans la foulée, titres soulignés à la main / italique ici).\n3. **Problématique tendue** (le nœud du débat).\n4. **Annonce fluide du plan** (sans lourdeurs mécaniques « Dans un premier temps... »).\n\n**Le Paragraphe argumentatif modèle (méthode AEIC)** :\n• **A — Argument** : une idée directrice claire dès la première phrase.\n• **E — Exemple précis & citation courte intégrée** : 3 à 10 mots exacts + repère (Stephanus / chapitre) + locuteur.\n• **I — Interprétation / Analyse micro-textuelle** : commenter 1 ou 2 mots de la citation (jamais la laisser parler seule !).\n• **C — Confrontation / Lien au sujet** : nuancer ou rebondir avec une autre œuvre du corpus et revenir explicitement aux termes du sujet.\n\n**La Conclusion (10–12 lignes)** :\n1. **Bilan progressif** répondant clairement à la problématique sans répéter mécaniquement les titres.\n2. **Ouverture intelligente** (facultative si faible : mieux vaut une clausule frappante qu\'une question banale !).',
          tip: 'Gestion des 4h (épreuve double Centrale/CCINP) : **1h15** pour le Résumé (lecture + plan + rédaction + recomptage minutieux) + **2h45** pour la Dissertation (35 min brouillon/plan, 1h55 rédaction, 15 min relecture orthographe/syntaxe).'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 8 — MÉTHODOLOGIE DU RÉSUMÉ DE TEXTE CPGE
    // =========================================================================
    {
      id: 'ch8',
      num: 8,
      category: 'Méthodologie',
      badge: 'Centrale 200 mots · CCINP 100 mots',
      color: '#FF9600',
      title: 'Méthodologie chirurgicale du Résumé de Texte CPGE',
      subtitle: 'Décompte officiel mot à mot, pacte d\'énonciation, techniques de compression syntaxique et grille de pénalités.',
      readTime: '12 min',
      summary: 'L\'exercice le plus rentable des concours scientifiques : une méthode rigoureuse permet de décrocher 15 à 18/20 en 1h15 grâce à la fidélité logique, la concision et un décompte zéro faute.',
      sections: [
        {
          heading: '1. Les 5 commandements absolus du Résumé CPGE',
          body: '1. **Énonciation interne obligatoire** : tu écris **à la place de l\'auteur** (si le texte dit « je », tu dis « je » ; s\'il dit « nous », tu dis « nous »). Interdiction absolue des formules : *« L\'auteur explique que… », « Dans ce texte… », « Selon lui… »*.\n2. **Ordre et mouvement logique fidèles** : suivre la progression argumentative du texte (thèse, concessions, objections, conclusions), sans jamais inverser l\'ordre ni fusionner abusivement deux étapes opposées.\n3. **Reformulation personnelle** : bannis le collage de phrases du texte source ! Seuls les **termes-concepts irremplaçables** (ex. *mimèsis*, *génie*, *atelier*, *naturalisme*) peuvent être conservés.\n4. **Neutralité totale** : zéro ajout, zéro critique personnelle, zéro référence aux œuvres du programme si elles ne figurent pas dans le texte à résumer.\n5. **Calibration stricte (±10 %)** : **100 mots [90–110]** au CCINP (texte de 700–900 mots) ; **200 mots [180–220]** à Centrale-Supélec (texte de 1100–1300 mots). Un seul mot hors fourchette = pénalité directe (jusqu\'à -2 à -4 points) !',
          trap: 'Ne triche JAMAIS sur le décompte indiqué en bas de copie ! Les correcteurs recomptent systématiquement les copies limites, et un faux décompte est sanctionné plus sévèrement qu\'un léger dépassement honnête.'
        },
        {
          heading: '2. Règles officielles du décompte des mots (Centrale & CCINP)',
          table: {
            headers: ['Cas typographique', 'Exemple', 'Décompte officiel', 'Explication'],
            rows: [
              ['Mot simple', 'création', '1 mot', 'Toute unité lexicale entre deux espaces.'],
              ['Élision (apostrophe)', 'l\'art / d\'une / qu\'il', '2 mots chacun', 'Chaque élément de part et d\'autre de l\'apostrophe compte : l\' + art = 2.'],
              ['Exception soudée', 'aujourd\'hui / quelqu\'un', '1 mot', 'Locution figée reconnue comme unité lexicale unique.'],
              ['Trait d\'union', 'peut-être / au-delà / c\'est-à-dire', '2 / 2 / 4 mots', 'Chaque élément séparé par un trait d\'union compte (c\' + est + à + dire = 4).'],
              ['Compose avec apostrophe', 'chef-d\'œuvre', '3 mots', 'chef (1) + d\' (2) + œuvre (3).'],
              ['-t- euphonique', 'a-t-il / crée-t-on', '2 mots', 'Le « t » purement phonétique ne compte pas (a + il = 2).'],
              ['Nombre / Siècle / Symbole', '500 / XIXe / 10 %', '1 / 1 / 2 mots', 'Un nombre en chiffres vaut 1 mot ; un symbole autonome (%) vaut 1 mot.'],
              ['Ponctuation seule', ', ; : ! ? « » — ( )', '0 mot', 'La ponctuation ne compte jamais.']
            ]
          },
          tip: 'Astuce concours : vise le **milieu exact** de la fourchette (**98–103 mots** au CCINP, **195–205 mots** à Centrale) et marque un petit trait discret tous les **20 mots** au crayon (ou barre oblique `/`) pour un comptage sans stress !'
        },
        {
          heading: '3. Les 6 techniques de compression de niveau Major',
          body: 'Comment passer de 800 mots à 100 mots sans rien perdre de la finesse ?\n1. **Élaguer les exemples illustratifs** : garde l\'**idée** que l\'exemple prouve, pas l\'anecdote détaillée (sauf si l\'exemple est le cœur même de l\'argument).\n2. **Nominaliser les propositions relatives** : *« l\'artiste qui refuse de se soumettre aux modes »* (9 mots) → *« l\'artiste anticonformiste »* (3 mots) — gain de 6 mots !\n3. **Remplacer les locutions conjonctives lourdes** : *« par le fait que »* (4) → *« car »* (1) ; *« bien que cela soit »* (4) → *« malgré »* (1) ; *« en ce qui concerne »* (4) → *« quant à »* (2) ou suppression.\n4. **Exploiter la ponctuation logique** : deux-points (`:`) pour la cause/conséquence, point-virgule (`;`) pour l\'opposition parallèle — **0 mot consommé !**\n5. **Fusionner les énumérations par un hyperonyme** : *« peintres, sculpteurs, poètes et musiciens »* (6 mots) → *« les artistes »* (2 mots).\n6. **Préférer les verbes pleins aux périphrases** : *« mettre en évidence le fait que »* (6 mots) → *« révéler que »* (2 mots).',
          quote: 'Un grand résumé CPGE n\'est pas un texte amputé : c\'est un **cristal logique** où chaque connecteur (pourtant, certes, dès lors, ainsi) fait sentir la charpente exacte de l\'original.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 9 — BANQUE DE CITATIONS COMMENTÉES
    // =========================================================================
    {
      id: 'ch9',
      num: 9,
      category: 'Citations',
      badge: 'Citations vérifiées & commentées',
      color: '#FFC800',
      title: 'Citations d\'élite vérifiées : repères, locuteurs et analyses',
      subtitle: 'Comment citer juste (traductions prescrites, Stephanus, chapitres) et commenter chaque mot clé en dissertation.',
      readTime: '14 min',
      summary: 'Mieux vaut 10 citations courtes (4 à 12 mots) par œuvre, parfaitement contextualisées et analysées mot par mot, qu\'une récitation approximative.',
      sections: [
        {
          heading: '1. Règle d\'or pour les citations aux concours',
          body: 'Chaque citation maîtrisée repose sur **4 piliers** :\n1. **Le texte court et exact** (en copie, appuie-toi sur les traductions prescrites au BO : Monique Canto pour *Ion*, Georges Leroux pour *République X*, Marie Darrieussecq pour *Un lieu à soi* — si tu as un doute sur un mot, **paraphrase honnêtement** sans guillemets plutôt que d\'inventer !).\n2. **La référence exacte** : pagination **Stephanus** pour Platon (ex. `534b`, `Rép. X, 597e`), numéro de **chapitre** pour Zola (I à XII) et Woolf (I à VI).\n3. **Le locuteur exact** : Socrate, Ion, Glaucon, Claude, Sandoz, Bongrand, Christine, le narrateur de Zola, la narratrice (Mary Beton) ou Woolf en son nom propre (chap. VI).\n4. **Le micro-commentaire** : toujours commenter 1 ou 2 mots forts de la citation (métaphore, paradoxe, syntaxe).',
          tip: 'Tu peux t\'entraîner sur les **48 flashcards de citations** dans l\'onglet **Fiches Major** et dans les leçons « Citations à trous » du Parcours !'
        },
        {
          heading: '2. Platon — Ion & La République X (repères Stephanus clés)',
          table: {
            headers: ['Passage / Formule clé', 'Réf.', 'Locuteur', 'Exploitation en dissertation'],
            rows: [
              ['ni par art (technè) ni par science (epistèmè)', 'Ion, 532c', 'Socrate', 'Critère rationnel du savoir : l\'habileté restreinte à un seul poète prouve l\'absence de métier.'],
              ['une puissance divine (theia dunamis) qui te meut comme la pierre d\'Héraclée', 'Ion, 533d', 'Socrate', 'Origine extérieure et magnétique de la création ; la chaîne des inspirés.'],
              ['le poète est chose légère, ailée et sacrée', 'Ion, 534b', 'Socrate', 'Ambiguïté sublime/ironique : grandeur sacrée payée par la perte de l\'intellect.'],
              ['c\'est le dieu lui-même qui parle à travers eux', 'Ion, 534d', 'Socrate', 'Dessaisissement du créateur (preuve par Tynnichos de Chalcis).'],
              ['si je les fais pleurer, moi je rirai de l\'argent que je recevrai', 'Ion, 535e', 'Ion', 'Coexistence ironique de la transe et du calcul financier (envers matériel de l\'art).'],
              ['on ne doit pas estimer un homme plus que la vérité', 'Rép. X, 595c', 'Socrate', 'Dilemme douloureux : amour d\'Homère vs exigence philosophique du Vrai.'],
              ['promener un miroir de tous côtés', 'Rép. X, 596d-e', 'Socrate', 'Illusion de la toute-puissance créatrice réduite à la production d\'apparences.'],
              ['éloigné de trois rangs du roi et de la vérité', 'Rép. X, 597e', 'Socrate', 'Hiérarchie des 3 lits (Dieu / menuisier / peintre) : dévaluation ontologique de la mimèsis.'],
              ['médiocre unie à médiocre, l\'imitation n\'engendre que du médiocre', 'Rép. X, 603b', 'Socrate', 'Métaphore de l\'engendrement : alliance dangereuse de l\'image et de la partie irrationnelle de l\'âme.'],
              ['une ancienne querelle entre la philosophie et la poésie', 'Rép. X, 607b', 'Socrate', 'Conflit structurel entre logos démonstratif et charme mimétique ; porte ouverte en 607d (utilité civique).']
            ]
          }
        },
        {
          heading: '3. Émile Zola — L\'Œuvre (citations exactes du texte de 1886)',
          table: {
            headers: ['Citation exacte', 'Chap.', 'Locuteur', 'Exploitation en dissertation'],
            rows: [
              ['« Moi, quand il s\'agit de cette sacrée peinture, j\'égorgerais père et mère. »', 'I', 'Claude', 'Violence sacrificielle de la vocation artistique qui détruit les liens humains.'],
              ['« Faire des hommes, la seule façon d\'être Dieu ! »', 'III', 'Claude', 'Hybris démiurgique du créateur moderne (en contrepoint direct du phutourgos platonicien).'],
              ['« La joie n\'était pas d\'être arrivé là-haut, mais de monter. »', 'VII', 'Bongrand', 'Lucidité du maître vieillissant : le bonheur créateur réside dans l\'élan, non dans la gloire.'],
              ['« Une véritable paralysie de la volonté »', 'VIII', 'Narrateur', 'Impuissance créatrice au cœur de l\'effort : plus Claude corrige, plus il détruit.'],
              ['« Toujours en bataille avec le réel, et toujours vaincu, la lutte contre l\'Ange ! »', 'IX', 'Narrateur', 'Allusion biblique à Jacob : créer est un corps-à-corps tragique avec un réel insaisissable.'],
              ['« Il faut avoir du génie ou en crever ! »', 'IX', 'Claude', 'Radicalité mortifère de l\'exigence d\'absolu (à opposer à Sandoz).'],
              ['« Le travail a pris mon existence. »', 'IX', 'Sandoz', 'Même la création méthodique et réussie dévore la vie du créateur.'],
              ['« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? »', 'X', 'Claude', 'Tragédie du précurseur pillé par Fagerolles : influencer ne console pas de l\'inachèvement.'],
              ['« Est-ce donc impossible de créer ? »', 'XII', 'Claude', 'Cri de désespoir juste avant le suicide ; question matricielle du programme.'],
              ['« Allons travailler. »', 'XII', 'Sandoz', 'Clausule stoïque et anti-romantique du roman : seule réponse humaine au néant.']
            ]
          }
        },
        {
          heading: '4. Virginia Woolf — Un lieu à soi (idées-citations clés, trad. Darrieussecq)',
          table: {
            headers: ['Formule / Motif clé (repère dans l\'édition prescrite)', 'Chap.', 'Voix', 'Exploitation en dissertation'],
            rows: [
              ['Pour écrire de la fiction, une femme doit avoir de l\'argent et un lieu à soi', 'I', 'Conférencière', 'Thèse matricielle : renversement matérialiste des arcanes de la création.'],
              ['Des mensonges vont couler de mes lèvres, mêlés peut-être d\'un peu de vérité', 'I', 'Conférencière', 'Réhabilitation épistémologique de la fiction (contre Platon, Rép. X).'],
              ['On ne peut bien penser, bien aimer, bien dormir si l\'on n\'a pas bien dîné', 'I', 'Narratrice', 'Dépendance concrète de l\'esprit vis-à-vis du corps et des ressources matérielles.'],
              ['Les femmes ont servi de miroirs grossissants renvoyant l\'homme au double de sa taille', 'II', 'Narratrice', 'Fonction politique de la représentation dans le canon littéraire masculin.'],
              ['Des deux choses, le vote et l\'argent, l\'argent me parut de loin le plus important', 'II', 'Narratrice', 'Primat de la liberté réelle (500 £) sur les droits formels abstraits.'],
              ['La fiction est comme une toile d\'araignée attachée à la vie par ses quatre coins', 'III', 'Narratrice', 'L\'œuvre apparemment aérienne tient en réalité aux conditions matérielles et vitales.'],
              ['L\'esprit de l\'artiste doit être incandescent (modèle : Shakespeare)', 'III', 'Narratrice', 'Dépassement du pur matérialisme : exigence d\'un état intérieur purgé de toute rancœur.'],
              ['Les chefs-d\'œuvre ne sont pas des naissances isolées et solitaires', 'IV', 'Narratrice', 'Critique du génie solitaire : dimension historique et collective de toute création.'],
              ['« Chloé aimait Olivia » (roman de Mary Carmichael)', 'V', 'Narratrice', 'Ouverture d\'un continent littéraire inédit : représenter les femmes hors du seul rapport aux hommes.'],
              ['Un grand esprit est androgyne (Coleridge) · Il est fatal de penser à son sexe · La liberté intellectuelle dépend des choses matérielles', 'VI', 'Narratrice / Woolf', 'Synthèse finale : conditions matérielles + universalité impersonnelle + promesse collective pour Judith.']
            ]
          }
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 10 — CULTURE PHILOSOPHIQUE & ESTHÉTIQUE DE PROLONGEMENT
    // =========================================================================
    {
      id: 'ch10',
      num: 10,
      category: 'Niveau X-ENS',
      badge: 'Prolongements & Ouvertures',
      color: '#CE82FF',
      title: 'Prolongements philosophiques et littéraires (briller à X-ENS & Mines)',
      subtitle: 'Aristote, Kant, Balzac, Baudelaire, Nietzsche, Valéry, Alain, Sartre : comment mobiliser la culture générale sans jamais hors-sujeter.',
      readTime: '11 min',
      summary: 'À X-ENS (et en amorce/ouverture aux autres concours), une référence philosophique ou littéraire bien dosée éclaire les 3 œuvres au programme — à condition de ne JAMAIS s\'y substituer.',
      sections: [
        {
          heading: '1. Règle d\'usage des références extérieures',
          body: '• **CCINP & Centrale-Supélec** : les 3 œuvres représentent **95 %** de la copie ; une référence extérieure ne s\'emploie qu\'en amorce ou en brève ouverture de conclusion.\n• **Mines-Ponts & X-ENS** : 1 à 2 références philosophiques brèves et précises au fil de l\'analyse enrichissent la conceptualisation, **à condition qu\'elles dialoguent explicitement avec Platon, Zola ou Woolf**.',
          trap: 'Ne transforme jamais une dissertation de CPGE scientifique en dissertation de Terminale philo ! Les 3 œuvres du programme restent ton laboratoire obligatoire.'
        },
        {
          heading: '2. Les 8 références d\'élite les plus rentables sur « Les arcanes de la création »',
          table: {
            headers: ['Penseur / Auteur', 'Œuvre & Concept clé', 'Dialogue direct avec le programme'],
            rows: [
              ['Aristote', 'Poétique — Réhabilitation de la mimèsis & catharsis', 'Réponse directe à Platon (Rép. X) : imiter est naturel et instructif ; la tragédie purge les passions au lieu de les corrompre.'],
              ['Emmanuel Kant', 'Critique de la faculté de juger (§ 46–47) — Le génie donne ses règles à l\'art', 'Éclaire la tension de l\'Ion et de L\'Œuvre : le génie est original et ne peut expliquer scientifiquement comment il crée, mais exige un goût discipliné.'],
              ['Honoré de Balzac', 'Le Chef-d\'œuvre inconnu (1831) — Frenhofer', 'Ancêtre direct de Claude Lantier : vouloir peindre la vie absolue conduit à un mur de peinture illisible et à la folie.'],
              ['Friedrich Nietzsche', 'Humain, trop humain (§ 155, 162) — Critique du culte du génie', 'Prolonge Sandoz et Woolf : nous divinisons le génie par paresse, pour éviter de voir le travail acharné et les esquisses ratées dans l\'atelier.'],
              ['Paul Valéry', 'Variété — « Les dieux nous donnent gratuitement le premier vers »', 'Synthèse Platon + Zola : l\'inspiration offre l\'étincelle initiale, mais le reste est calcul, patience et métier.'],
              ['Alain', 'Système des beaux-arts — L\'artiste pense en faisant', 'Contre l\'idéalisme platonicien : l\'idée ne préexiste pas dans le ciel, elle naît au contact résistant de la matière (pierre, toile, mots).'],
              ['Charles Baudelaire', 'Salon de 1859 — L\'imagination reine des facultés', 'Dépasse la querelle imitation/réalité : « je trouve inutile et fastidieux de représenter ce qui est ».'],
              ['Jean-Paul Sartre', 'Qu\'est-ce que la littérature ? (1948)', 'Dialogue avec Woolf : créer répond au besoin de « nous sentir essentiels par rapport au monde » et engage la liberté du lecteur.']
            ]
          }
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 11 — L'ORAL DE FRANÇAIS-PHILOSOPHIE AUX CONCOURS
    // =========================================================================
    {
      id: 'ch11',
      num: 11,
      category: 'Concours Oral',
      badge: 'X-ENS · Mines · Centrale · CCINP',
      color: '#D81B60',
      title: 'Maîtriser l\'Oral de Français-Philosophie & l\'Entretien',
      subtitle: 'Les formats d\'épreuve orale par banque, comment bâtir un exposé percutant en 30 min et dominer les relances du jury.',
      readTime: '9 min',
      summary: 'Souvent négligé en MPSI, l\'oral de français-philosophie rapporte des coefficients décisifs aux Mines, à Centrale et à Polytechnique.',
      sections: [
        {
          heading: '1. Panorama des épreuves orales par concours',
          table: {
            headers: ['Concours', 'Préparation', 'Passage', 'Nature de l\'épreuve'],
            rows: [
              ['Polytechnique (X)', '30 min', '20–30 min', 'Analyse et commentaire d\'un texte contemporain/philosophique ou d\'un dossier de presse (hors thème annuel) : résumé + commentaire critique + entretien.'],
              ['Mines-Ponts', '20–30 min', '20 min', 'Commentaire d\'un texte (souvent littéraire/philosophique, pas forcément lié au thème) : synthèse, problématique, développement argumenté + entretien.'],
              ['Centrale-Supélec', '30 min', '20 min', 'Pas d\'oral de français seul en MP/PC (écrit coeff très élevé), sauf épreuve de TIPE et entretiens selon filières / écoles.'],
              ['CCINP (certaines écoles) / ENTPE / Mines-Télécom', '20–30 min', '20 min', 'Présentation structurée d\'un texte de culture générale + discussion argumentative avec le jury.']
            ]
          }
        },
        {
          heading: '2. Structure gagnante de l\'exposé oral (10 min + 10 min d\'entretien)',
          body: '1. **Présentation & Thèse du texte (2 min)** : auteur, contexte, thème précis, thèse centrale et mouvement du texte (en 2–3 étapes nettes).\n2. **Problématique & Plan de discussion (1 min)** : dégager un vrai problème soulevé par le texte.\n3. **Discussion argumentée en 2 ou 3 axes (6 min)** : expliquer et approfondir les arguments du texte, puis les nuancer/discuter avec des références culturelles variées (dont Platon, Zola, Woolf quand c\'est pertinent !).\n4. **Conclusion nette (1 min)** : réponse franche au problème.\n5. **L\'entretien (10 min)** : ne reste JAMAIS figé sur tes notes ! Écoute la relance, accepte une objection légitime (« C\'est juste, mais cette limite invite précisément à distinguer… »), et montre de la vivacité intellectuelle.',
          tip: 'En khôlle dès la MPSI : parle **lentement**, regarde l\'examinateur, annonce tes transitions à voix claire et garde toujours 2 exemples précis d\'actualité scientifique ou culturelle prêts à dialoguer avec la philosophie.'
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 12 — LANGUE, STYLE & TOP 20 PIÈGES MORTELS DU JURY
    // =========================================================================
    {
      id: 'ch12',
      num: 12,
      category: 'Excellence',
      badge: 'Rapports de Jury · Zéro Faute',
      color: '#FF4B4B',
      title: 'Style de Major & Top 12 Pièges Mortels des Rapports de Jury',
      subtitle: 'Ce qui fait chuter une copie de 15 à 9/20 — et les réflexes stylistiques qui font basculer de 14 à 19/20.',
      readTime: '10 min',
      summary: 'Chaque année, les rapports de jury de X-ENS, Mines-Ponts, Centrale et CCINP dénoncent les mêmes erreurs évitables. Les éliminer dès la MPSI te place instantanément dans le top 5 %.',
      sections: [
        {
          heading: '1. Les 6 pièges fatals sur les œuvres de 2026-2027',
          body: '1. **Appeler Ion un « poète »** : Ion est **rhapsode** (récitant et interprète d\'Homère).\n2. **Parler du bannissement des poètes dans l\'*Ion*** : il a lieu dans *La République*, livre X.\n3. **Citer le mythe d\'Er (fin du livre X)** : hors-programme strict (le BO s\'arrête en **608b**).\n4. **Confondre Claude Lantier et Émile Zola** : le double de Zola est **Pierre Sandoz**, et les envolées de Claude sont souvent au discours indirect libre.\n5. **Réduire *Un lieu à soi* à un slogan matérialiste simpliste** : Woolf défend aussi l\'**incandescence** et l\'**esprit androgyne** (dépassement du ressentiment et de la conscience du sexe).\n6. **Citer Woolf sous le titre *Une chambre à soi* ou en anglais** : cite toujours le titre de la traduction officielle au programme, ***Un lieu à soi*** (trad. Marie Darrieussecq).',
          trap: 'Autre erreur classique : écrire « *L\'œuvre* » sans majuscule à « Œuvre » ou oublier la ligature `Œ` (`L\'Œuvre`), et oublier de souligner les titres d\'œuvres sur une copie manuscrite !'
        },
        {
          heading: '2. Les 6 réflexes stylistiques qui signent une copie de Major',
          body: '• **Verbes précis au lieu de « faire / dire / montrer »** : *déconstruire, congédier, subvertir, indexer, objectiver, démythifier, exacerber, conjuguer, infléchir, récuser*.\n• **Syntaxe nerveuse et variée** : alterne phrases longues articulées (concession + principale) et phrases brèves conclusives qui claquent.\n• **Guillemets réservés aux vraies citations** : n\'entoure jamais un mot banal de guillemets paresseux (« la "création" »).\n• **Orthographe grammaticale zéro défaut** : accords des participes passés avec *avoir* et verbes pronominaux (*elle s\'est construite* vs *elle s\'est donné un lieu*), subjonctif après *bien que / quoique*, confusion *quelque / quel que*, *malgré que* (INTERDIT → *bien que* ou *malgré le fait que*).\n• **Connecteurs logiques exacts** : ne confonds jamais *or* (mineure d\'un raisonnement) et *mais* (opposition), *en effet* (justification) et *en fait* (rectification), *ainsi* (conséquence) et *aussi* en tête de phrase (inversion obligatoire : *Aussi Socrate conclut-il…*).\n• **Zéro bavardage méta-discursif** : supprime « Nous allons maintenant voir que… » et entre directement dans l\'idée.',
          tip: 'Garde TOUJOURS **10 à 15 minutes** en fin d\'épreuve pour une relecture en 2 passes : 1re passe sur les accords verbe-sujet et participes passés ; 2e passe sur la ponctuation, les majuscules des noms propres et les titres soulignés.'
        }
      ]
    }
  ];
});
