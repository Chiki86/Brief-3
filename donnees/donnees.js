// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Conversion en kg/ha : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: null,          // texte : nom ou lieu de la parcelle
  surfaceHa: null,         // nombre : surface mesurée par drone / GPS, en hectares (ha)
  profondeurCm: null,      // nombre : épaisseur de sol analysée, en centimètres (cm)
  densiteApparente: null,  // nombre : densité apparente du sol, en t/m³
  ph: null,                // nombre : pH eau
  azote: null,             // nombre : azote disponible, en kg N/ha
  phosphore: null,         // nombre : phosphore assimilable, en kg P2O5/ha
  potassium: null,         // nombre : potassium échangeable, en kg K2O/ha
  matiereOrganique: null,  // nombre : matière organique, en %
  texture: null            // texte : une des textures de la liste ci-dessous
};

// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Valeurs INDICATIVES (ordres de grandeur, pas des références).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "mais",
    nom: "Maïs",
    nomScientifique: "Zea mays",
    rendementVise: 4,
    phMin: 5.5,
    phMax: 7.5,
    azote: 100,
    phosphore: 40,
    potassium: 70,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "riz",
    nom: "Riz",
    nomScientifique: "Oryza sativa",
    rendementVise: 4,
    phMin: 5.0,
    phMax: 7.0,
    azote: 80,
    phosphore: 30,
    potassium: 50,
    matiereOrganiqueMin: 2,
    textures: ["limoneuse", "limono-argileuse", "argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "tomate",
    nom: "Tomate",
    nomScientifique: "Solanum lycopersicum",
    rendementVise: 30,
    phMin: 6.0,
    phMax: 7.0,
    azote: 120,
    phosphore: 60,
    potassium: 150,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "banane",
    nom: "Banane",
    nomScientifique: "Musa spp.",
    rendementVise: 30,
    phMin: 5.5,
    phMax: 7.0,
    azote: 150,
    phosphore: 40,
    potassium: 300,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "manioc",
    nom: "Manioc",
    nomScientifique: "Manihot esculenta",
    rendementVise: 10.9,             // t/ha racines fraîches : rendement obtenu avec engrais NPK à Yamoussoukro (Séry, 2017, ch. 9.5.4)
    phMin: 4,                        // pH toléré : 4 à 7,5 (Séry, 2017, ch. 1.3, d'après Silvestre et Arraudeau, 1983)
    phMax: 7.5,
    phOptimum: 5.5,                  // pH optimum cité dans la thèse
    azote: 60,                       // ⚠ besoins N-P-K NON donnés dans la thèse : valeurs indicatives, à sourcer
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 1.5,        // ⚠ non donné dans la thèse : valeur indicative
    textures: ["sableuse", "sablo-limoneuse"], // thèse : « sablo-limoneuse ou argilo-sableuse » ; « argilo-sableuse » n'est pas dans la liste du brief
    pluviometrieMm: [1000, 2000],    // pluviométrie annuelle jugée satisfaisante (Séry, 2017, ch. 1.3)
    aVerifier: true,                 // pH et texture viennent de la thèse ; N-P-K et matière organique restent à sourcer
    source: "Séry Drolet J.-M. (2017), thèse INP-HB, ch. 1.3 (pH, texture, pluviométrie) et ch. 9.5.4 (rendement)"
  },
  {
    id: "piment",
    nom: "Piment",
    nomScientifique: "Capsicum annuum",
    rendementVise: 10,
    phMin: 5.5,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 100,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "igname",
    nom: "Igname",
    nomScientifique: "Dioscorea spp.",
    rendementVise: 15,
    phMin: 5.5,
    phMax: 7.0,
    azote: 80,
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "arachide",
    nom: "Arachide",
    nomScientifique: "Arachis hypogaea",
    rendementVise: 2,
    phMin: 5.5,
    phMax: 7.0,
    azote: 20,
    phosphore: 40,
    potassium: 40,
    matiereOrganiqueMin: 1.5,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "soja",
    nom: "Soja",
    nomScientifique: "Glycine max",
    rendementVise: 2,
    phMin: 5.5,
    phMax: 7.0,
    azote: 20,
    phosphore: 40,
    potassium: 60,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "gombo",
    nom: "Gombo",
    nomScientifique: "Abelmoschus esculentus",
    rendementVise: 8,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 80,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "aubergine",
    nom: "Aubergine",
    nomScientifique: "Solanum melongena",
    rendementVise: 25,
    phMin: 5.5,
    phMax: 6.8,
    azote: 120,
    phosphore: 60,
    potassium: 120,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "patate-douce",
    nom: "Patate douce",
    nomScientifique: "Ipomoea batatas",
    rendementVise: 12,
    phMin: 5.5,
    phMax: 6.5,
    azote: 60,
    phosphore: 30,
    potassium: 120,
    matiereOrganiqueMin: 2,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "ananas",
    nom: "Ananas",
    nomScientifique: "Ananas comosus",
    rendementVise: 40,
    phMin: 4.5,
    phMax: 6.0,
    azote: 200,
    phosphore: 40,
    potassium: 300,
    matiereOrganiqueMin: 2,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "oignon",
    nom: "Oignon",
    nomScientifique: "Allium cepa",
    rendementVise: 20,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 100,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "concombre",
    nom: "Concombre",
    nomScientifique: "Cucumis sativus",
    rendementVise: 25,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 60,
    potassium: 120,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "lippia",
    nom: "Lippia multiflora",
    nomScientifique: "Lippia multiflora",
    rendementVise: null,             // pas de rendement en t/ha publié (voir donneesExperimentales.lippia)
    phMin: 5.6,                      // pH observé sur le site : 5,6 à 6,3 ; l'article dit « moyennement acide ou neutre » (neutre ≈ 7) : bornes déduites
    phMax: 7,
    azote: null,                     // besoins nutritionnels NON étudiés : l'article demande des études complémentaires
    phosphore: null,
    potassium: null,
    matiereOrganiqueMin: null,       // non donné
    textures: ["sableuse", "sablo-limoneuse"], // article : « sableuse ou sablo-argileuse » ; « sablo-argileuse » n'est pas dans la liste du brief
    aVerifier: true,
    source: "Alui et al. (2011), J. Appl. Biosci. 38 : 2592-2601, ferralsols de Yamoussoukro"
  }
];

