// LettresPrépa Major — Résumés Intégraux des Œuvres au Programme CPGE 2026-2027
// Couvre mouvement par mouvement / chapitre par chapitre :
// 1. Platon, Ion (530a–542b) · 6 étapes
// 2. Platon, La République, livre X (595a–608b strict) · 6 étapes
// 3. Émile Zola, L'Œuvre (1886) · Les 12 chapitres complets
// 4. Virginia Woolf, Un lieu à soi (1929) · Les 6 chapitres complets

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WORKS_SUMMARIES = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // 1. PLATON — ION (530a–542b)
    // =========================================================================
    {
      id: 'ws_ion',
      title: 'Platon — Ion (530a–542b)',
      edition: 'Trad. Monique Canto · GF-Flammarion',
      date: 'Vers 395 av. J.-C. (dialogue de jeunesse)',
      color: '#1CB0F6',
      icon: '🏛️',
      pitch: 'Un dialogue bref, vif et redoutablement ironique entre Socrate et le rhapsode Ion d\'Éphèse, tout juste couronné à Épidaure. Socrate démontre que le talent d\'Ion sur Homère ne relève d\'aucun art rationnel (technè) mais d\'une possession divine (theia dunamis) qui prive le poète et son interprète de leur raison.',
      arc: 'Vanité triomphante d\'Ion → Paradoxe d\'Homère seul → Allégorie de l\'aimant (chaîne des inspirés) → Aveu de la transe et du calcul financier → Examen des métiers (cocher, médecin, pêcheur, devin) → Prétention absurde de stratège → Dilemme final : injuste (adikos) ou divin (theios).',
      characters: [
        { name: 'Socrate', role: 'Le philosophe ironique : pratique l\'elenchos (réfutation) pour séparer la véritable technè (savoir universel et explicable) de l\'inspiration irrationnelle.' },
        { name: 'Ion d\'Éphèse', role: 'Rhapsode célèbre, vaniteux et théâtral : déclame et commente Homère, se croit savant sur tout ce dont parle Homère, jusqu\'à se prétendre le meilleur général de Grèce.' },
        { name: 'Homère (figure absente)', role: 'Le « divin » poète de l\'Iliade et de l\'Odyssée, référence unique d\'Ion et véritable autorité culturelle que Platon interroge.' },
        { name: 'Tynnichos de Chalcis', role: 'Poète obscur auteur d\'un seul péan sublime (534d-e) : preuve vivante selon Socrate que le dieu peut choisir le plus faible humain comme porte-voix.' }
      ],
      parts: [
        {
          num: 'Étape 1 · 530a–533c',
          title: 'Prologue triomphal & le paradoxe du spécialiste exclusif d\'Homère',
          place: 'Athènes (au retour des fêtes d\'Asclépios à Épidaure)',
          summary: 'Ion arrive auréolé de son premier prix au concours de rhapsodes d\'Épidaure et espère vaincre aux Panathénées. Socrate feint d\'envier les rhapsodes, parés de beaux habits et familiers de la pensée d\'Homère. Mais un aveu décisif surgit : Ion brille uniquement lorsqu\'il commente Homère et s\'assoupit dès qu\'on évoque Hésiode ou Archiloque. Or, démontre Socrate, toute véritable science ou art (technè) porte sur un ensemble homogène (comme la peinture ou la sculpture) : qui juge le meilleur doit aussi pouvoir juger le moins bon.',
          quote: '« Tu es incapable de parler d\'Homère par art (technè) et par science (epistèmè). » (532c)',
          enjeu: 'Première fissure dans les arcanes du talent : une compétence qui ne s\'applique qu\'à un seul modèle n\'est pas un savoir méthodique transmissible.'
        },
        {
          num: 'Étape 2 · 533c–535a',
          title: 'L\'allégorie de la pierre d\'Héraclée (l\'aimant) et le poète ailé',
          place: 'Cœur théorique du dialogue',
          summary: 'Pour expliquer le paradoxe d\'Ion, Socrate prononce un grand discours lyrique : le talent d\'Ion provient d\'une puissance divine (theia dunamis) comparable à la pierre d\'Héraclée (l\'aimant) qui aimante des anneaux de fer en une longue chaîne. La Muse inspire le poète, qui aimante le rhapsode, qui aimante le spectateur. Le poète est « chose légère, ailée et sacrée », incapable de créer avant d\'être hors de lui et privé de raison (ekphrôn). L\'exemple du médiocre Tynnichos de Chalcis, auteur d\'un unique péan admirable, prouve que les beaux poèmes sont l\'œuvre des dieux, non des hommes.',
          quote: '« Le poète est chose légère, ailée et sacrée, et il ne peut créer avant d\'être inspiré par un dieu, hors de lui, et de n\'avoir plus sa raison. » (534b)',
          enjeu: 'L\'éloge apparent cache une destitution : les poètes ne sont que les « interprètes des dieux », et les rhapsodes des « interprètes d\'interprètes » (535a).'
        },
        {
          num: 'Étape 3 · 535a–536d',
          title: 'La transe contagieuse sur l\'estrade… et le rire sur la recette !',
          place: 'La scène rhapsodique évoquée devant vingt mille spectateurs',
          summary: 'Socrate vérifie son hypothèse sur l\'expérience vécue d\'Ion : en déclamant Ulysse, Achille ou Hécube, Ion se sent transporté à Troie, ses yeux se remplissent de larmes, ses cheveux se dressent. Il confirme transmettre exactement les mêmes frissons à la foule. Mais soudain l\'aura mystique craque : Ion avoue surveiller froidement les spectateurs du haut de son estrade car, « si je les fais pleurer, c\'est moi qui rirai de l\'argent que je recevrai ; si je les fais rire, c\'est moi qui pleurerai l\'argent perdu » (535e). Socrate conclut pourtant que chaque poète est suspendu à une Muse particulière, et Ion à Homère.',
          quote: '« Si je les fais pleurer, c\'est moi qui rirai de l\'argent que je recevrai. » (535e)',
          enjeu: 'Démystification ironique : sous la transe sacrée coexistent la contagion irrationnelle et le calcul vénal du spectacle.'
        },
        {
          num: 'Étape 4 · 536d–540d',
          title: 'L\'examen des technai : quel est l\'objet propre du rhapsode ?',
          place: 'Enquête dialectique sur les métiers',
          summary: 'Ion résiste à l\'idée d\'être « fou » ou hors de sens : il soutient qu\'il parle très bien de tout ce dont traite Homère. Socrate lui applique alors le principe de spécificité des arts : chaque technè possède un domaine exclusif qui n\'appartient à aucune autre. Sur la course de chars (conseils de Nestor à Antiloque), c\'est le cocher qui juge ; sur le breuvage préparé par Hécamède, c\'est le médecin ; sur la ligne de pêche plombée (Iris), c\'est le pêcheur ; sur le vol de l\'aigle (Théoclymène), c\'est le devin. Dépouillé morceau par morceau, Ion ne possède plus aucun objet propre.',
          quote: '« Ce que nous savons par un art, nous ne le saurons pas par un autre art. » (537d)',
          enjeu: 'La création poétique touche à tous les sujets sans en maîtriser scientifiquement aucun : illusion d\'omniscience.'
        },
        {
          num: 'Étape 5 · 540d–541e',
          title: 'Le glissement absurde : Ion se prétend le meilleur général de Grèce',
          place: 'Comble comique de la réfutation',
          summary: 'Acculé, Ion prétend que le propre du rhapsode est de savoir ce qu\'il convient à un homme, une femme, un esclave ou un chef militaire de dire. Poussé dans ses retranchements par Socrate, il affirme que l\'art du rhapsode se confond avec l\'art du stratège (général d\'armée) ! Ion se proclame alors le meilleur général de toute la Grèce pour avoir appris Homère. Socrate ironise aussitôt : pourquoi Athènes, qui a pourtant embauché des généraux étrangers (Apollodore, Phanosthène, Héraclide), n\'a-t-elle jamais confié son armée à Ion ?',
          quote: '« L\'art du rhapsode et celui du stratège ne font-ils qu\'un ? — C\'est du moins mon avis. » (541a)',
          enjeu: 'Point culminant de la vanité : confondre la maîtrise des mots qui imitent un chef avec la compétence réelle de commander.'
        },
        {
          num: 'Étape 6 · 541e–542b',
          title: 'Protée et le dilemme final : injuste (adikos) ou divin (theios) ?',
          place: 'Conclusion ironique du dialogue',
          summary: 'Socrate compare Ion à Protée, le dieu marin insaisissable qui change sans cesse de forme pour échapper à la prise. Il l\'enferme dans une alternative sans issue : soit Ion possède vraiment une technè et refuse de la montrer (auquel cas il est un homme injuste, adikos), soit il parle d\'Homère par dispensation divine (theia moira) sans rien savoir. Flatté par le mot, Ion choisit aussitôt d\'être appelé « divin » — sans comprendre que Socrate vient de lui retirer définitivement tout statut de savant.',
          quote: '« Choisis donc lequel des deux noms tu préfères que nous te donnions : celui d\'homme injuste ou celui d\'homme divin ? » (542a)',
          enjeu: 'L\'ironie platonicienne triomphe : le créateur ou son interprète préfère le prestige flatteur du mystère sacré à l\'humilité exigeante du savoir.'
        }
      ],
      quickQuiz: [
        {
          type: 'mcq',
          prompt: 'Dans l\'Ion, sur quel fait initial Socrate fonde-t-il son diagnostic qu\'Ion n\'a pas de technè ?',
          options: ['Ion oublie les vers de l\'Iliade', 'Ion ne brille que sur Homère et s\'endort dès qu\'on parle d\'Hésiode ou d\'Archiloque', 'Ion refuse de participer aux Panathénées', 'Ion critique la poésie tragique'],
          answer: 1,
          explain: 'Une véritable technè porte sur un tout (532c) : ne savoir parler que d\'un seul poète trahit l\'absence d\'art rationnel.'
        },
        {
          type: 'mcq',
          prompt: 'Que prouve l\'exemple de Tynnichos de Chalcis (534d-e) ?',
          options: ['Qu\'il faut travailler vingt ans pour écrire un péan', 'Que le dieu peut faire chanter le plus beau poème au plus médiocre des poètes afin de prouver son origine divine', 'Que seul Homère est inspiré par Apollon', 'Que la musique est supérieure à la poésie'],
          answer: 1,
          explain: 'Tynnichos n\'a composé qu\'un unique chant admirable (« une trouvaille des Muses »), preuve que l\'œuvre belle appartient au dieu.'
        },
        {
          type: 'mcq',
          prompt: 'À quelle figure mythologique Socrate compare-t-il Ion à la fin du dialogue (541e) ?',
          options: ['Prométhée', 'Protée (qui change sans cesse de forme)', 'Orphée', 'Dédale'],
          answer: 1,
          explain: 'Comme Protée, Ion se dérobe sous mille visages (rhapsode, juge, stratège) pour éviter de définir un savoir inexistant.'
        },
        {
          type: 'mcq',
          prompt: 'Entre « homme injuste » et « homme divin », que choisit Ion en 542b ?',
          options: ['Homme injuste', 'Homme divin — flatté, sans voir l\'ironie qui lui retire toute science', 'Il quitte le dialogue sans répondre', 'Philosophe-roi'],
          answer: 1,
          explain: 'Ion préfère la flatterie du titre « divin » (theios) sans comprendre qu\'il renonce ainsi à toute technè.'
        }
      ]
    },

    // =========================================================================
    // 2. PLATON — LA RÉPUBLIQUE, LIVRE X (595a–608b)
    // =========================================================================
    {
      id: 'ws_rep',
      title: 'Platon — La République, livre X (595a–608b)',
      edition: 'Trad. Georges Leroux · GF-Flammarion (⚠️ 608c–621d HORS-PROGRAMME)',
      date: 'Vers 375 av. J.-C. (dialogue de la maturité)',
      color: '#0099E5',
      icon: '⚖️',
      pitch: 'Dernier livre de La République, mais seule la première partie (595a–608b) est au programme ! Socrate reprend la critique de la poésie mimétique engagée aux livres II–III, mais la fonde désormais sur la métaphysique des Idées et la psychologie de l\'âme divisée.',
      arc: 'Hommage attristé à Homère (« plus d\'égards à la vérité qu\'à un homme ») → Miroir tournant & Trois lits (3e rang) → Procès historique d\'Homère (législateur/éducateur ?) → Hiérarchie Usager / Fabricant / Imitateur → Illusions optiques & partie irrationnelle de l\'âme → Danger de la pitié tragique → Exil couronné & porte ouverte en prose (607d–608b).',
      characters: [
        { name: 'Socrate', role: 'Conducteur du dialogue : mène le procès ontologique, épistémologique et psychologique de la mimèsis poétique et picturale.' },
        { name: 'Glaucon', role: 'Frère de Platon et interlocuteur principal du livre X : suit avec vivacité les expériences de pensée (le miroir, les trois lits) et partage l\'amour d\'Homère.' },
        { name: 'Homère', role: '« Premier maître et guide de tous ces beaux poètes tragiques » (595c) : cible respectée mais détrônée au nom de la vérité et de la Cité.' }
      ],
      parts: [
        {
          num: 'Étape 1 · 595a–597e',
          title: 'De la tendresse pour Homère au miroir et aux trois lits',
          place: 'Ouverture ontologique du livre X',
          summary: 'Socrate se félicite d\'avoir exclu la poésie imitative de la Cité idéale, tout en avouant l\'amour respectueux qu\'il porte à Homère depuis l\'enfance — mais « on doit plus d\'égards à la vérité qu\'à un homme » (595c). Pour définir la mimèsis, il invente l\'expérience du miroir tournant : promener un miroir crée tout l\'univers en un instant, mais seulement en apparence (phainomena). Il établit alors les trois lits : l\'Idée unique créée par Dieu (phutourgos), le lit matériel fabriqué par le menuisier (dèmiourgos) qui regarde l\'Idée, et le lit peint par l\'imitateur (mimètès) qui ne copie que l\'apparence d\'un lit sous un angle particulier.',
          quote: '« Tel sera donc aussi le poète tragique, puisqu\'il est imitateur : il vient par nature au troisième rang après le roi et la vérité. » (597e)',
          enjeu: 'Déclassement radical : le créateur mimétique se situe au-dessous de l\'artisan manuel et ne produit que des simulacres (phantasmata).'
        },
        {
          num: 'Étape 2 · 598a–599b',
          title: 'Le trompe-l\'œil du peintre et l\'illusion d\'omniscience',
          place: 'Critique de la séduction superficielle',
          summary: 'Le peintre peut peindre un cordonnier ou un charpentier sans rien connaître à ces métiers ; de loin, il trompera les enfants et les sots qui croiront voir un véritable artisan. De la même manière, quiconque affirme qu\'un poète comme Homère connaît tous les arts, toutes les choses humaines et divines, s\'est laissé abuser par un prestidigitateur qui ne manipule que des images superficielles colorées par le mètre, le rythme et l\'harmonie.',
          quote: '« Si quelqu\'un est réellement capable de produire à la fois l\'objet à imiter et son simulacre, penses-tu qu\'il se consacrerait sérieusement à la fabrication des simulacres ? » (599a)',
          enjeu: 'Qui sait vraiment faire choisit la réalité (l\'action utile), non l\'ombre peinte : l\'imitation avoue par elle-même son impuissance.'
        },
        {
          num: 'Étape 3 · 599c–602b',
          title: 'Le tribunal historique d\'Homère et la triade Usager / Fabricant / Imitateur',
          place: 'Procès épistémologique',
          summary: 'Socrate interpelle directement Homère : s\'il était réellement savant en politique, guerre ou éducation, quelle cité a-t-il dotée de lois (comme Lycurgue à Sparte ou Solon à Athènes) ? Quelle guerre a-t-il remportée ? Quelle école de disciples a-t-il fondée (comme Pythagore) ? Aucune ! On l\'a même laissé errer pauvrement. Socrate formule alors une seconde hiérarchie, cognitive : 1) l\'Usager (le cavalier ou le flûtiste) détient la science (epistèmè) ; 2) le Fabricant (sellier, luthier) possède la croyance droite (pistis orthè) sous les directives de l\'usager ; 3) l\'Imitateur n\'a ni science ni opinion droite — il imite ce qui plaît à la foule ignorante.',
          quote: '« L\'imitateur n\'aura ni science ni opinion droite sur la beauté ou les défauts de ce qu\'il imite. » (602a)',
          enjeu: 'La mimèsis est un jeu (paidia) sans sérieux épistémique, gouverné par le goût fluctuant de la multitude.'
        },
        {
          num: 'Étape 4 · 602b–605c',
          title: 'Illusions optiques et alliance avec la partie irrationnelle de l\'âme',
          place: 'Tournant psychologique',
          summary: 'Un même bâton plongé dans l\'eau paraît brisé à l\'œil mais droit hors de l\'eau. La peinture en trompe-l\'œil (skiagraphia) exploite cette faiblesse perceptive ; seuls la mesure, le calcul et la pesée — instruments de la partie rationnelle de l\'âme (logistikon) — dissipent l\'illusion. L\'art imitatif s\'adresse donc à la partie inférieure et tumultueuse de l\'âme : « médiocre accouplée à médiocre, l\'imitation n\'engendre que du médiocre » (603b). De plus, le caractère sage et calme est monotone et difficile à imiter, tandis que le caractère irritable et instable offre un spectacle facile et prisé du théâtre.',
          quote: '« Médiocre accouplée à médiocre, l\'imitation n\'engendre que du médiocre. » (603b)',
          enjeu: 'L\'arcane esthétique du spectaculaire repose sur un biais structurel : la passion désordonnée est plus photogénique que la sagesse.'
        },
        {
          num: 'Étape 5 · 605c–607a',
          title: 'Le « plus grave chef d\'accusation » : la corruption des honnêtes gens',
          place: 'Critique morale et civique',
          summary: 'Même les hommes les meilleurs succombent au charme de la tragédie et de la comédie. Au spectacle d\'un héros qui se lamente sur scène, nous relâchons la garde rationnelle sous prétexte qu\'il s\'agit des malheurs d\'un autre ; nous jouissons de pleurer et applaudissons le poète qui nous bouleverse le plus. Or cette complaisance nourrit et renforce la partie plaintive de notre âme, rendant difficile la maîtrise de soi dans nos propres drames réels. Même mécanisme pour le rire bouffon de la comédie, qui transforme le spectateur en pitre dans la vie courante.',
          quote: '« Elle arrose et nourrit ces passions alors qu\'il faudrait les dessécher. » (606d)',
          enjeu: 'L\'art n\'est jamais un divertissement inoffensif : il configure durablement le régime intérieur (politeia) de l\'âme.'
        },
        {
          num: 'Étape 6 · 607a–608b',
          title: 'La « vieille querelle », les hymnes conservés et l\'appel à une défense en prose',
          place: 'Clôture du programme (⚠️ fin exacte en 608b)',
          summary: 'Socrate rappelle l\'« antique différend entre philosophie et poésie » (607b). Il exclut la Muse voluptueuse de la Cité, ne conservant que les hymnes aux dieux et les éloges des gens de bien, afin que règnent la loi et la raison plutôt que le plaisir et la peine. Pourtant, comme des amoureux qui s\'arrachent à une passion funeste, Socrate et Glaucon laissent la porte ouverte (607d) : si la poésie ou ses défenseurs démontrent « en prose » (sans mètre séducteur) qu\'elle est non seulement agréable mais utile aux États et à la vie humaine, ils la rappelleront avec joie !',
          quote: '« Il existe une vieille querelle entre la philosophie et la poésie […] Si ses défenseurs montrent en prose qu\'elle est utile aux États, nous l\'écouterons avec bienveillance. » (607b–d)',
          enjeu: 'Verdict exigeant mais ouvert : c\'est précisément à cette invitation platonicienne que répondra Aristote dans sa Poétique (réhabilitation par la catharsis et la connaissance).'
        }
      ],
      quickQuiz: [
        {
          type: 'mcq',
          prompt: 'Où s\'arrête STRICTEMENT le texte de La République X inscrit au programme CPGE 2026-2027 ?',
          options: ['En 621d (fin du mythe d\'Er)', 'En 608b (fin de la critique de la poésie — le mythe d\'Er est hors-programme !)', 'En 597e (après les trois lits)', 'En 614a'],
          answer: 1,
          explain: 'Piège n°1 du programme : la borne officielle est 595a–608b strictement.'
        },
        {
          type: 'mcq',
          prompt: 'Dans la triade cognitive (601c–602a), qui possède la véritable science (epistèmè) d\'une flûte ou d\'un mors ?',
          options: ['Le peintre qui les représente', 'Le fabricant (luthier / sellier)', 'L\'usager (flûtiste / cavalier)', 'Le poète tragique'],
          answer: 2,
          explain: 'L\'usager détient la science (epistèmè), le fabricant l\'opinion droite (pistis orthè), l\'imitateur aucune des deux.'
        },
        {
          type: 'mcq',
          prompt: 'Quel est le « plus grave chef d\'accusation » contre la poésie en 605c ?',
          options: ['Elle coûte trop cher à produire', 'Elle corrompt même les honnêtes gens en nourrissant la partie plaintive de l\'âme', 'Elle est trop difficile à mémoriser', 'Elle utilise trop de métaphores'],
          answer: 1,
          explain: 'Le plaisir pris aux larmes fictives affaiblit la maîtrise rationnelle face aux épreuves réelles.'
        },
        {
          type: 'mcq',
          prompt: 'Quels genres poétiques restent admis dans la Cité en 607a ?',
          options: ['Uniquement les comédies satiriques', 'Aucun sans exception', 'Les hymnes aux dieux et les éloges des gens de bien', 'Les épopées d\'Homère non censurées'],
          answer: 2,
          explain: 'Seuls les hymnes aux dieux et les éloges des hommes de bien demeurent — tout en laissant ouverte une apologie en prose (607d).'
        }
      ]
    },

    // =========================================================================
    // 3. ÉMILE ZOLA — L'ŒUVRE (1886) : LES 12 CHAPITRES COMPLETS
    // =========================================================================
    {
      id: 'ws_zola',
      title: 'Émile Zola — L\'Œuvre (1886) · Les 12 Chapitres',
      edition: '14e volume des Rougon-Macquart · Folio / GF',
      date: '1886 (action située de 1862 à 1876 environ)',
      color: '#FF9600',
      icon: '🎨',
      pitch: 'Roman autobiographique déguisé et fresque tragique de la création moderne au XIXe siècle. Zola y met en scène la révolution picturale impressionniste (inspirée de Cézanne et Manet) à travers la chute de Claude Lantier — « génie incomplet » rongé par son idéal absolu — face à la discipline laborieuse de son ami romancier Pierre Sandoz.',
      arc: 'Rencontre orageuse de Claude et Christine (Ch. 1) → La bande des jeunes artistes & la genèse de Plein air (Ch. 2–4) → Le scandale du Salon des Refusés (Ch. 5) → L\'idylle à Bennecourt & la naissance de Jacques (Ch. 6) → Retour à Paris, trois refus au Salon & montée du rival Fagerolles (Ch. 7–8) → Paralysie, mort de Jacques, L\'Enfant mort reçu par charité (Ch. 9–10) → La grande toile de la Cité, rivalité avec la Femme peinte, suicide de Claude (Ch. 11) → Enterrement à Saint-Ouen : « Allons travailler » (Ch. 12).',
      characters: [
        { name: 'Claude Lantier', role: 'Peintre novateur génial mais « fêlé » (hérédité des Rougon-Macquart) : veut enfanter la vie entière sur sa toile, lutte contre l\'Ange et finit par se pendre devant son tableau inachevé.' },
        { name: 'Christine Hallegrain', role: 'Jeune orpheline devenue modèle, amante puis épouse de Claude : aime l\'homme de chair, lutte désespérément contre sa rivale — la Peinture — qui dévore son foyer et son enfant.' },
        { name: 'Pierre Sandoz', role: 'Romancier naturaliste, double littéraire de Zola et ami d\'enfance de Claude (Plassans) : incarne la méthode, la persévérance et le travail lucide (« Allons travailler »), malgré ses propres doutes.' },
        { name: 'Henri Fagerolles', role: 'Ancien disciple habile de Claude : vole son style « plein air », l\'édulcore pour plaire aux bourgeois et triomphe au Salon grâce au marchand spéculateur Naudet.' },
        { name: 'Bongrand', role: 'Vieux maître consacré (membre de l\'Institut), auteur de la célèbre Noce au village : lucide, bienveillant, il comprend le génie de Claude mais confesse sa propre terreur du déclin.' },
        { name: 'Louis Dubuche', role: 'Ami d\'enfance architecte : sacrifie son idéal artistique pour un riche mariage bourgeois désastreux et sombre dans la médiocrité.' },
        { name: 'Mahoudeau & Gagnière', role: 'Membres de la bande : Mahoudeau (sculpteur dont la Baigneuse de terre s\'effondre en pleine nuit), Gagnière (paysagiste obsédé par la musique de Wagner).' },
        { name: 'Jory & Sandoz-cercles / Naudet vs Malgras', role: 'Jory (journaliste opportuniste qui trahit Claude), Naudet (spéculateur capitaliste qui cote les tableaux comme des actions) opposé au père Malgras (vieux marchand amateur de vrai talent).' }
      ],
      parts: [
        {
          num: 'Chapitre I',
          title: 'La nuit d\'orage sur le quai de Bourbon : rencontre de Claude et Christine',
          place: 'Paris, île Saint-Louis, juillet 1862',
          summary: 'Par une nuit d\'orage torrentiel, Claude Lantier rentre à son atelier du quai de Bourbon et recueille une jeune provinciale perdue, Christine Hallegrain, dont le train a déraillé. Elle dort dans son lit tandis qu\'il la regarde s\'endormir, saisi par la grâce de sa tête et de sa gorge. Le lendemain matin, pendant qu\'elle dort encore, il esquisse fébrilement sa tête pour débloquer son grand tableau. À son réveil, pudeur, malaise et fascination se mêlent ; Claude lâche une phrase terrible sur sa passion exclusive pour la peinture.',
          quote: '« Moi, quand il s\'agit de cette sacrée peinture, j\'égorgerais père et mère. »',
          enjeu: 'Dès l\'ouverture, la femme réelle est saisie par l\'œil du peintre comme matière à tableau : la rivalité entre Vie et Art est scellée.'
        },
        {
          num: 'Chapitre II',
          title: 'Les souvenirs de Plassans et l\'atelier : Sandoz, Dubuche et la pose',
          place: 'Atelier du quai de Bourbon',
          summary: 'On découvre les trois amis d\'enfance de Plassans : Claude (peintre), Pierre Sandoz (romancier employé à la mairie) et Louis Dubuche (architecte). Sandoz évoque leur jeunesse heureuse en Provence et expose son vaste projet de cycle romanesque fondé sur la science (l\'hérédité). Christine revient visiter Claude ; peu à peu, l\'attachement naît entre ces deux solitaires et elle accepte de revenir poser pour lui.',
          quote: '« Ah ! la nature ! ah ! la vie ! »',
          enjeu: 'Opposition fondatrice des tempéraments créateurs : l\'enthousiasme fiévreux de Claude, la construction patiente de Sandoz, le pragmatisme anxieux de Dubuche.'
        },
        {
          num: 'Chapitre III',
          title: 'Les jeudis chez Sandoz et la bande des jeunes révolutionnaires',
          place: 'Chez Sandoz, rue d\'Enfer, puis café Baudequin',
          summary: 'Zola présente toute la bande d\'artistes bohèmes qui se réunit le jeudi chez Sandoz et au café Baudequin : Mahoudeau (sculpteur), Gagnière (paysagiste), Jory (journaliste), Fagerolles (élève brillant des Beaux-Arts qui vient piller les idées de Claude) et le vieux maître Bongrand. Les débats esthétiques s\'enflamment contre l\'académisme du Salon. Claude proclame son rêve démiurgique de peindre toute la vie moderne sur les murs de Paris.',
          quote: '« Faire des hommes, la seule façon d\'être Dieu ! »',
          enjeu: 'Le collectif comme creuset effervescent de la création — mais déjà Fagerolles observe en silence pour capter et exploiter les trouvailles de Claude.'
        },
        {
          num: 'Chapitre IV',
          title: 'L\'enfantement douloureux de « Plein air » et le don de Christine',
          place: 'Atelier du quai de Bourbon',
          summary: 'Claude travaille avec acharnement à son grand tableau destiné au Salon, Plein air (une femme nue couchée sur l\'herbe près d\'un homme en veston de velours). L\'exécution le torture : il détruit et recommence sans cesse la figure centrale, incapable de fixer la chair vivante. Bouleversée par son désespoir, Christine surmonte sa pudeur et se déshabille pour poser nue devant lui. Claude peint alors un morceau d\'une puissance prodigieuse — puis, épuisé, tombe enfin dans les bras de Christine : ils deviennent amants.',
          quote: '« Il voulait la vie, et la vie fuyait sous ses doigts. »',
          enjeu: 'L\'amour et la création fusionnent un instant dans le sacrifice pudique de Christine, mais l\'œuvre exige déjà le corps entier de l\'aimée.'
        },
        {
          num: 'Chapitre V',
          title: 'Le vernissage catastrophique du Salon des Refusés (1863)',
          place: 'Palais de l\'Industrie, Paris',
          summary: 'Le jury officiel rejette Plein air, mais l\'Empereur ouvre le Salon des Refusés. Claude, plein d\'espoir, y expose sa toile. C\'est un désastre public : une foule bourgeoise hilare s\'amasse devant le tableau, riant aux éclats devant cette nudité en lumière bleue. Les amis se dérobent ou gênent Claude ; seul Bongrand devine la force géniale de la peinture. Le soir même, la bande se disperse amèrement, et Christine console un Claude brisé.',
          quote: '« C\'était un rire qui montait, gagnait la foule, finissait par emporter toute la salle. »',
          enjeu: 'L\'épreuve cruelle de la réception sociale : le créateur d\'avant-garde se heurte au conformisme du public et des institutions (écho au scandale de Manet).'
        },
        {
          num: 'Chapitre VI',
          title: 'La parenthèse heureuse de Bennecourt et le retour du démon pictural',
          place: 'Bennecourt (bords de Seine), 4 ans d\'exil rural',
          summary: 'Claude et Christine fuient Paris pour vivre pauvrement mais passionnément à Bennecourt, au bord de la Seine. Ils ont un fils, Jacques. Pendant deux ans, Claude renonce presque à peindre et connaît un bonheur charnel simple. Mais peu à peu, la hantise de l\'art revient le ronger : il recommence à peindre les paysages de la Seine, se désintéresse de Christine et de l\'enfant, jusqu\'à ce qu\'une visite de Sandoz réveille son besoin brûlant de retourner conquérir Paris.',
          quote: '« La peinture reprenait son homme, jalouse et impitoyable. »',
          enjeu: 'Le bonheur domestique ne suffit pas à éteindre la vocation : l\'arcane créateur agit comme une passion tyrannique qui exclut le repos.'
        },
        {
          num: 'Chapitre VII',
          title: 'Retour à Paris, misère, échecs répétés et l\'ombre de la spéculation',
          place: 'Paris (rue de Douai, atelier Mahoudeau, dîner chez Sandoz)',
          summary: 'De retour à Paris, Claude enchaîne trois refus consécutifs au Salon. La misère s\'installe rue de Douai ; l\'enfant Jacques est négligé et grandit la tête trop lourde. Pendant ce temps, le marché de l\'art bascule dans le capitalisme : le marchand spéculateur Naudet lance Fagerolles, qui a adroitement adouci la technique « plein air » de Claude pour séduire la haute société. Chez Mahoudeau, la statue géante de terre humide s\'effondre tragiquement la nuit. Bongrand avoue à Claude et Sandoz le tourment secret de la gloire.',
          quote: 'Bongrand : « La joie n\'était pas d\'être arrivé là-haut, mais de monter. »',
          enjeu: 'Anatomie sociologique du champ artistique : le faussaire habile (Fagerolles + Naudet) triomphe tandis que le vrai créateur s\'enlise.'
        },
        {
          num: 'Chapitre VIII',
          title: 'L\'obsession de l\'Île de la Cité et la « paralysie de la volonté »',
          place: 'Quais de la Seine & atelier de la rue Tourlaque',
          summary: 'Claude conçoit le projet monumental qui doit le sacrer : une vue immense de l\'Île de la Cité, avec des débardeurs au premier plan et une grande barque où trônerait une femme nue symbolique. Il accumule études, croquis et esquisses brillantes — mais dès qu\'il attaque la grande toile définitive, son geste se fige, il gratte, surcharge, détruit tout. Zola décrit cette impuissance comme une « véritable paralysie de la volonté ». Fagerolles, désormais riche et célèbre, visite l\'atelier avec une pitié humiliante.',
          quote: '« Une véritable paralysie de la volonté. »',
          enjeu: 'Le drame de l\'atelier : le fossé infranchissable entre la clarté de la vision intérieure (l\'esquisse) et l\'accomplissement monumental.'
        },
        {
          num: 'Chapitre IX',
          title: 'La lutte contre l\'Ange, le mariage tardif et la mort du petit Jacques',
          place: 'Rue Tourlaque (Montmartre)',
          summary: 'Pour régulariser leur situation, Claude épouse enfin Christine, mais la cohabitation devient infernale : il impose à sa femme des poses glacées interminables pour peindre la grande Femme nue de sa Cité, jalousée par Christine comme une maîtresse vivante. Claude hurle sa folie (« Il faut avoir du génie ou en crever ! »). Sandoz confie lui-même que « le travail a pris mon existence ». Négligé dans le froid de l\'atelier, le petit Jacques meurt brusquement. Horreur suprême : après un sanglot, Claude saisit ses pinceaux pour peindre le cadavre de son propre fils !',
          quote: '« Toujours en bataille avec le réel, et toujours vaincu, la lutte contre l\'Ange ! » / « Il faut avoir du génie ou en crever ! »',
          enjeu: 'Monstruosité esthétique : l\'art cannibale transforme même la mort de son enfant en sujet pictural.'
        },
        {
          num: 'Chapitre X',
          title: '« L\'Enfant mort » au Salon par charité et la spoliation par les imitateurs',
          place: 'Salon officiel (Palais de l\'Industrie)',
          summary: 'Par une « charité » écrasante, Fagerolles (membre du jury !) use de son droit de repêchage pour faire accrocher le petit tableau de L\'Enfant mort tout en haut d\'une salle sombre du Salon, tandis que son propre grand tableau mondain — pillé directement dans les idées de Claude — récolte la médaille d\'honneur. Au Salon, Sandoz montre à Claude que toute la nouvelle génération peint désormais dans sa lumière claire : Claude est le maître pillé de tous, mais cela ne le console nullement.',
          quote: '« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? »',
          enjeu: 'Tragédie du précurseur : fertiliser son époque ne console pas le créateur qui échoue à accoucher de son propre chef-d\'œuvre.'
        },
        {
          num: 'Chapitre XI',
          title: 'La nuit de folie mystique, le combat de Christine et le suicide devant la toile',
          place: 'Atelier de la rue Tourlaque, novembre',
          summary: 'Claude bascule dans le délire symboliste : sur sa grande toile de la Cité, il couvre le ventre et les cuisses de la Femme nue de dorures et de pierreries irréelles, comme une idole monstrueuse. Par une nuit glaciale, Christine vient l\'arracher à la toile : dans une scène d\'une intensité déchirante, elle l\'oblige à avouer que la peinture n\'est que mensonge et le reconquiert charnellement un instant. Mais dès qu\'elle s\'endort, Claude retourne vers sa toile, contemple son échec irrémédiable dans la lumière blafarde de l\'aube, et se pend devant l\'idole inachevée.',
          quote: '« Elle le tenait, la gueuse, elle le tuait ! »',
          enjeu: 'L\'œuvre rêvée (la Femme peinte, idole impossible) triomphe mortellement de la vie réelle (Christine) et détruit son propre créateur.'
        },
        {
          num: 'Chapitre XII',
          title: 'L\'enterrement au cimetière de Saint-Ouen : le bilan lucide et « Allons travailler »',
          place: 'Cimetière de Saint-Ouen (banlieue nord de Paris)',
          summary: 'Sous un ciel gris d\'hiver, presque personne ne suit le corbillard pauvre de Claude : seuls Sandoz, Bongrand et quelques rares fidèles sont présents (les anciens amis sont absents, Christine gît malade). Les trains passent en sifflant derrière les murs du cimetière. Sandoz médite douloureusement sur l\'échec de sa génération romantique, sur le doute qui le ronge lui-même et sur la fêlure tragique de Claude. Puis, refusant le désespoir, il se tourne vers Bongrand et prononce la clausule célèbre du roman.',
          quote: '« Allons travailler. »',
          enjeu: 'Réponse éthique finale de Zola : face au néant et aux mirages du génie absolu, seule la discipline quotidienne du travail sauve l\'artiste et le relie à la vie.'
        }
      ],
      quickQuiz: [
        {
          type: 'mcq',
          prompt: 'Quel tableau Claude expose-t-il au Salon des Refusés au chapitre V ?',
          options: ['L\'Île de la Cité', 'Plein air (inspiré du Déjeuner sur l\'herbe de Manet)', 'L\'Enfant mort', 'La Noce au village'],
          answer: 1,
          explain: 'Plein air provoque le scandale hilare du Salon des Refusés (chap. V), écho direct à Manet en 1863.'
        },
        {
          type: 'mcq',
          prompt: 'Quel personnage pille les innovations de Claude pour triompher au Salon grâce au marchand Naudet ?',
          options: ['Bongrand', 'Henri Fagerolles', 'Louis Dubuche', 'Gagnière'],
          answer: 1,
          explain: 'Fagerolles édulcore le style de Claude pour plaire aux bourgeois et obtient la médaille grâce à Naudet.'
        },
        {
          type: 'mcq',
          prompt: 'Quel geste glaçant Claude accomplit-il au chapitre IX à la mort de son fils Jacques ?',
          options: ['Il détruit tous ses pinceaux pour toujours', 'Il peint aussitôt le cadavre de son enfant (L\'Enfant mort)', 'Il quitte la France pour l\'Italie', 'Il offre sa toile à Fagerolles'],
          answer: 1,
          explain: 'L\'obsession picturale l\'emporte même sur le deuil paternel : il peint L\'Enfant mort.'
        },
        {
          type: 'mcq',
          prompt: 'Qui accompagne principalement Claude au cimetière de Saint-Ouen au chapitre XII et prononce « Allons travailler » ?',
          options: ['Christine et Fagerolles', 'Pierre Sandoz (aux côtés de Bongrand)', 'Dubuche et Jory', 'Le père Malgras seul'],
          answer: 1,
          explain: 'Pierre Sandoz (double de Zola), accompagné du vieux maître Bongrand, clôt le roman par « Allons travailler ».'
        },
        {
          type: 'mcq',
          prompt: 'Comment s\'appelle le village des bords de Seine où Claude et Christine connaissent une parenthèse heureuse au chapitre VI ?',
          options: ['Plassans', 'Bennecourt', 'Giverny', 'Argenteuil'],
          answer: 1,
          explain: 'Bennecourt est le lieu de leur idylle rurale et de la naissance de Jacques (chap. VI).'
        }
      ]
    },

    // =========================================================================
    // 4. VIRGINIA WOOLF — UN LIEU À SOI (1929) : LES 6 CHAPITRES COMPLETS
    // =========================================================================
    {
      id: 'ws_woolf',
      title: 'Virginia Woolf — Un lieu à soi (1929) · Les 6 Chapitres',
      edition: 'Trad. Marie Darrieussecq · Folio (⚠️ Ne pas dire « Une chambre à soi »)',
      date: '1929 (issu de deux conférences à Newnham et Girton en oct. 1928)',
      color: '#CE82FF',
      icon: '🔑',
      pitch: 'Essai-fiction brillant, ironique et profondément novateur né de deux conférences sur « les femmes et la fiction ». Par une promenade vive à travers Oxbridge, le British Museum et l\'histoire littéraire anglaise, Woolf dévoile les conditions matérielles, sociales et mentales indispensables à la création.',
      arc: 'Oxbridge vs Fernham : pelouse interdite & dîner frugal (Ch. 1) → British Museum, colère du Pr Von X & rente de 500 £ (Ch. 2) → L\'évêque & le mythe tragique de Judith Shakespeare (Ch. 3) → Généalogie des écrivaines : Behn, Austen, Brontë, Eliot (Ch. 4) → Mary Carmichael & « Chloé aimait Olivia » (Ch. 5) → Le taxi, l\'esprit androgyne de Coleridge & l\'appel final (Ch. 6).',
      characters: [
        { name: 'La narratrice (Mary Beton / Seton / Carmichael)', role: '« Appelez-moi Mary Beton, Mary Seton, Mary Carmichael » : un « je » fictionnel, pluriel et ironique qui incarne l\'expérience commune des femmes plutôt que le seul ego de Virginia Woolf.' },
        { name: 'Judith Shakespeare (fiction)', role: 'Sœur imaginaire aussi géniale que William Shakespeare : privée d\'école, chassée du théâtre londonien, morte anonyme à un carrefour — preuve que le génie ne survit pas sans liberté.' },
        { name: 'Le Professeur Von X', role: 'Auteur imaginaire de L\'Infériorité mentale, morale et physique du sexe féminin : sa rage trahit son besoin psychologique d\'un « miroir grossissant ».' },
        { name: 'Aphra Behn (1640–1689)', role: 'Tournant historique majeur : première femme anglaise à gagner sa vie par sa plume (« Toutes les femmes devraient laisser tomber des fleurs sur la tombe d\'Aphra Behn »).' },
        { name: 'Jane Austen & Charlotte Brontë', role: 'Deux pôles esthétiques : Austen écrit sans rancœur dans le salon commun (esprit intact comme Shakespeare) ; Brontë possède plus de génie mais la colère tord sa phrase (Jane Eyre).' },
        { name: 'Mary Carmichael (fictive)', role: 'Romancière contemporaine inventée par Woolf, auteure de L\'Aventure de la vie : écrit la phrase révolutionnaire « Chloé aimait Olivia ».' }
      ],
      parts: [
        {
          num: 'Chapitre I',
          title: 'Oxbridge et Fernham : la pelouse, le chat sans queue et les deux repas',
          place: 'Université fictive d\'« Oxbridge » & collège féminin de « Fernham »',
          summary: 'Chargée de parler des « femmes et la fiction », la narratrice pose d\'emblée sa thèse : « pour écrire de la fiction, une femme doit avoir de l\'argent et un lieu à soi ». Elle met en scène sa pensée par le récit d\'une journée à Oxbridge : chassée d\'une pelouse par un bedeau (ce qui fait fuir son « petit poisson d\'idée »), puis refoulée à la porte de la bibliothèque faute d\'être accompagnée d\'un Fellow. Après un déjeuner masculin somptueux (où passe un mystérieux chat sans queue, image d\'un manque), elle partage le dîner austère du collège féminin de Fernham (bœuf sec et pruneaux). La pauvreté historique des mères explique la pauvreté des collèges de leurs filles.',
          quote: '« On ne peut bien penser, bien aimer, bien dormir, si l\'on n\'a pas bien dîné. »',
          enjeu: 'L\'esprit créateur n\'est pas un pur souffle éthéré : il dépend du corps, du temps libre et d\'une richesse matérielle accumulée.'
        },
        {
          num: 'Chapitre II',
          title: 'Le British Museum, la colère du Pr Von X et le miracle des 500 livres',
          place: 'Salle de lecture du British Museum, Londres',
          summary: 'Cherchant la vérité scientifique sur la pauvreté des femmes au British Museum, la narratrice découvre avec stupéfaction des rayonnages entiers de livres écrits par des hommes sur les femmes — pleins de colère ! Elle caricature le Professeur Von X et perce son secret psychologique : depuis des siècles, les femmes servent de « miroirs grossissants » qui renvoient à l\'homme une image de lui-même deux fois plus grande que nature. Puis elle révèle la source de sa propre liberté : les 500 £ de rente léguées par sa tante Mary Beton, plus libératrices concrètement que le droit de vote, car l\'argent dissipe la peur et l\'amertume.',
          quote: '« Les femmes ont servi pendant tous ces siècles de miroirs possédant le pouvoir magique et délicieux de refléter l\'homme à deux fois sa taille naturelle. »',
          enjeu: 'L\'indépendance financière n\'achète pas seulement un bureau : elle purifie le regard de la peur et de la haine.'
        },
        {
          num: 'Chapitre III',
          title: 'Le rayon vide de l\'Histoire et la tragédie de Judith Shakespeare',
          place: 'Bibliothèque personnelle · Angleterre élisabéthaine',
          summary: 'À la lecture de l\'historien Trevelyan, Woolf relève un paradoxe saisissant : dans la littérature élisabéthaine, les femmes règnent en héroïnes sublimes (Cléopâtre, Lady Macbeth), mais dans l\'histoire réelle elles sont battues, mariées de force et absentes des archives. Pour répondre à un évêque affirmant qu\'aucune femme n\'aurait pu avoir le génie de Shakespeare, elle invente Judith Shakespeare : même génie, mais privée d\'école, chassée du théâtre londonien, morte suicidée une nuit d\'hiver et enterrée à un carrefour d\'autobus. L\'oppression interdit l\'« esprit incandescent » indispensable au chef-d\'œuvre.',
          quote: '« J\'oserais deviner qu\'Anonyme, qui a écrit tant de poèmes sans les signer, était souvent une femme. »',
          enjeu: 'Réfutation magistrale du génie inné solitaire : sans instruction ni espace libre, le talent meurt avant de s\'écrire.'
        },
        {
          num: 'Chapitre IV',
          title: 'Histoire des femmes écrivains : d\'Aphra Behn à Jane Austen et Charlotte Brontë',
          place: 'XVIIe, XVIIIe et XIXe siècles anglais',
          summary: 'Woolf retrace la longue conquête de la plume par les femmes : les aristocrates isolées du XVIIe s. (Lady Winchilsea, Margaret Cavendish), puis le tournant capital d\'Aphra Behn, première professionnelle gagnant sa vie en écrivant — acte plus décisif que bien des batailles. Au XIXe s., les femmes choisissent le roman parce qu\'il s\'accommode mieux des interruptions du salon commun. Woolf oppose deux génies : Jane Austen, qui cachait ses feuillets sous un buvard sans jamais laisser la rancœur altérer son art (esprit pur comme Shakespeare), et Charlotte Brontë, dont la colère légitime crée des « soubresauts » dans Jane Eyre.',
          quote: '« Les chefs-d\'œuvre ne naissent pas seuls et solitaires ; ils sont le résultat de longues années de pensée en commun. »',
          enjeu: 'La création exige une lignée (on « pense à travers nos mères ») et la liberté d\'inventer sa propre phrase plutôt que de copier la phrase masculine.'
        },
        {
          num: 'Chapitre V',
          title: 'Mary Carmichael : « Chloé aimait Olivia » et l\'exploration de l\'inconnu',
          place: 'Littérature contemporaine (années 1920)',
          summary: 'La narratrice ouvre le premier roman d\'une jeune auteure fictive contemporaine, Mary Carmichael (L\'Aventure de la vie). Malgré une écriture encore saccadée — elle « brise la phrase » et « brise la séquence » pour échapper aux moules hérités —, Mary ose une phrase inouïe : « Chloé aimait Olivia. Elles partageaient un laboratoire… ». Pour la première fois, les femmes existent en relation amicale et professionnelle entre elles, et non plus seulement en fonction des hommes ! Woolf l\'invite à descendre avec sa lampe dans la caverne sombre des existences féminines jamais encore écrites.',
          quote: '« Chloé aimait Olivia. […] Toutes ces existences infiniment obscures restent à enregistrer. »',
          enjeu: 'Créer, c\'est aussi renouveler les formes et élargir le champ du représentable : l\'émancipation transforme la littérature elle-même.'
        },
        {
          num: 'Chapitre VI',
          title: 'Le couple dans le taxi, l\'esprit androgyne et la résurrection de Judith',
          place: 'Fenêtre sur Londres · Retour face aux étudiantes',
          summary: 'En regardant depuis sa fenêtre un jeune homme et une jeune femme monter ensemble dans un taxi, la narratrice ressent un apaisement profond. Reprenant une formule de Coleridge, elle définit le sommet de la création : l\'« esprit androgyne », où les facultés masculine et féminine collaborent sans guerre ni crispation identitaire (« il est fatal pour quiconque écrit de penser à son sexe »). Enfin, Woolf tombe le masque de Mary Beton et s\'adresse directement aux étudiantes : en travaillant pour conquérir leurs 500 £ et leur chambre à soi, elles permettront à la sœur de Shakespeare de reprendre chair.',
          quote: '« Il est fatal pour quiconque écrit de penser à son sexe. […] Un grand esprit est androgyne. »',
          enjeu: 'Synthèse suprême : les conditions matérielles (féminisme concret) servent à atteindre l\'universalité libre et impersonnelle de l\'œuvre.'
        }
      ],
      quickQuiz: [
        {
          type: 'mcq',
          prompt: 'Quel est le titre EXACT au programme CPGE 2026-2027 (traduction Marie Darrieussecq) ?',
          options: ['Une chambre à soi', 'Un lieu à soi', 'La Chambre de Judith', 'Les Femmes et la Fiction'],
          answer: 1,
          explain: 'Le programme officiel prescrit la traduction de Marie Darrieussecq : Un lieu à soi.'
        },
        {
          type: 'mcq',
          prompt: 'Pourquoi Virginia Woolf affirme-t-elle que toutes les femmes devraient fleurir la tombe d\'Aphra Behn (Chap. IV) ?',
          options: ['Parce qu\'elle a fondé le collège de Fernham', 'Parce qu\'elle fut la première femme anglaise à gagner sa vie en écrivant', 'Parce qu\'elle était la sœur réelle de Shakespeare', 'Parce qu\'elle a inventé le concept d\'esprit androgyne'],
          answer: 1,
          explain: 'Aphra Behn (XVIIe s.) ouvre la voie de la professionnalisation littéraire des femmes.'
        },
        {
          type: 'mcq',
          prompt: 'Quelle différence esthétique Woolf trace-t-elle entre Jane Austen et Charlotte Brontë au chapitre IV ?',
          options: ['Austen a écrit avec colère tandis que Brontë est toujours sereine', 'Austen écrit sans ressentiment malgré le salon commun, tandis que la colère légitime de Brontë déforme parfois son écriture', 'Aucune : elles ont exactement la même esthétique', 'Brontë est un personnage fictif'],
          answer: 1,
          explain: 'Austen atteint une transparence proche de Shakespeare, alors que la rage de Brontë crée des « soubresauts » dans Jane Eyre.'
        },
        {
          type: 'mcq',
          prompt: 'Quelle scène urbaine londonienne inspire à Woolf la réflexion sur l\'« esprit androgyne » (Coleridge) au chapitre VI ?',
          options: ['Un débat au Parlement', 'Un jeune homme et une jeune femme montant ensemble dans un taxi', 'Un concert à Hyde Park', 'Une manifestation devant le British Museum'],
          answer: 1,
          explain: 'Le couple entrant ensemble dans le taxi dissipe la tension de la guerre des sexes et figure la fécondité androgyne.'
        },
        {
          type: 'mcq',
          prompt: 'Quelle phrase du roman fictif de Mary Carmichael symbolise au chapitre V l\'ouverture d\'un territoire inédit ?',
          options: ['« Allons travailler »', '« Chloé aimait Olivia »', '« Anonyme était une femme »', '« Il est fatal de penser à son sexe »'],
          answer: 1,
          explain: '« Chloé aimait Olivia » (partageant un laboratoire) brise la tradition où les femmes n\'existaient que par rapport aux hommes.'
        }
      ]
    }
  ];
});
