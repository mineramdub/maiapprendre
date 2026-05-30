export const CASES = [
  {
    id: 'consultation-9mois',
    title: 'Mme Perrin, 26 ans — 36 SA',
    subtitle: 'Consultation du 9ème mois',
    category: 'Suivi de grossesse',
    categoryColor: 'teal',
    difficulty: 'Facile',
    duration: '10 min',
    maxXP: 50,
    description: 'Grossesse bien suivie, sans antécédent. Consultation de routine à 36 semaines.',
    steps: [
      {
        id: 1,
        type: 'narrative',
        title: 'Présentation de la patiente',
        text: `Emma Perrin, 26 ans, G1P0, se présente à votre consultation pour son suivi du 9ème mois à **36 semaines d'aménorrhée**.

Grossesse bien suivie depuis le début. Pas d'antécédents médicaux, chirurgicaux ou obstétricaux notables. Groupe sanguin A+.

Elle vous dit se sentir bien, un peu fatiguée, avec des mouvements fœtaux bien perçus. Elle est inquiète car elle a entendu parler de « risques en fin de grossesse ».`,
      },
      {
        id: 2,
        type: 'question',
        context: 'Emma entre dans votre cabinet. Avant tout examen, vous commencez par l\'interrogatoire.',
        question: 'Quel est le premier élément à vérifier systématiquement à cette consultation ?',
        options: [
          { id: 'a', text: 'Le poids et l\'IMC', correct: false },
          { id: 'b', text: 'Les mouvements actifs fœtaux (MAF)', correct: true },
          { id: 'c', text: 'La préparation à la naissance', correct: false },
          { id: 'd', text: 'La date du prochain rendez-vous', correct: false },
        ],
        explanation: 'Les MAF sont le premier signe de bien-être fœtal à vérifier. Une diminution ou absence des MAF impose une exploration immédiate (CTG, écho). On pose la question en priorité avant tout examen clinique.',
        xp: 10,
      },
      {
        id: 3,
        type: 'question',
        context: 'Emma confirme bien percevoir les mouvements de son bébé, « surtout le soir ». Vous passez à l\'examen clinique. Vous mesurez une hauteur utérine (HU) de 33 cm.',
        question: 'Cette hauteur utérine est-elle normale à 36 SA ?',
        options: [
          { id: 'a', text: 'Non, elle est trop basse — suspicion de RCIU', correct: false },
          { id: 'b', text: 'Oui, dans les limites normales (SA ± 3 cm)', correct: true },
          { id: 'c', text: 'Non, elle devrait être à 36 cm exactement', correct: false },
          { id: 'd', text: 'La HU ne se mesure pas après 34 SA', correct: false },
        ],
        explanation: 'La règle pratique est HU (cm) = terme (SA) ± 3 cm. À 36 SA : 33 à 39 cm. Une HU de 33 cm est dans la limite basse mais normale. En dessous de 33 cm, on évoquerait un RCIU et demanderait une biométrie échographique.',
        xp: 10,
      },
      {
        id: 4,
        type: 'question',
        context: 'TA : 118/72 mmHg. Bandelette urinaire (BU) : négative. Poids : +1 kg depuis la dernière consultation. Vous palpez l\'utérus.',
        question: 'À 36 SA, quelle présentation doit-on impérativement vérifier et noter ?',
        options: [
          { id: 'a', text: 'La position placentaire', correct: false },
          { id: 'b', text: 'La présentation fœtale (céphalique ou siège)', correct: true },
          { id: 'c', text: 'La variété de position exacte', correct: false },
          { id: 'd', text: 'La quantité de liquide amniotique', correct: false },
        ],
        explanation: 'À 36 SA, il est encore possible de réaliser une version par manœuvre externe (VME) si le fœtus est en présentation du siège. La présentation doit donc être confirmée cliniquement (manœuvres de Léopold) et si nécessaire, par échographie. Au-delà, la VME devient plus difficile.',
        xp: 10,
      },
      {
        id: 5,
        type: 'question',
        context: 'Le fœtus est en présentation céphalique. Emma vous demande : « Est-ce que je saurai que c\'est le début du travail ? »',
        question: 'Parmi ces signes, lequel indique formellement le début du travail actif ?',
        options: [
          { id: 'a', text: 'Des contractions irrégulières depuis 2 jours', correct: false },
          { id: 'b', text: 'Une perte du bouchon muqueux', correct: false },
          { id: 'c', text: 'Des contractions régulières, douloureuses, rapprochées, avec modification cervicale', correct: true },
          { id: 'd', text: 'Un « soulagement » avec descente du ventre', correct: false },
        ],
        explanation: 'Le travail actif = contractions régulières (toutes les 5 min ou moins), douloureuses, persistantes, associées à une modification du col (effacement + dilatation progressive). Le bouchon muqueux et les contractions irrégulières (faux travail) ne signent pas le début du travail.',
        xp: 10,
      },
      {
        id: 6,
        type: 'question',
        context: 'Emma vous demande à quel moment elle doit se rendre à la maternité.',
        question: 'Pour une primipare à terme, quelle est la règle générale pour se rendre à la maternité ?',
        options: [
          { id: 'a', text: 'Dès la première contraction', correct: false },
          { id: 'b', text: 'Quand les contractions sont toutes les 10 minutes', correct: false },
          { id: 'c', text: 'Règle des 5-1-1 : contractions toutes les 5 min, durent 1 min, depuis 1 heure', correct: true },
          { id: 'd', text: 'Uniquement en cas de rupture des membranes', correct: false },
        ],
        explanation: 'La règle 5-1-1 (ou 511) est le repère pour les primipares : contractions toutes les 5 minutes, d\'une durée d\'1 minute, depuis 1 heure. Pour les multipares, on consulte plus tôt (règle 10-1-1 ou dès des contractions régulières). Rupture des membranes = consultation immédiate quelle que soit la parité.',
        xp: 10,
      },
    ],
  },

  {
    id: 'preeclampsie',
    title: 'Mme Dubois, 33 ans — 34 SA',
    subtitle: 'Céphalées et hypertension',
    category: 'Pathologie de grossesse',
    categoryColor: 'rose',
    difficulty: 'Moyen',
    duration: '15 min',
    maxXP: 70,
    description: 'Céphalées depuis 24h, tension artérielle élevée au domicile. Suspicion de pré-éclampsie.',
    steps: [
      {
        id: 1,
        type: 'narrative',
        title: 'Présentation',
        text: `Claire Dubois, 33 ans, G2P1 (premier accouchement à terme sans complication), se présente aux urgences obstétricales à **34 semaines d'aménorrhée**.

Elle se plaint de **céphalées frontales intenses depuis 24 heures**, résistantes au paracétamol. Son mari a mesuré sa tension à domicile : **152/96 mmHg**.

Antécédents : HTA traitée entre les deux grossesses (oubliée à l'interrogatoire initial). Pas de protéinurie connue.`,
      },
      {
        id: 2,
        type: 'question',
        context: 'Vous accueillez Claire aux urgences. Vous mesurez la TA : 158/100 mmHg au bras droit, après 5 minutes de repos.',
        question: 'Comment définit-on l\'hypertension artérielle gravidique ?',
        options: [
          { id: 'a', text: 'TA ≥ 130/80 mmHg après 12 SA', correct: false },
          { id: 'b', text: 'TA ≥ 140/90 mmHg à deux reprises, après 20 SA, chez une femme normotendue', correct: true },
          { id: 'c', text: 'TA ≥ 160/110 mmHg à tout moment de la grossesse', correct: false },
          { id: 'd', text: 'Toute TA supérieure aux valeurs prégestationnelles', correct: false },
        ],
        explanation: 'L\'HTA gravidique est définie par une TA ≥ 140/90 mmHg (systolique ET/OU diastolique) à au moins 2 mesures espacées de 4 heures, apparaissant après 20 SA. L\'HTA chronique préexiste à 20 SA ou persiste au-delà de 12 semaines du post-partum.',
        xp: 10,
      },
      {
        id: 3,
        type: 'question',
        context: 'TA confirmée à 155/98 mmHg. Vous réalisez une bandelette urinaire qui montre **2+ de protéines**. Claire se plaint également de phosphènes (éclairs lumineux).',
        question: 'Quel diagnostic évoques-tu en priorité ?',
        options: [
          { id: 'a', text: 'HTA gravidique isolée', correct: false },
          { id: 'b', text: 'Pré-éclampsie', correct: true },
          { id: 'c', text: 'Infection urinaire haute', correct: false },
          { id: 'd', text: 'Migraine gravidique', correct: false },
        ],
        explanation: 'La pré-éclampsie = HTA gravidique (≥140/90) + protéinurie significative (≥ 0,3 g/24h ou 2+ à la BU) après 20 SA. Les céphalées et phosphènes sont des signes fonctionnels qui évoquent une atteinte cérébrale et constituent des signes de gravité.',
        xp: 10,
      },
      {
        id: 4,
        type: 'question',
        context: 'Diagnostic de pré-éclampsie posé. Vous réalisez le bilan biologique.',
        question: 'Quel bilan biologique demandes-tu en urgence ? (la réponse la plus complète)',
        options: [
          { id: 'a', text: 'NFS + plaquettes uniquement', correct: false },
          { id: 'b', text: 'NFS-plaquettes, bilan hépatique (ASAT/ALAT), LDH, uricémie, créatinine, protéinurie des 24h', correct: true },
          { id: 'c', text: 'Glycémie à jeun + bilan rénal', correct: false },
          { id: 'd', text: 'Bilan de coagulation seul (TP, TCA, fibrinogène)', correct: false },
        ],
        explanation: 'Le bilan de pré-éclampsie recherche une défaillance d\'organe : NFS-plaquettes (thrombopénie du HELLP), bilan hépatique (cytolyse du HELLP), LDH (hémolyse), uricémie (marqueur de sévérité), créatinine (atteinte rénale), protéinurie des 24h (quantification). Le HELLP syndrome = Hemolysis, Elevated Liver enzymes, Low Platelets.',
        xp: 15,
      },
      {
        id: 5,
        type: 'question',
        context: 'Résultats : plaquettes 98 000/mm³, ASAT 3× la normale, LDH élevées, créatinine normale. TA sous traitement : 148/94.',
        question: 'Ces résultats évoquent quel syndrome ?',
        options: [
          { id: 'a', text: 'Pré-éclampsie modérée sans complication', correct: false },
          { id: 'b', text: 'HELLP syndrome', correct: true },
          { id: 'c', text: 'Stéatose hépatique aiguë gravidique (SHAG)', correct: false },
          { id: 'd', text: 'Purpura thrombotique thrombocytopénique', correct: false },
        ],
        explanation: 'Le HELLP syndrome se définit par : Hemolysis (LDH élevées + schizocytes), Elevated Liver enzymes (ASAT/ALAT > 2N), Low Platelets (< 100 000/mm³). Il complique 10-20% des pré-éclampsies sévères et impose l\'accouchement dans les meilleurs délais.',
        xp: 15,
      },
      {
        id: 6,
        type: 'question',
        context: 'HELLP syndrome à 34 SA confirmé. La patiente est hospitalisée en unité de soins intensifs obstétricaux.',
        question: 'Quelle est la seule prise en charge curative du HELLP syndrome ?',
        options: [
          { id: 'a', text: 'Corticothérapie à haute dose pour normaliser les plaquettes', correct: false },
          { id: 'b', text: 'Transfusion de plasma frais congelé', correct: false },
          { id: 'c', text: 'L\'accouchement (extraction fœtale)', correct: true },
          { id: 'd', text: 'Antihypertenseurs IV jusqu\'à stabilisation biologique', correct: false },
        ],
        explanation: 'Le seul traitement curatif du HELLP est l\'accouchement. À 34 SA, après une cure de corticoïdes (maturation pulmonaire fœtale sur 24-48h si possible), l\'extraction est indiquée. La corticothérapie à haute dose (Dexaméthasone) peut être utilisée pour temporiser et améliorer transitoirement les paramètres biologiques, mais ne remplace pas l\'accouchement.',
        xp: 20,
      },
    ],
  },

  {
    id: 'map',
    title: 'Mme Laurent, 24 ans — 32 SA',
    subtitle: 'Contractions et douleurs pelviennes',
    category: 'Prématurité',
    categoryColor: 'amber',
    difficulty: 'Moyen',
    duration: '15 min',
    maxXP: 60,
    description: 'Contractions douloureuses régulières à 32 SA. Évaluation et prise en charge d\'une MAP.',
    steps: [
      {
        id: 1,
        type: 'narrative',
        title: 'Appel de nuit',
        text: `Marie Laurent, 24 ans, G1P0, **32 semaines d'aménorrhée**, vous appelle à 2h du matin.

Elle décrit des **contractions régulières toutes les 7-8 minutes depuis 3 heures**, douloureuses, « comme des crampes qui montent dans le dos ». Elle nie toute perte de liquide ou de sang.

Elle est célibataire, vit seule, et s'inquiète beaucoup pour son bébé. Vous lui demandez de venir immédiatement aux urgences obstétricales.`,
      },
      {
        id: 2,
        type: 'question',
        context: 'Marie arrive aux urgences. Vous installez le monitoring. Le tocogramme montre des contractions toutes les 6 minutes, régulières. Le RCF est normal.',
        question: 'Quelle est la première étape de votre examen clinique ?',
        options: [
          { id: 'a', text: 'Réaliser immédiatement une échographie cervicale', correct: false },
          { id: 'b', text: 'Poser une voie veineuse et prélever les bilans', correct: false },
          { id: 'c', text: 'Interrogatoire complet + toucher vaginal (TV) pour évaluer le col', correct: true },
          { id: 'd', text: 'Administrer la tocolyse d\'emblée', correct: false },
        ],
        explanation: 'Avant toute décision thérapeutique, le TV évalue le col : longueur, consistance, position, dilatation. C\'est la donnée clinique centrale qui oriente vers une MAP vraie ou des contractions fonctionnelles. L\'échographie cervicale (longueur du col par voie endovaginale) viendra compléter le bilan.',
        xp: 10,
      },
      {
        id: 3,
        type: 'question',
        context: 'TV : col postérieur, ramolli, effacé à 50%, dilaté à 1 cm. Membranes intactes. Pas de perte de liquide. Échographie : longueur cervicale à 22 mm.',
        question: 'Quels sont les critères diagnostiques d\'une MAP (Menace d\'Accouchement Prématuré) ?',
        options: [
          { id: 'a', text: 'Contractions ≥ 2 en 10 min + dilatation ≥ 3 cm', correct: false },
          { id: 'b', text: 'Contractions régulières avant 37 SA + modifications cervicales (ou col court < 25 mm)', correct: true },
          { id: 'c', text: 'Rupture prématurée des membranes avant 37 SA', correct: false },
          { id: 'd', text: 'Tout saignement avant 34 SA avec contractions', correct: false },
        ],
        explanation: 'La MAP = contractions utérines régulières et douloureuses avant 37 SA, associées à des modifications cervicales cliniques (effacement, dilatation) et/ou une longueur cervicale ≤ 25 mm à l\'échographie endovaginale. Marie répond à ces critères : col court à 22 mm, effacé à 50%, ramolli, dilaté à 1 cm.',
        xp: 10,
      },
      {
        id: 4,
        type: 'question',
        context: 'MAP à 32 SA confirmée. Marie vous demande si son bébé risque quelque chose.',
        question: 'Quelle est la mesure prioritaire à initier pour protéger le fœtus, avant 34 SA ?',
        options: [
          { id: 'a', text: 'Tocolyse pour gagner du temps', correct: false },
          { id: 'b', text: 'Corticothérapie anténatale (bétaméthasone 12 mg × 2)', correct: true },
          { id: 'c', text: 'Antibiothérapie préventive', correct: false },
          { id: 'd', text: 'Sulfate de magnésium pour la neuroprotection uniquement', correct: false },
        ],
        explanation: 'La corticothérapie anténatale (bétaméthasone 12 mg IM à J0 et J1) est le traitement prioritaire avant 34 SA : elle accélère la maturation pulmonaire fœtale et réduit significativement le risque de syndrome de détresse respiratoire (SDR), d\'hémorragie intracrânienne et d\'entérocolite. C\'est le traitement qui change le pronostic néonatal.',
        xp: 15,
      },
      {
        id: 5,
        type: 'question',
        context: 'Vous prescrivez la corticothérapie. Les contractions persistent toutes les 5 minutes malgré le repos.',
        question: 'Quel tocolytique est recommandé en 1ère intention en France pour tenter de prolonger la grossesse ?',
        options: [
          { id: 'a', text: 'Salbutamol IV (bêta-2 mimétique)', correct: false },
          { id: 'b', text: 'Atosiban IV (antagoniste de l\'ocytocine)', correct: true },
          { id: 'c', text: 'Nifédipine per os (inhibiteur calcique)', correct: false },
          { id: 'd', text: 'Indométacine (AINS)', correct: false },
        ],
        explanation: 'L\'atosiban (Tractocile®) est le tocolytique de 1ère intention en France : antagoniste des récepteurs à l\'ocytocine, profil de tolérance maternel et fœtal excellent. La nifédipine est souvent utilisée en alternative. Les bêta-2 mimétiques (salbutamol) ont été abandonnés en 1ère intention en raison des effets cardiovasculaires. L\'objectif de la tocolyse est de gagner 48h pour optimiser la corticothérapie.',
        xp: 15,
      },
      {
        id: 6,
        type: 'question',
        context: 'À 32 SA, vous pensez aussi à la neuroprotection fœtale.',
        question: 'Quel traitement est recommandé pour la neuroprotection fœtale avant 32 SA ?',
        options: [
          { id: 'a', text: 'Acide folique per os', correct: false },
          { id: 'b', text: 'Sulfate de magnésium IV', correct: true },
          { id: 'c', text: 'Vitamine D injectable', correct: false },
          { id: 'd', text: 'Erythropoïétine (EPO)', correct: false },
        ],
        explanation: 'Le sulfate de magnésium (MgSO4) IV est recommandé pour la neuroprotection fœtale avant 32 SA (et jusqu\'à 33+6 SA selon les centres). Il réduit significativement le risque de paralysie cérébrale et d\'infirmité motrice d\'origine cérébrale (IMOC) chez le prématuré. Dose : 4g IV en charge sur 15-20 min, puis 1g/h en entretien.',
        xp: 10,
      },
    ],
  },

  {
    id: 'accouchement-normal',
    title: 'Mme Rousseau, 29 ans — 39 SA',
    subtitle: 'Travail et accouchement eutocique',
    category: 'Accouchement',
    categoryColor: 'indigo',
    difficulty: 'Facile',
    duration: '12 min',
    maxXP: 60,
    description: 'Primipare en travail spontané à terme. Surveillance et conduite d\'un accouchement normal.',
    steps: [
      {
        id: 1,
        type: 'narrative',
        title: 'Entrée en salle de naissance',
        text: `Léa Rousseau, 29 ans, G1P0, **39+2 SA**, arrive en salle de naissance à 9h.

Elle décrit des contractions régulières toutes les **4 à 5 minutes depuis 2 heures**, de plus en plus intenses. Elle n'a pas de perte de liquide.

Groupage A+, RAI négative. Grossesse suivie sans anomalie. Échographie du 3ème trimestre normale, présentation céphalique.

À son arrivée, vous réalisez le bilan d'entrée.`,
      },
      {
        id: 2,
        type: 'question',
        context: 'TV à l\'entrée : col centré, effacé à 80%, dilaté à 4 cm. Présentation céphalique, mobile. Membranes intactes. RCF : 140 bpm, réactif, pas de décélération.',
        question: 'À 4 cm de dilatation avec ces caractéristiques, Léa est :',
        options: [
          { id: 'a', text: 'En phase de latence — pas encore en travail actif', correct: false },
          { id: 'b', text: 'En travail actif (phase active)', correct: true },
          { id: 'c', text: 'En période d\'expulsion — elle doit pousser', correct: false },
          { id: 'd', text: 'En faux travail — rentrer à domicile', correct: false },
        ],
        explanation: 'Le travail actif débute à 5-6 cm selon l\'OMS (2018), mais à 4 cm avec un col effacé à 80%, des contractions régulières et intenses, Léa est en travail actif établi. La phase de latence correspond à 0-5 cm avec col peu modifié. L\'expulsion commence à dilatation complète (10 cm) + début des efforts expulsifs.',
        xp: 10,
      },
      {
        id: 3,
        type: 'question',
        context: 'Léa demande une péridurale. Elle est posée à 9h30. Vous réévaluez à 12h : col à 7 cm, bien effacé. Contractions régulières, bien ressenties malgré la péridurale.',
        question: 'Quelle est la vitesse de dilatation cervicale normale en travail actif ?',
        options: [
          { id: 'a', text: '0,5 cm/h chez la primipare, 1 cm/h chez la multipare', correct: false },
          { id: 'b', text: '1 cm/h chez la primipare, 2 cm/h chez la multipare', correct: true },
          { id: 'c', text: '2 cm/h dans les deux cas', correct: false },
          { id: 'd', text: 'Variable — on ne peut pas définir de norme', correct: false },
        ],
        explanation: 'La vitesse normale est d\'environ 1 cm/h chez la primipare et 2 cm/h chez la multipare en phase active. En 2h30 (9h30 → 12h), Léa a progressé de 4 à 7 cm = 3 cm = 1,2 cm/h → progression normale. Une stagnation ≥ 1h à dilatation complète ou ≥ 2h en phase active impose une réévaluation.',
        xp: 10,
      },
      {
        id: 4,
        type: 'question',
        context: 'À 13h45 : col à 10 cm, présentation en engagement (position OIA). Les membranes sont intactes. Léa ressent une envie de pousser.',
        question: 'Faut-il rompre artificiellement les membranes (RAM) systématiquement à dilatation complète ?',
        options: [
          { id: 'a', text: 'Oui, la RAM accélère l\'expulsion et améliore le monitoring', correct: false },
          { id: 'b', text: 'Non, on peut attendre la rupture spontanée sauf indication spécifique', correct: true },
          { id: 'c', text: 'Oui, les membranes intactes empêchent le bon engagement', correct: false },
          { id: 'd', text: 'Non, jamais avant la naissance de la tête', correct: false },
        ],
        explanation: 'La RAM systématique à dilatation complète n\'est pas recommandée. La rupture spontanée est physiologique et l\'accouchement peut se dérouler « en coiffe » (avec la poche des eaux intacte). La RAM est indiquée si les membranes semblent freiner la progression, si on veut poser une électrode de scalp, ou en cas d\'anomalie du RCF nécessitant un pH au scalp.',
        xp: 10,
      },
      {
        id: 5,
        type: 'question',
        context: 'À 14h, Léa pousse avec vos encouragements. La tête apparaît au périnée. Vous observez un RCF à 90 bpm pendant 45 secondes, qui remonte spontanément à 140 bpm entre les contractions.',
        question: 'Ce type de décélération est :',
        options: [
          { id: 'a', text: 'Une décélération précoce — liée à la compression de la tête — bénigne', correct: true },
          { id: 'b', text: 'Une décélération tardive — signe d\'hypoxie fœtale — urgence', correct: false },
          { id: 'c', text: 'Un arrêt cardiaque fœtal — forceps immédiats', correct: false },
          { id: 'd', text: 'Une décélération variable — signe de compression du cordon', correct: false },
        ],
        explanation: 'Les décélérations précoces (DIP 1) surviennent au moment de la contraction (compression de la tête fœtale en période d\'expulsion), remontent rapidement et sont bénignes. Les décélérations tardives (DIP 2) surviennent en retard après le pic de contraction et signent une hypoxie. Les décélérations variables sont irrégulières et évoquent une compression du cordon.',
        xp: 15,
      },
      {
        id: 6,
        type: 'question',
        context: 'La tête est dégagée à 14h20. Le cordon est en place. Vous attendez la rotation de restitution, puis vous aidez le dégagement des épaules.',
        question: 'Quelle est la délivrance recommandée après un accouchement normal (NICE, OMS) ?',
        options: [
          { id: 'a', text: 'Délivrance naturelle — attendre l\'expulsion spontanée du placenta', correct: false },
          { id: 'b', text: 'Délivrance dirigée — ocytocine IV/IM dès la naissance de l\'enfant', correct: true },
          { id: 'c', text: 'Délivrance artificielle systématique dans les 5 minutes', correct: false },
          { id: 'd', text: 'Clampage immédiat du cordon puis traction pour extraire le placenta', correct: false },
        ],
        explanation: 'La délivrance dirigée (active management of the third stage) est recommandée : injection d\'ocytocine (5-10 UI IV lente ou IM) dès la naissance du bébé pour réduire le risque d\'hémorragie du post-partum (HPP). Elle réduit de 60% le risque d\'HPP. Le clampage du cordon est retardé (1-3 min après la naissance) pour bénéficier du transfert placentaire de sang.',
        xp: 15,
      },
    ],
  },

  {
    id: 'hpp',
    title: 'Mme Bernard, 36 ans — Post-partum immédiat',
    subtitle: 'Hémorragie du post-partum',
    category: 'Urgences obstétricales',
    categoryColor: 'red',
    difficulty: 'Difficile',
    duration: '20 min',
    maxXP: 80,
    description: 'Saignements abondants après accouchement. Diagnostic étiologique et prise en charge d\'une HPP.',
    steps: [
      {
        id: 1,
        type: 'narrative',
        title: 'Alerte en salle de naissance',
        text: `Lisa Bernard, 36 ans, G3P2 (deux accouchements normaux), vient d'accoucher par voie basse à 40 SA d'un garçon de 3 950 g à 15h45.

La délivrance dirigée a été réalisée (ocytocine 5 UI IV). Le placenta a été expulsé à 16h00, complet à l'examen.

À 16h15, vous observez des **saignements vaginaux abondants et persistants**. Le globe utérin est absent — l'utérus est mou et mal limité à la palpation.

L'IDE vous signale que la patiente a perdu **> 500 mL** de sang.`,
      },
      {
        id: 2,
        type: 'question',
        context: 'Pertes estimées à 600 mL, utérus hypotonique. Placenta complet déjà expulsé.',
        question: 'Quel est le seuil qui définit une hémorragie du post-partum (HPP) après accouchement par voie basse ?',
        options: [
          { id: 'a', text: '≥ 250 mL dans les 24h', correct: false },
          { id: 'b', text: '≥ 500 mL dans les 24h après un accouchement voie basse', correct: true },
          { id: 'c', text: '≥ 1 000 mL quelle que soit la voie d\'accouchement', correct: false },
          { id: 'd', text: 'Toute perte visible nécessitant une transfusion', correct: false },
        ],
        explanation: 'L\'HPP est définie par des pertes sanguines ≥ 500 mL dans les 24h suivant un accouchement voie basse, ou ≥ 1 000 mL après une césarienne. L\'HPP sévère = ≥ 1 000 mL après voie basse. Lisa a perdu 600 mL avec des saignements continus : c\'est une HPP constituée qui impose une prise en charge immédiate.',
        xp: 10,
      },
      {
        id: 3,
        type: 'question',
        context: 'HPP avec utérus mou, placenta complet déjà expulsé.',
        question: 'Quelle est la cause la plus fréquente d\'HPP dans ce contexte (utérus mou, placenta expulsé) ?',
        options: [
          { id: 'a', text: 'Rétention placentaire', correct: false },
          { id: 'b', text: 'Atonie utérine', correct: true },
          { id: 'c', text: 'Lacération cervico-vaginale', correct: false },
          { id: 'd', text: 'Trouble de la coagulation (CIVD)', correct: false },
        ],
        explanation: 'L\'atonie utérine représente 70-80% des HPP. L\'utérus n\'assure pas sa rétraction physiologique après l\'expulsion placentaire, laissant les vaisseaux utéroplacentaires ouverts. Ici : utérus mou + globe absent = atonie. La rétention placentaire est exclue (placenta expulsé complet). Les lésions cervico-vaginales donnent un utérus bien rétracté avec saignement en nappe.',
        xp: 15,
      },
      {
        id: 4,
        type: 'question',
        context: 'Atonie utérine confirmée. Vous déclenchez immédiatement la prise en charge.',
        question: 'Quelle est la première mesure thérapeutique devant une atonie utérine ?',
        options: [
          { id: 'a', text: 'Injection d\'acide tranexamique (Exacyl) IV', correct: false },
          { id: 'b', text: 'Massage utérin + ocytocine 5-10 UI IV en bolus lent', correct: true },
          { id: 'c', text: 'Sondage vésical', correct: false },
          { id: 'd', text: 'Appel du chirurgien pour ligature des artères utérines', correct: false },
        ],
        explanation: 'Premier geste = massage utérin bimanuel (globes utérins) + ocytocine en bolus IV (5 UI lentes pour éviter l\'hypotension). Le sondage vésical est aussi réalisé (globe vésical aggrave l\'atonie) mais vient après le massage. L\'acide tranexamique est recommandé systématiquement mais en complément. La chirurgie est un recours tardif.',
        xp: 15,
      },
      {
        id: 5,
        type: 'question',
        context: 'Massage + ocytocine : les saignements persistent. Pertes maintenant à 900 mL. TA : 88/54 mmHg. FC : 118 bpm. Lisa est pâle, angoissée.',
        question: 'Devant cette HPP sévère, quelles mesures prenez-vous EN PARALLÈLE ? (la plus complète)',
        options: [
          { id: 'a', text: 'Appel du gynécologue + sulprostone IV + remplissage', correct: false },
          { id: 'b', text: 'Appel du gynécologue-obstétricien ET anesthésiste + 2 VVP + remplissage + O2 + sulprostone + bilan coagulation + RAI + CGR', correct: true },
          { id: 'c', text: 'Transfusion de CGR immédiate + appel du chirurgien', correct: false },
          { id: 'd', text: 'Misoprostol per os + sulprostone IV', correct: false },
        ],
        explanation: 'L\'HPP sévère est une URGENCE multidisciplinaire : appel immédiat obstétricien + anesthésiste-réanimateur. Actions simultanées : 2 voies veineuses périphériques court et gros calibre, remplissage (cristalloïdes), oxygénothérapie masque haute concentration, sulprostone (Nalador) IVSE 500 μg/h, bilan bio en urgence (NFS, coag, fibrinogène, groupe-RAI), commande de CGR et PFC. La sulprostone est le 2ème niveau utérotonique après échec de l\'ocytocine.',
        xp: 20,
      },
      {
        id: 6,
        type: 'question',
        context: 'Malgré la sulprostone et le remplissage, les pertes atteignent 1 500 mL. Lisa se stabilise sous traitement mais le saignement persiste.',
        question: 'Quel traitement conservateur de 2ème ligne peut être proposé avant la chirurgie ?',
        options: [
          { id: 'a', text: 'Embolisation des artères utérines (si patiente stable et plateau technique disponible)', correct: true },
          { id: 'b', text: 'Compression bimanuelle externe seule', correct: false },
          { id: 'c', text: 'Hypofibrinogénémie : transfusion de plaquettes en 1ère intention', correct: false },
          { id: 'd', text: 'Hystérectomie d\'emblée pour contrôle hémostatique', correct: false },
        ],
        explanation: 'L\'embolisation artérielle est une technique conservatrice (préserve la fertilité) qui peut être proposée si la patiente est stable hémodynamiquement et si le plateau technique est disponible. Alternatives chirurgicales conservatrices : ligature des artères utérines (technique de O\'Leary), plicature de l\'utérus (Blinit B-Lynch). L\'hystérectomie d\'hémostase est le dernier recours. L\'acide tranexamique (Exacyl) 1g IV sur 10 min doit avoir été administré dès le diagnostic.',
        xp: 20,
      },
    ],
  },
]

export const CATEGORY_COLORS = {
  teal: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200', dot: 'bg-teal-500', badge: 'bg-teal-100 text-teal-800' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', dot: 'bg-rose-500', badge: 'bg-rose-100 text-rose-800' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500', badge: 'bg-amber-100 text-amber-800' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', dot: 'bg-indigo-500', badge: 'bg-indigo-100 text-indigo-800' },
  red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-500', badge: 'bg-red-100 text-red-800' },
}

export const DIFFICULTY_COLORS = {
  'Facile': 'bg-emerald-100 text-emerald-800',
  'Moyen': 'bg-orange-100 text-orange-800',
  'Difficile': 'bg-red-100 text-red-800',
}