// =========================================================
// DONNÉES EXTRAITES DES ÉTUDES SUR LES PARCELLES DE L'INP-HB (Yamoussoukro)
//   [A] Alui et al. (2011), J. Appl. Biosci. 38 : 2592-2601
//   [S] Séry Drolet J.-M. (2017), thèse INP-HB (manioc et mycorhizes)
// Valeurs recopiées telles que publiées. Elles servent de RÉFÉRENCE : vos propres
// résultats (fosse, laboratoire) vont dans analyseSol, en kg/ha.
// =========================================================

const referenceSolINPHB = {
  // [S] Tableau 26 : parcelle expérimentale de la ferme ESA, INP-HB
  sery2017FermeINPHB: {
    phEau: 6.43,
    carbonePourcent: 0.77,
    azoteTotalPourcent: 0.08,
    matiereOrganiquePourcent: 1.32,
    phosphoreAssimilablePpm: 21,     // la thèse le juge « très pauvre »
    calciumCmolKg: 0.748,
    magnesiumCmolKg: 0.48,
    potassiumCmolKg: 0.08,
    sodiumCmolKg: 0.034,
    tauxSaturationBasesPourcent: 6.4
    // CEC volontairement non reprise : le tableau 26 donne la même valeur que le
    // phosphore assimilable (21), probablement une erreur de copie dans la thèse.
  },

  // [S] Tableau 19 : moyenne de la zone de Yamoussoukro (champs de manioc)
  sery2017ZoneYamoussoukro: {
    phEau: 6.25,
    carbonePourcent: 1.22,
    azoteTotalPourcent: 0.14,
    matiereOrganiquePourcent: 2.11,
    argilePourcent: 5.21,
    limonFinPourcent: 22.73,
    limonGrossierPourcent: 13.66,
    sableGrossierPourcent: 29.26,
    sableFinPourcent: 29.13,
    phosphoreTotalPpm: 223.67,
    phosphoreAssimilablePpm: 20.06,
    calciumCmolKg: 1.65,
    magnesiumCmolKg: 0.52,
    potassiumCmolKg: 0.17,
    cecCmolKg: 9.7,
    tauxSaturationBasesPourcent: 29.48
  },

  // [S] Tableau 7 : quatre sites de Yamoussoukro (moyennes)
  sery2017SitesYamoussoukro: {
    logbakro1: { phEau: 6.28, matiereOrganiquePourcent: 2.49, phosphoreAssimilablePpm: 17.86, potassiumCmolKg: 0.16, cecCmolKg: 9.48,   argilePourcent: 2.485, limonPourcent: 33.53, sablePourcent: 63.97 },
    logbakro2: { phEau: 5.77, matiereOrganiquePourcent: 1.61, phosphoreAssimilablePpm: 20.95, potassiumCmolKg: 0.28, cecCmolKg: 7.52,   argilePourcent: 6.37,  limonPourcent: 39.57, sablePourcent: 54.0 },
    ceman:     { phEau: 6.39, matiereOrganiquePourcent: 2.75, phosphoreAssimilablePpm: 19.52, potassiumCmolKg: 0.102, cecCmolKg: 14.747, argilePourcent: 6.6,   limonPourcent: 36.73, sablePourcent: 56.62 },
    zambakro:  { phEau: 6.56, matiereOrganiquePourcent: 1.62, phosphoreAssimilablePpm: 21.9,  potassiumCmolKg: 0.17, cecCmolKg: 7.04,   argilePourcent: 5.3,   limonPourcent: 35.72, sablePourcent: 58.91 }
    // limonPourcent et sablePourcent = sommes (fin + grossier) calculées à partir du tableau 7.
  },

  // [A] Tableau 1 : sol du site de l'INP-HB, trois profondeurs (valeurs publiées ;
  // l'article indique g/kg pour la granulométrie, la somme (~89) suggère des %).
  alui2011INPHB: {
    texture: "sablo-argileuse à argilo-sableuse (selon l'article)",
    origine: "altération d'un granite à biotite et muscovite ; ferralsol",
    profondeurs: {
      "0-20 cm":  { argile: 26.2, limonFin: 5.4,  limonGrossier: 4.75, sableFin: 15.5, sableGrossier: 37.5, phosphoreTotalMgKg: 221.33, matiereOrganique: 0.60, phEau: 6.0, caCmolKg: 0.48, mgCmolKg: 0.6,  kCmolKg: 1.38, cecCmolKg: 6.8 },
      "20-40 cm": { argile: 26.4, limonFin: 8.7,  limonGrossier: 5.6,  sableFin: 27.8, sableGrossier: 31.6, phosphoreTotalMgKg: 224,    matiereOrganique: 0.67, phEau: 5.9, caCmolKg: 0.37, mgCmolKg: 0.11, kCmolKg: 0.83, cecCmolKg: 5.4 },
      "40-60 cm": { argile: 28.7, limonFin: 13,   limonGrossier: 7.4,  sableFin: 23.5, sableGrossier: 29.4, phosphoreTotalMgKg: 178,    matiereOrganique: 1.58, phEau: 6.3, caCmolKg: 0.34, mgCmolKg: 0.37, kCmolKg: 0.60, cecCmolKg: 5.2 }
    },
    climat: { pluviometrieMmParAn: [900, 1100], temperatureMoyenneC: 26 }
  }
};

