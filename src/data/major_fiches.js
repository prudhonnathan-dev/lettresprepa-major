// LettresPrépa Major — Fiches Major CPGE, 48 Flashcards Citations & Notions,
// Guide Officiel du Décompte, Tableau des 6 Concours, Lexique 30 Concepts, Top 20 Pièges & 6 Ligues.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MAJOR_FICHES = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    // -------------------------------------------------------------------------
    // 1. 48 FLASHCARDS INTERACTIVES (CITATIONS, PERSONNAGES, NOTIONS, MÉTHODE)
    // -------------------------------------------------------------------------
    flashcards: [
      // Platon — Ion (10 cartes)
      { id: 'fc1', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 532c — Quel est le diagnostic initial de Socrate face à Ion ?', back: '« Tu es incapable de parler d\'Homère par art (technè) et par science (epistèmè). » — Preuve : un savoir porte sur un tout ; Ion s\'endort dès qu\'on parle d\'Hésiode ou d\'Archiloque.' },
      { id: 'fc2', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 533d-e — Que symbolise la pierre d\'Héraclée (ou de Magnésie) ?', back: 'L\'aimant ! La Muse communique une puissance divine (theia dunamis) au poète, qui la transmet au rhapsode puis au spectateur : une « chaîne d\'inspirés » suspendue au dieu.' },
      { id: 'fc3', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 534b — Complète et commente : « Le poète est chose… »', back: '« …légère, ailée et sacrée, et il ne peut créer avant d\'être inspiré par un dieu, hors de lui, et de n\'avoir plus sa raison. » — Éloge ambigu : grandeur sacrée au prix de la dépossession intellectuelle.' },
      { id: 'fc4', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 534d-e — Qui est Tynnichos de Chalcis et que prouve son exemple ?', back: 'Un poète médiocre qui n\'a écrit qu\'un seul chant admirable (un péan). Preuve pour Socrate que le dieu utilise le plus faible humain afin de montrer que les beaux poèmes sont divins, non humains.' },
      { id: 'fc5', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 535a — Quelle formule définit exactement le statut du rhapsode ?', back: '« Interprètes d\'interprètes » (hermèneis hermèneôn) : les poètes sont les interprètes des dieux, et les rhapsodes sont les interprètes des poètes.' },
      { id: 'fc6', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 535e — Quel aveu matérialiste brise l\'image purement sacrée de la transe d\'Ion ?', back: 'Du haut de son estrade, Ion guette les larmes du public : « Si je les fais pleurer, je rirai, moi, de la recette que je ferai. » — Coexistence ironique de la possession et du calcul financier.' },
      { id: 'fc7', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 537a–539d — Comment Socrate démontre-t-il que le rhapsode n\'a aucun objet propre ?', back: 'Chaque art a un objet unique : la course de chars relève du cocher (Nestor), le breuvage du médecin (Hécamède), la ligne de pêche du pêcheur (Iris), le présage du devin (Théoclymène).' },
      { id: 'fc8', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Ion, 541a–542b — Quel rôle absurde Ion revendique-t-il et quelle est l\'alternative finale ?', back: 'Ion se dit le meilleur général de Grèce grâce à Homère ! Socrate le compare à Protée et l\'enferme dans un choix : homme injuste (adikos) qui cache son art, ou « homme divin » qui parle sans rien comprendre.' },
      { id: 'fc9', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Piège terminologique : le mot « enthousiasme » (enthousiasmos) figure-t-il dans l\'Ion ?', back: 'NON ! Platon emploie l\'adjectif entheos (« qui a le dieu en soi ») et le verbe enthousiazein, jamais le substantif enthousiasmos.' },
      { id: 'fc10', tag: 'Platon · Ion', color: '#1CB0F6', front: 'Qu\'est-ce que la theia moira (534c, 542a) ?', back: 'La « dispensation divine » ou part accordée par le dieu : un don gratuit qui échappe à la méthode humaine (technè) et au mérite technique.' },

      // Platon — République X (10 cartes)
      { id: 'fc11', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 595a–608b — Quelle est la borne exacte du programme et le piège à éviter ?', back: 'Le programme s\'arrête STRICTEMENT en 608b (fin de la critique de la poésie). La preuve de l\'immortalité de l\'âme et le mythe d\'Er (608c–621d) sont HORS-PROGRAMME !' },
      { id: 'fc12', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 595c — Quelle formule résume le dilemme de Socrate face à Homère ?', back: '« On doit plus d\'égards à la vérité qu\'à un homme. » — Malgré sa tendresse d\'enfance pour Homère, Socrate fait passer la vérité avant l\'admiration.' },
      { id: 'fc13', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 596d-e — Que démontre l\'expérience de pensée du miroir ?', back: 'En promenant un miroir, n\'importe qui « crée » vite tout l\'univers — mais seulement « des objets apparents, sans aucune réalité » (phainomena). Le peintre fait de même.' },
      { id: 'fc14', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 597b-e — Quels sont les 3 lits et leurs 3 auteurs en grec ?', back: '1. L\'Idée du lit → le Dieu (phutourgos, créateur naturel). 2. Le lit en bois → le menuisier (dèmiourgos, ouvrier). 3. Le lit peint → le peintre/poète (mimètès, imitateur au 3e rang).' },
      { id: 'fc15', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 597e — À quel rang se situe le poète tragique par rapport à la vérité ?', back: '« De trois rangs après le roi et la vérité » (au troisième rang à partir de la nature) : son produit est une copie d\'apparence (phantasma).' },
      { id: 'fc16', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 599c–600e — Quel test historique Socrate applique-t-il à Homère ?', back: 'Si Homère savait vraiment légiférer, commander ou éduquer, quelle cité a-t-il réformée (comme Solon ou Lycurgue) ? Quelle guerre a-t-il gagnée ? Aucune !' },
      { id: 'fc17', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 601c–602b — Quelle est la hiérarchie cognitive entre usager, fabricant et imitateur ?', back: 'Usager (cavalier/flûtiste) = science (epistèmè) ; Fabricant (sellier/luthier) = opinion droite (pistis orthè) ; Imitateur (peintre/poète) = ni science ni opinion droite.' },
      { id: 'fc18', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 602c–603b — Comment le remède contre les illusions optiques éclaire-t-il l\'âme ?', back: 'La mesure, le calcul et la pesée relèvent de la partie rationnelle (logistikon) ; l\'art imitatif s\'allie à la partie inférieure : « médiocre accouplée à médiocre, l\'imitation n\'engendre que du médiocre » (603b).' },
      { id: 'fc19', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 605c–606d — Pourquoi la tragédie corrompt-elle même les hommes vertueux ?', back: 'Parce qu\'en jouissant des larmes fictives d\'un héros, nous nourrissons la partie plaintive de notre âme, qui perdra sa maîtrise face à nos propres malheurs réels.' },
      { id: 'fc20', tag: 'Platon · Rép. X', color: '#0099E5', front: 'République X, 607a–608b — La poésie est-elle condamnée sans appel ?', back: 'Non ! Seuls les hymnes aux dieux et éloges des gens de bien restent, MAIS Socrate laisse la porte ouverte (607d) : si ses défenseurs prouvent en prose qu\'elle est « non seulement agréable, mais utile aux États et à la vie humaine », elle reviendra.' },

      // Émile Zola — L'Œuvre (12 cartes)
      { id: 'fc21', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. I — Quelle phrase violente Claude lance-t-il à Christine dès leur première matinée ?', back: '« Moi, quand il s\'agit de cette sacrée peinture, j\'égorgerais père et mère. » — Annonce le fanatisme absolu et sacrificiel de sa vocation.' },
      { id: 'fc22', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. III — Quelle formule exprime l\'ambition démiurgique de Claude chez Sandoz ?', back: '« Faire des hommes, la seule façon d\'être Dieu ! » — L\'artiste moderne rêve de rivaliser avec le Créateur divin en donnant vie sur la toile.' },
      { id: 'fc23', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. V — Quel tableau historique réel inspire « Plein air » au Salon des Refusés ?', back: 'Le Déjeuner sur l\'herbe d\'Édouard Manet (1863) : une femme nue auprès d\'un monsieur en veston de velours, qui provoque l\'hilarité du public parisien.' },
      { id: 'fc24', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. VII — Que révèle le maître reconnu Bongrand sur le bonheur de créer ?', back: '« La joie n\'était pas d\'être arrivé là-haut, mais de monter. » — Même le succès consacré (Institut) ne guérit pas du trac ni de la peur du déclin.' },
      { id: 'fc25', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. VIII — Quelle expression du narrateur décrit le blocage créateur de Claude ?', back: '« Une véritable paralysie de la volonté » : plus il reprend et gratte un morceau de sa toile, plus il le détruit.' },
      { id: 'fc26', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. IX — Quelle métaphore biblique résume l\'affrontement de Claude avec le réel ?', back: '« Toujours en bataille avec le réel, et toujours vaincu, la lutte contre l\'Ange ! » (discours du narrateur, allusion au combat de Jacob).' },
      { id: 'fc27', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. IX — Quel ultimatum Claude crie-t-il à Christine pendant la pose ?', back: '« Il faut avoir du génie ou en crever ! » — Formule tragique du tout-ou-rien, aux antipodes de la sagesse laborieuse de Sandoz.' },
      { id: 'fc28', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. IX — Quel aveu douloureux fait pourtant Sandoz, le romancier qui réussit ?', back: '« Le travail a pris mon existence. » — Chez Zola, même la création féconde et disciplinée dévore la vie personnelle de l\'artiste.' },
      { id: 'fc29', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. IX–X — Quel acte monstrueux Claude accomplit-il à la mort de son fils Jacques ?', back: 'Il sèche ses larmes pour peindre aussitôt le cadavre de son enfant (L\'Enfant mort), reçu au Salon uniquement par la « charité » humiliante de Fagerolles.' },
      { id: 'fc30', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. X — Que répond Claude lorsque Sandoz lui montre que tous les peintres l\'imitent ?', back: '« Qu\'est-ce que ça me fout de les avoir faits, si je ne me suis pas fait moi-même ? » — Tragédie du précurseur spolié par les habiles (Fagerolles).' },
      { id: 'fc31', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Chap. XII — Quels sont les deux derniers mots du roman et qui les prononce ?', back: '« Allons travailler. » — Prononcés par Pierre Sandoz au cimetière de Saint-Ouen, devant Bongrand, après l\'enterrement de Claude.' },
      { id: 'fc32', tag: 'Zola · L\'Œuvre', color: '#FF9600', front: 'Qui incarne la spéculation capitaliste sur l\'art face au vieux marchand de goût ?', back: 'Naudet (qui vend les tableaux comme des actions en Bourse et lance Fagerolles) s\'oppose au père Malgras (vieux marchand amateur éclairé).' },

      // Virginia Woolf — Un lieu à soi (10 cartes)
      { id: 'fc33', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. I — Quelle est la thèse inaugurale d\'Un lieu à soi ?', back: 'Pour écrire de la fiction, une femme doit posséder de l\'argent (500 £ de rente) et un lieu (une chambre) à soi qui ferme à clé.' },
      { id: 'fc34', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. I — Que symbolisent Oxbridge et Fernham ?', back: 'Oxbridge (contraction d\'Oxford et Cambridge) incarne l\'opulence séculaire des institutions masculines (pelouse, bibliothèque, festin) ; Fernham incarne la pauvreté récente des collèges féminins (dîner frugal).' },
      { id: 'fc35', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. I — Que signifie « On ne peut bien penser, bien aimer, bien dormir si l\'on n\'a pas bien dîné » ?', back: 'L\'esprit créateur n\'est pas désincarné : la pensée dépend du corps, et le bien-être du corps dépend de moyens matériels et économiques.' },
      { id: 'fc36', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. II — Quel rôle Woolf attribue-t-elle aux femmes comme « miroirs grossissants » ?', back: 'Depuis des siècles, les femmes ont renvoyé à l\'homme une image de lui-même agrandie au double de sa taille naturelle — condition psychologique de la domination masculine.' },
      { id: 'fc37', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. II — Pourquoi les 500 £ léguées par la tante Mary Beton comptent-elles plus que le droit de vote ?', back: 'Parce que l\'indépendance financière concrète libère immédiatement de la peur, de la dépendance et de l\'amertume — ce qu\'un droit civique abstrait seul ne garantit pas.' },
      { id: 'fc38', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. III — Que démontre l\'expérience de pensée de Judith Shakespeare ?', back: 'Qu\'un génie strictement égal à celui de William Shakespeare, né dans le corps d\'une femme élisabéthaine, aurait été étouffé jusqu\'au suicide faute d\'éducation, de liberté et d\'argent.' },
      { id: 'fc39', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. III — Qu\'est-ce que l\'« esprit incandescent » dont Shakespeare est le modèle ?', back: 'Un état d\'esprit totalement libre et transparent qui consume tous les griefs, rancœurs ou obstacles personnels pour ne laisser subsister que l\'œuvre pure.' },
      { id: 'fc40', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. IV — Pourquoi Woolf célèbre-t-elle Aphra Behn et que remarque-t-elle chez Jane Austen ?', back: 'Aphra Behn (XVIIe s.) est le tournant historique : la première femme à gagner sa vie en écrivant. Jane Austen écrivait dans le salon commun en cachant son manuscrit — sans jamais laisser la colère déformer son art.' },
      { id: 'fc41', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. V — En quoi la phrase « Chloé aimait Olivia » (Mary Carmichael) est-elle révolutionnaire ?', back: 'Pour la première fois dans la fiction, deux femmes sont montrées en relation l\'une avec l\'autre (partageant un laboratoire), au lieu d\'être uniquement définies par leur rapport aux hommes.' },
      { id: 'fc42', tag: 'Woolf · Un lieu à soi', color: '#CE82FF', front: 'Chap. VI — Quel concept repris de Coleridge couronne l\'essai ?', back: 'L\'« esprit androgyne » : la collaboration harmonieuse des parts masculine et féminine de l\'esprit, au-delà de la conscience militante ou blessée de son sexe (« il est fatal de penser à son sexe »).' },

      // Méthode Concours (6 cartes)
      { id: 'fc43', tag: 'Méthode · Résumé', color: '#E53935', front: 'Combien de mots comptent « c\'est-à-dire », « chef-d\'œuvre », « aujourd\'hui » et « a-t-il » en CPGE ?', back: 'c\'est-à-dire = 4 mots (c\'/est/à/dire) ; chef-d\'œuvre = 3 mots (chef/d\'/œuvre) ; aujourd\'hui = 1 mot (exception) ; a-t-il = 2 mots (le -t- euphonique ne compte pas).' },
      { id: 'fc44', tag: 'Méthode · Résumé', color: '#E53935', front: 'Quelles sont les fourchettes exactes de mots au CCINP et à Centrale-Supélec ?', back: 'CCINP : 100 mots ±10 % → [90 ; 110] mots. Centrale-Supélec : 200 mots ±10 % → [180 ; 220] mots (et dissertation plafonnée à 1800 mots max !).' },
      { id: 'fc45', tag: 'Méthode · Résumé', color: '#E53935', front: 'Pourquoi « L\'auteur montre que… » est-il une faute grave en résumé ?', back: 'Parce que le résumé impose un pacte d\'énonciation interne : tu dois adopter la voix même du texte source, jamais le commenter de l\'extérieur.' },
      { id: 'fc46', tag: 'Méthode · Dissert', color: '#E53935', front: 'Qu\'est-ce que la méthode AEIC d\'un paragraphe de dissertation ?', back: 'A = Argument directeur clair · E = Exemple précis & citation courte référencée · I = Interprétation micro-textuelle des mots · C = Confrontation avec une autre œuvre et retour au sujet.' },
      { id: 'fc47', tag: 'Méthode · Dissert', color: '#E53935', front: 'Pourquoi le « plan tiroir » (I. Platon / II. Zola / III. Woolf) est-il rédhibitoire ?', back: 'Parce qu\'il juxtapose trois exposés au lieu de construire une progression problématisée confrontant les trois œuvres au sein de chaque grande partie.' },
      { id: 'fc48', tag: 'Méthode · Concours', color: '#E53935', front: 'Quelle est la différence clé entre l\'épreuve de Mines-Ponts et celle de Centrale-Supélec ?', back: 'Mines-Ponts = 3h, dissertation SEULE. Centrale-Supélec = 4h, résumé (200 mots ±10 %) + dissertation plafonnée à 1800 mots (sur le même thème que le texte).' },

      // Culture Générale & Études de Livres (8 cartes)
      { id: 'fc49', tag: 'Culture · Livres', color: '#D81B60', front: 'Balzac, Le Chef-d\'œuvre inconnu (1831) — Quel lien relie Frenhofer à Claude Lantier ?', back: 'Frenhofer ensevelit La Belle Noiseuse sous une « muraille de peinture » d\'où ne sort qu\'un « pied vivant ». Ancêtre direct de Claude : même quête d\'absolu qui détruit la toile.' },
      { id: 'fc50', tag: 'Culture · Livres', color: '#D81B60', front: 'Aristote, La Poétique — Comment réhabilite-t-il la mimèsis contre Platon ?', back: 'La mimèsis est source de connaissance (« la poésie est plus philosophique que l\'histoire ») et la tragédie purifie les passions par la catharsis au lieu de corrompre l\'âme.' },
      { id: 'fc51', tag: 'Culture · Livres', color: '#D81B60', front: 'Kant, Critique de la faculté de juger (§ 46) — Quelle est la définition canonique du génie ?', back: '« Le génie est le talent (don naturel) qui donne ses règles à l\'art » — mais il a besoin du goût et de la discipline pour ne pas produire d\'« absurdités originales ».' },
      { id: 'fc52', tag: 'Culture · Livres', color: '#D81B60', front: 'Paul Valéry — Que répond-il au mythe platonicien de la transe inspirée ?', back: '« Les dieux nous donnent gratis un premier vers ; mais c\'est à nous de façonner le second » et « l\'enthousiasme n\'est pas un état d\'âme d\'écrivain ».' },
      { id: 'fc53', tag: 'Culture · Livres', color: '#D81B60', front: 'Nietzsche, Humain, trop humain (§ 163) — Pourquoi démystifie-t-il le « miracle du génie » ?', back: 'Croire au don miraculeux dispense la vanité du public de rivaliser et masque la « sérieuse conscience d\'artisan » faite de ratures, de tri et de travail acharné.' },
      { id: 'fc54', tag: 'Culture · Livres', color: '#D81B60', front: 'Marcel Proust, Le Temps retrouvé — Quelle thèse renverse le verdict de La République X ?', back: '« La vraie vie, la vie enfin découverte et éclaircie […] c\'est la littérature. » Loin d\'éloigner du vrai, l\'art révèle l\'essence cachée du réel.' },
      { id: 'fc55', tag: 'Culture · Livres', color: '#D81B60', front: 'Walter Benjamin (1935) — Que perd l\'œuvre d\'art à l\'époque de sa reproductibilité technique ?', back: 'Son « aura » (son unicité singulière « ici et maintenant »), ce qui brise le culte sacré de l\'art et ouvre son ère industrielle et démocratique.' },
      { id: 'fc56', tag: 'Culture · Livres', color: '#D81B60', front: 'Ovide, Les Métamorphoses — En quoi Pygmalion est-il le miroir inversé de Claude Lantier ?', back: 'Chez Ovide, la statue d\'ivoire s\'anime pour devenir femme vivante ; chez Zola, la Femme peinte vampire dévore la femme réelle (Christine) et pousse Claude au suicide.' },

      // Style & Orthographe CPGE (4 cartes)
      { id: 'fc57', tag: 'Style & Langue', color: '#B71C1C', front: 'Règle de syntaxe : quel mode suit « après que » et quel cas régit « pallier » ?', back: '« Après que » exige l\'INDICATIF (« après qu\'il a fini », jamais subjonctif !) et « pallier » est transitif DIRECT (« pallier un manque », jamais « pallier à »).' },
      { id: 'fc58', tag: 'Style & Langue', color: '#B71C1C', front: 'Pourquoi « Les écrivaines se sont succédées » est-il une faute grave ?', back: 'On succède À quelqu\'un (COI, sans COD) : « se succéder » (comme se plaire, se nuire, se parler) a un participe passé toujours INVARIABLE → « se sont succédé ».' },
      { id: 'fc59', tag: 'Style & Langue', color: '#B71C1C', front: 'Quelle est la différence entre chiasme, antithèse et oxymore ?', back: 'Antithèse = deux idées opposées dans une phrase. Oxymore = deux mots contradictoires collés (« obscure clarté »). Chiasme = structure croisée A-B / B-A (ex. pleurer/rirai — rire/pleurerai dans Ion).' },
      { id: 'fc60', tag: 'Style & Langue', color: '#B71C1C', front: 'Distinctions mortelles : « censé / sensé », « quoique / quoi que », « différend / différent » ?', back: 'Censé = supposé / Sensé = raisonnable. Quoique = bien que / Quoi que = quelle que soit la chose que. Différend (D) = conflit, querelle / Différent (T) = adjectif.' }
    ],

    // -------------------------------------------------------------------------
    // 2. COMPARATIF OFFICIEL DES 6 CONCOURS SCIENTIFIQUES
    // -------------------------------------------------------------------------
    concoursSpecs: [
      { concours: 'X-ENS', duree: '4h', epreuve: 'Dissertation seule', longueur: 'Libre (6–10 pages denses)', coeff: 'X : 6 · ENS : 6 à 8', conseil: 'Forte exigence conceptuelle ; croisement fin des 3 œuvres + 1 à 2 références philosophiques précises bien intégrées.' },
      { concours: 'Mines-Ponts', duree: '3h', epreuve: 'Dissertation seule', longueur: 'Libre (5–7 pages calibrées)', coeff: '5 (MP/PC/PSI)', conseil: 'Épreuve courte et nerveuse ! Plan net en 30 min max, 3 œuvres dans chaque partie, langue impeccable.' },
      { concours: 'Centrale-Supélec', duree: '4h', epreuve: 'Résumé (10 pts) + Dissertation (10 pts)', longueur: 'Résumé 200 mots ±10% [180–220] · Dissert 1800 mots MAX', coeff: '17 (sur 100, énorme !)', conseil: 'Coeff massif ! Le résumé pèse moitié de la note : calibration exacte et respect du plafond de 1800 mots impératifs.' },
      { concours: 'CCINP', duree: '4h', epreuve: 'Résumé + Dissertation', longueur: 'Résumé 100 mots ±10% [90–110] · Dissert libre', coeff: '9 (MP/PC/PSI)', conseil: 'Le résumé en 100 mots exige une compression chirurgicale (ratio ~1/8) sans jamais trahir la logique.' },
      { concours: 'e3a-Polytech', duree: '3h', epreuve: 'Résumé + Dissertation / Synthèse selon filière', longueur: 'Résumé 100 mots ±10%', coeff: 'Variable (4 à 6)', conseil: 'Rigueur orthographique, respect strict du sujet et mobilisation équilibrée des 3 œuvres.' },
      { concours: 'Banque PT / ATS', duree: '4h (PT) / 3h (ATS)', epreuve: 'PT : Résumé (4h) + Dissert (4h) · ATS : 2 œuvres (Platon + Zola)', longueur: 'PT : 150–200 mots', coeff: 'Élevé en PT', conseil: 'En ATS, attention : seules les œuvres de Platon et Zola sont au programme (pas Woolf).' }
    ],

    // -------------------------------------------------------------------------
    // 3. LEXIQUE DE 30 NOTIONS CLÉS (GREC, ESTHÉTIQUE, RHÉTORIQUE)
    // -------------------------------------------------------------------------
    lexique: [
      { term: 'Arcane (arcanum)', origin: 'Latin arca (coffre)', def: 'Secret caché ou réservé aux initiés : désigne autant le mystère inspiré que les coulisses matérielles et techniques de l\'atelier.' },
      { term: 'Technè', origin: 'Grec (Platon, Ion)', def: 'Art rationnel, savoir-faire méthodique portant sur un objet déterminé et capable de rendre raison de ses succès et échecs.' },
      { term: 'Epistèmè', origin: 'Grec (Platon)', def: 'Science véritable, connaissance fondée en raison — détenue par l\'usager (Rép. X, 601d), absente chez le rhapsode et l\'imitateur.' },
      { term: 'Entheos / Enthousiazein', origin: 'Grec (en + theos)', def: '« Qui a le dieu en soi », être possédé par une divinité. Socrate en fait la source irrationnelle de la poésie dans l\'Ion.' },
      { term: 'Theia dunamis', origin: 'Grec (Ion, 533d)', def: 'Puissance divine motrice qui anime la chaîne des inspirés à la manière du magnétisme de la pierre d\'Héraclée.' },
      { term: 'Theia moira', origin: 'Grec (Ion, 534c)', def: 'Dispensation divine, grâce octroyée par le dieu indépendamment de toute maîtrise rationnelle.' },
      { term: 'Hermèneus', origin: 'Grec (Ion, 530c, 535a)', def: 'Interprète, messager. Les poètes sont interprètes des dieux ; les rhapsodes sont « interprètes d\'interprètes ».' },
      { term: 'Mimèsis', origin: 'Grec (Rép. X)', def: 'Imitation ou représentation. Chez Platon, reproduction dégradée d\'apparences ; réhabilitée par Aristote comme source de connaissance.' },
      { term: 'Phutourgos', origin: 'Grec (Rép. X, 597d)', def: '« Créateur de nature » : titre réservé par Platon au Dieu qui engendre l\'Idée unique du lit.' },
      { term: 'Dèmiourgos', origin: 'Grec (Rép. X, 597d)', def: 'Artisan / ouvrier (le menuisier) qui fabrique un objet matériel en contemplant l\'Idée.' },
      { term: 'Phantasma', origin: 'Grec (Rép. X, 598b)', def: 'Simulacre, pure apparence optique produite par le peintre ou le poète au troisième rang du réel.' },
      { term: 'Logistikon', origin: 'Grec (Rép. X, 602e)', def: 'Partie rationnelle et calculatrice de l\'âme (mesure, calcul, pesée), menacée par les passions théâtrales.' },
      { term: 'Aporie', origin: 'Grec (sans issue)', def: 'Impasse logique à laquelle Socrate conduit son interlocuteur pour dévoiler la fausseté de son prétendu savoir (fin de l\'Ion).' },
      { term: 'Ironie socratique', origin: 'Grec (eirôneia)', def: 'Feinte ignorance de Socrate se disant « profane » face aux « savants » (Ion) afin de faire accoucher la contradiction.' },
      { term: 'Naturalisme', origin: 'Zola (XIXe s.)', def: 'Esthétique fondée sur l\'observation expérimentale, le milieu social et le déterminisme physiologique (hérédité).' },
      { term: 'Fêlure héréditaire', origin: 'Zola (Rougon-Macquart)', def: 'Tare nerveuse transmise depuis Adélaïde Fouque qui unit indissociablement chez Claude Lantier le génie et la folie.' },
      { term: 'Plein air', origin: 'Peinture / Zola', def: 'Esthétique moderne de la lumière naturelle hors de l\'atelier académique (et titre du tableau scandaleux de Claude au chap. V).' },
      { term: 'Mise en abyme', origin: 'Littérature', def: 'Procédé par lequel une œuvre représente en son sein le processus même de sa création (Sandoz romancier dans L\'Œuvre).' },
      { term: 'Discours indirect libre', origin: 'Stylistique (Zola)', def: 'Voix narrative qui épouse directement les pensées d\'un personnage sans guillemets ni verbe introducteur (piège d\'attribution !).' },
      { term: 'Hybris', origin: 'Grec (démesure)', def: 'Orgueil démesuré conduisant l\'homme à vouloir égaler Dieu (« faire des hommes, la seule façon d\'être Dieu », Claude).' },
      { term: 'Génie incomplet', origin: 'Zola (L\'Œuvre, IX)', def: 'Formule cruelle désignant Claude : visionnaire génial mais frappé d\'impuissance au moment d\'achever.' },
      { term: 'Pygmalion (mythe)', origin: 'Ovide / Esthétique', def: 'Sculpteur tombé amoureux de sa statue qui prend vie ; inversé tragiquement dans L\'Œuvre où l\'idole peinte tue Claude.' },
      { term: 'Matérialisme créateur', origin: 'Woolf (Un lieu à soi)', def: 'Thèse selon laquelle la liberté intellectuelle et artistique exige des bases matérielles concrètes (argent, espace, nourriture).' },
      { term: 'Incandescence', origin: 'Woolf (chap. III)', def: 'État suprême de l\'esprit créateur (Shakespeare) qui a consumé toute rancœur, peur ou obsession personnelle.' },
      { term: 'Esprit androgyne', origin: 'Coleridge / Woolf (VI)', def: 'Harmonie créatrice des pôles masculin et féminin dans un même esprit, affranchi de la conscience étroite de son sexe.' },
      { term: 'Miroir grossissant', origin: 'Woolf (chap. II)', def: 'Métaphore de la fonction historique assignée aux femmes : refléter l\'homme au double de sa taille pour nourrir son assurance.' },
      { term: 'Canon littéraire', origin: 'Histoire littéraire', def: 'Ensemble des œuvres consacrées comme modèles — que Woolf démontre façonné par les inégalités d\'accès matérielles, non par la nature.' },
      { term: 'Stream of consciousness', origin: 'Modernisme (Woolf)', def: '« Courant de conscience » : restitution fluide des associations de pensée et perceptions intérieures.' },
      { term: 'Énonciation interne', origin: 'Méthode Résumé', def: 'Règle absolue du résumé CPGE : écrire dans le système pronominal de l\'auteur sans jamais dire « l\'auteur affirme que ».' },
      { term: 'Plan dialectique croisé', origin: 'Méthode Dissert', def: 'Architecture en 3 mouvements progressifs confrontant Platon, Zola et Woolf dans chaque partie autour d\'une tension problématique.' }
    ],

    // -------------------------------------------------------------------------
    // 4. TOP 15 PIÈGES MORTELS DES RAPPORTS DE JURY
    // -------------------------------------------------------------------------
    traps: [
      { num: 1, title: 'Appeler Ion un « poète »', wrong: '« Dans Ion, Socrate prouve que le poète Ion ne maîtrise aucun savoir. »', right: '« Dans Ion, Socrate interroge un rhapsode — récitant et interprète d\'Homère — pour remonter jusqu\'à l\'inspiration des poètes. »', impact: 'Contresens factuel immédiat' },
      { num: 2, title: 'Placer le bannissement des poètes dans l\'Ion', wrong: '« À la fin de l\'Ion, Platon chasse Homère de la cité idéale. »', right: '« L\'Ion conclut à l\'absence de technè ; c\'est au livre X de La République (595a–608b) que Socrate exclut la poésie imitative de la cité. »', impact: 'Confusion des deux dialogues' },
      { num: 3, title: 'Citer le mythe d\'Er (fin du livre X)', wrong: '« Platon clôt le passage au programme par le mythe d\'Er. »', right: '« Le passage prescrit s\'arrête en 608b sur la possibilité laissée à la poésie de plaider son utilité en prose. »', impact: 'Méconnaissance du BO' },
      { num: 4, title: 'Attribuer les pensées de Claude à Zola lui-même', wrong: '« Zola affirme qu\'il faut avoir du génie ou en crever. »', right: '« Zola prête à Claude cette exigence mortifère, que le destin de Sandoz ("Allons travailler") vient précisément contredire. »', impact: 'Contresens d\'énonciation' },
      { num: 5, title: 'Citer Woolf sous le mauvais titre ou en anglais', wrong: '« Dans Une chambre à soi, Woolf écrit "a room of one\'s own". »', right: '« Dans Un lieu à soi (trad. Marie Darrieussecq), Woolf pose la nécessité d\'un revenu et d\'un lieu fermant à clé. »', impact: 'Non-respect de l\'édition prescrite' },
      { num: 6, title: 'Réduire Woolf à "il suffit d\'avoir 500 £ pour créer"', wrong: '« Pour Woolf, l\'argent crée automatiquement le génie littéraire. »', right: '« Les 500 £ et le lieu clos sont des conditions nécessaires mais non suffisantes : l\'œuvre exige aussi un esprit incandescent et androgyne. »', impact: 'Caricature de la thèse' },
      { num: 7, title: 'Le plan tiroir par œuvre (I. Platon / II. Zola / III. Woolf)', wrong: 'Trois parties consacrées chacune à un seul auteur.', right: 'Trois parties thématiques et progressives confrontant les 3 œuvres dans chacune d\'elles.', impact: 'Note plafonnée à 8–9/20' },
      { num: 8, title: 'Écrire « L\'auteur explique que… » en résumé', wrong: '« Dans ce texte, l\'auteur montre que la création exige du travail. »', right: '« Créer exige un labeur patient. » (énonciation interne directe).', impact: '-3 à -5 points en résumé' },
      { num: 9, title: 'Dépasser la fourchette ±10 % du résumé', wrong: 'Rendre 113 mots au CCINP (max 110) ou 224 mots à Centrale (max 220).', right: 'Calibrer à 98–103 mots (CCINP) ou 195–205 mots (Centrale) avec décompte exact.', impact: 'Pénalité automatique lourde' },
      { num: 10, title: 'Oublier la limite de 1800 mots à Centrale-Supélec', wrong: 'Rédiger 2300 mots en dissertation à Centrale.', right: 'Contrôler son rythme (environ 6 pages de 300 mots) pour rester sous 1800 mots.', impact: 'Sanction barème Centrale' },
      { num: 11, title: 'Confondre « enthousiasmos » avec le vocabulaire de l\'Ion', wrong: '« Platon forge dans l\'Ion le nom enthousiasmos. »', right: '« Platon emploie l\'adjectif entheos et le verbe enthousiazein pour décrire la possession divine. »', impact: 'Imprécision philologique' },
      { num: 12, title: 'Oublier de commenter les citations', wrong: 'Poser une citation entre guillemets et passer directement à la phrase suivante.', right: 'Toujours analyser 1 ou 2 mots clés de la citation pour prouver son argument.', impact: 'Effet « collage / récitation »' },
      { num: 13, title: 'Négliger les personnages secondaires de L\'Œuvre', wrong: 'Ne parler que de Claude et Christine.', right: 'Mobiliser Sandoz, Bongrand, Fagerolles, Dubuche, Naudet/Malgras pour nuancer les destins créateurs.', impact: 'Copie pauvre vs copie de Major' },
      { num: 14, title: 'Croire que Socrate méprise la beauté d\'Homère', wrong: '« Platon déteste la poésie homérique qu\'il juge laide. »', right: '« Socrate reconnaît Homère comme le plus grand et le plus charmeur des poètes, ce qui rend son sacrifice au nom du Vrai d\'autant plus dramatique (595c, 607c). »', impact: 'Lecture manichéenne' },
      { num: 15, title: 'Orthographe négligée & fautes de syntaxe', wrong: '« Malgré qu\'il crée… », « L\'oeuvre », « Platon dit que l\'art est un mensonge car en effet… ».', right: '« Bien qu\'il crée… », « L\'Œuvre » (souligné à la main), connecteurs précis et accords irréprochables.', impact: 'Jusqu\'à -4 points de langue' }
    ],

    // -------------------------------------------------------------------------
    // 5. 6 LIGUES PRÉPA DUOLINGO
    // -------------------------------------------------------------------------
    leagues: [
      { id: 'l1', name: 'Ligue Hypokhâgne / Sup', icon: '🌱', minXp: 0, color: '#E53935' },
      { id: 'l2', name: 'Ligue Atelier Sandoz', icon: '✒️', minXp: 300, color: '#1CB0F6' },
      { id: 'l3', name: 'Ligue Oxbridge', icon: '🏛️', minXp: 800, color: '#FF9600' },
      { id: 'l4', name: 'Ligue Académie de Platon', icon: '🦉', minXp: 1600, color: '#CE82FF' },
      { id: 'l5', name: 'Ligue Admissible X-ENS', icon: '⚔️', minXp: 2800, color: '#FF4B4B' },
      { id: 'l6', name: 'Ligue Major Ulm / X', icon: '👑', minXp: 4500, color: '#FFC800' }
    ]
  };
});