// Données d'essais au champ (pour les rapports ; non utilisées par l'outil de recommandation)
const donneesExperimentales = {
  manioc: {
    source: "Séry (2017), tableaux 9, 10 et ch. 9.5.4",
    densitePlantsParHa: 10000,       // 1 m x 1 m (tableau 9)
    // Dose par plant (tableau 10). La thèse ne précise pas si c'est l'élément pur (N, P2O5, K2O)
    // ou le produit commercial : ne pas la convertir en kg/ha sans le vérifier.
    doseEngraisParPlant: { azoteG: 15, phosphoreG: 10, chlorureDePotassiumG: 25 },
    rendementsTHa: {
      yamoussoukro: { temoin: 8.02, complexeCMA: 9.4, mykepro: 9.5, npk: 10.9 },
      duokro:       { temoin: 8.21, complexeCMA: 9.81, acaulosporaColombiana: 9.58, npk: 11.38 }
    },
    rendementMoyenCoteIvoireTHa: 6.7, // FAO 2013 (tableau 1 de la thèse)
    rendementMoyenMondeTHa: 12.84,
    teneursFeuillesPourcentMS: { azote: [3.43, 4.41], phosphore: [0.133, 0.16], potassium: [0.696, 0.87] } // tableau 31 : teneurs dans les feuilles, pas des besoins
  },
  lippia: {
    source: "Alui et al. (2011), tableaux 3 et 4",
    densitePiedsParHa: 10000,        // 1 m x 1 m
    tauxSurviePourcent: { morphotype1Graines: 92.98, morphotype2Graines: 95.27 },
    productionFeuillesParPlantG: {   // meilleurs modes de multiplication
      morphotype1Souches: { frais: 45.66, sec: 41.09 },
      morphotype2PepiniereBoutures: { frais: 235.33, sec: 211.8 }
    },
    hauteurMorphotype2Cm: [121.36, 134.31] // après 6 mois
  }
};

// ===== CONVERSIONS EN kg/ha =====
// Masse de terre d'un hectare, en tonnes : 10 000 m² x profondeur (m) x densité apparente (t/m³).
// profondeurCm et densiteApparente sont à MESURER sur votre parcelle : les études ne les donnent pas.
function masseTerreTonnesParHa(profondeurCm, densiteApparente) {
  return 10000 * (profondeurCm / 100) * densiteApparente;
}

// mg/kg (ppm) -> kg/ha. Exemple : P assimilable 21 ppm sur 20 cm avec d = 1,3 -> 54,6 kg P/ha.
function mgParKgVersKgHa(mgParKg, profondeurCm, densiteApparente) {
  return mgParKg * masseTerreTonnesParHa(profondeurCm, densiteApparente) / 1000;
}

// % -> kg/ha (1 % = 10 000 mg/kg), par exemple pour l'azote total.
function pourcentVersKgHa(pourcent, profondeurCm, densiteApparente) {
  return mgParKgVersKgHa(pourcent * 10000, profondeurCm, densiteApparente);
}

// Phosphore (P) -> P2O5 : x 2,291. Potassium échangeable (cmol/kg) -> mg K/kg : x 391, puis K -> K2O : x 1,205.
function pVersP2O5(kgP) { return kgP * 2.291; }
function kCmolKgVersK2OKgHa(cmolParKg, profondeurCm, densiteApparente) {
  return mgParKgVersKgHa(cmolParKg * 391, profondeurCm, densiteApparente) * 1.205;
}
