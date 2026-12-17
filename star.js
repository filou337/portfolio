// Ce que raconte le petit bonhomme sur chaque bloc, lu par mascotte.js.
// Chaque entrée : 4 bulles [français, anglais] qui s'enchaînent comme un récit :
// le contexte, ce qu'il fallait faire, ce que j'ai fait, ce que ça a donné (et ce que j'en ai appris).
// Clés : expériences (début du titre), missions (id m-x), projets (id p-x).
// « à vérifier » : résultat ou apprentissage rédigé sans confirmation, à corriger avant publication.
window.STAR = {
  // ---- Expériences ----
  'Yaka Farm': [
    ['Chez Yaka Farm, une vingtaine de membres jonglaient avec des tableurs partagés !', 'At Yaka Farm, about twenty members were juggling shared spreadsheets!'],
    ['Il leur fallait un outil commun, qui marche même au fond du champ.', 'They needed one shared tool that works even out in the field.'],
    ['Alors j’ai cadré leurs besoins, conçu l’app et accompagné la bascule depuis Excel.', 'So I framed their needs, designed the app and guided the move off Excel.'],
    ['Aujourd’hui tout le monde lit les mêmes chiffres. J’y apprends l’accompagnement au changement !', 'Now everyone reads the same numbers. It’s teaching me change management!'] // à vérifier : app en production ? nombre d'utilisateurs actifs ?
  ],
  'Colas Digital Solutions': [
    ['Chez Colas Digital Solutions, j’ai rejoint l’équipe BI de la Direction Data & IA.', 'At Colas Digital Solutions, I joined the BI team in the Data & AI department.'],
    ['Mon rôle : faire vivre les produits BI, du besoin métier jusqu’au rapport.', 'My job: run BI products end to end, from business need to report.'],
    ['J’ai touché à tout : gouvernance Power BI, CI/CD, modèle sémantique, migration, pipelines Azure.', 'I touched everything: Power BI governance, CI/CD, semantic model, migration, Azure pipelines.'],
    ['Cinq chantiers en sprints Agile : j’y ai appris la BI à grande échelle ! Tout est en missions B à F.', 'Five workstreams in Agile sprints: that’s where I learned BI at scale! See missions B to F.'] // à vérifier
  ],
  'DrNIKO': [
    ['Chez DrNIKO, des clients devaient choisir une IA médicale… souvent au feeling.', 'At DrNIKO, clients had to pick a medical AI… often on gut feeling.'],
    ['Mon défi : rendre ce choix clair et défendable.', 'My challenge: make that choice clear and defensible.'],
    ['J’ai cadré leurs besoins, posé des critères et monté benchmarks et grilles de notation.', 'I framed their needs, set criteria and built benchmarks and scoring grids.'],
    ['Résultat : des recos limpides, et j’ai appris à parler aussi bien aux techs qu’aux non-techs !', 'The result: crystal-clear recommendations, and I learned to talk to techies and non-techies alike!']
  ],

  // ---- Missions ----
  'm-a': [
    ['Sur le terrain, apports, achats, ventes et stocks vivaient dans des tableurs.', 'In the field, inputs, purchases, sales and stock lived in spreadsheets.'],
    ['Il fallait tout réunir dans un seul outil, même sans réseau.', 'Everything had to come together in one tool, even with no signal.'],
    ['J’ai cadré les rôles, codé une app installable sur Firebase et importé les fichiers Excel avec contrôle.', 'I framed the roles, built an installable app on Firebase and imported the Excel files with checks.'],
    ['Plus de débat sur les chiffres ! Et j’ai appris qu’une règle de gestion écrite évite bien des disputes.', 'No more arguing over numbers! And I learned a written business rule prevents many disputes.'] // à vérifier : nombre de membres embarqués ?
  ],
  'm-b': [
    ['Ici, une revue Power BI dépendait de qui la faisait. Pas idéal !', 'Here, a Power BI review depended on who did it. Not ideal!'],
    ['On m’a demandé de rendre ces revues cohérentes et traçables.', 'I was asked to make those reviews consistent and traceable.'],
    ['J’ai posé 59 règles, puis codé un prototype Python / PowerShell qui lit les métadonnées PBIP / TMDL.', 'I wrote down 59 rules, then built a Python / PowerShell prototype that reads PBIP / TMDL metadata.'],
    ['Chaque règle sort OK, KO ou NA avec sa preuve. Auditer Power BI, c’était passionnant !', 'Each rule returns OK, KO or NA with evidence. Auditing Power BI was fascinating!'] // à vérifier : nombre de rapports audités ?
  ],
  'm-c': [
    ['Des évolutions BI patientaient dans plusieurs environnements… sans que personne ne le voie.', 'BI changes sat waiting across environments… and nobody could see it.'],
    ['Il fallait repérer d’un coup d’œil les Pull Requests en attente.', 'We needed to spot pending Pull Requests at a glance.'],
    ['J’ai branché l’API Azure DevOps dans Power Query et calé des fenêtres 48 h / semaine en DAX.', 'I plugged the Azure DevOps API into Power Query and set 48 h / week windows in DAX.'],
    ['Maintenant les retards sautent aux yeux, et les équipes BI avancent ensemble. Top !', 'Now delays jump out, and BI teams move forward together. Great!'] // à vérifier : adopté par combien d'équipes ?
  ],
  'm-d': [
    ['Une filiale voulait analyser ses facteurs d’émission carbone.', 'A subsidiary wanted to analyse its carbon emission factors.'],
    ['Ma mission : les ajouter au modèle partagé… sans rien casser !', 'My mission: add them to the shared model… without breaking anything!'],
    ['J’ai créé la dimension, contrôlé les clés, soigné les noms FR / EN et vérifié la RLS.', 'I built the dimension, checked the keys, polished FR / EN names and verified RLS.'],
    ['Le carbone se pilote en libre-service. Mesurer le carbone, quel beau projet utile !', 'Carbon is now self-service. Measuring carbon: such a useful project!']
  ],
  'm-e': [
    ['Le datalake a fait peau neuve sous un rapport déjà en service.', 'The data lake got a makeover under a report already in use.'],
    ['Je devais tout rebrancher sans que les utilisateurs voient la différence.', 'I had to reconnect everything without users noticing a thing.'],
    ['J’ai écrit des requêtes natives Databricks avec query folding et testé avant / après.', 'I wrote native Databricks queries with query folding and tested before / after.'],
    ['Mêmes chiffres, zéro surprise : une migration réussie, j’en suis fier !', 'Same numbers, zero surprises: a successful migration, I’m proud of it!']
  ],
  'm-f': [
    ['Sur Azure, des données brutes attendaient de devenir utiles.', 'On Azure, raw data was waiting to become useful.'],
    ['Il fallait les faire grimper jusqu’à des couches prêtes pour l’analyse.', 'It had to climb up to analysis-ready layers.'],
    ['J’ai orchestré l’ingestion avec Data Factory et transformé en PySpark / Scala sur Databricks.', 'I orchestrated ingestion with Data Factory and transformed in PySpark / Scala on Databricks.'],
    ['Bronze, Silver, Gold, contrôlés à chaque marche : j’adore construire ça !', 'Bronze, Silver, Gold, checked at every step: I love building this!'] // à vérifier : volumes ou nombre de sources ?
  ],
  'm-g': [
    ['Des clients comparaient des IA médicales sans critères communs.', 'Clients compared medical AIs with no shared criteria.'],
    ['Je devais les aider à choisir avec de vrais critères, pas à l’instinct.', 'I had to help them choose with real criteria, not instinct.'],
    ['J’ai défini les critères, mené les benchmarks et rempli les grilles de notation.', 'I defined the criteria, ran the benchmarks and filled in the scoring grids.'],
    ['Des recos solides, bien expliquées. Aider à bien choisir, c’était très enrichissant !', 'Solid, well-explained recommendations. Helping people choose well was very rewarding!']
  ],

  // ---- Projets ----
  'p-datasentinel': [
    ['Tu savais qu’un pipeline peut tourner au vert… et sortir des chiffres faux ?', 'Did you know a pipeline can go green… and still output wrong numbers?'],
    ['Avec DataSentinel, je voulais rendre ces pièges visibles et traçables.', 'With DataSentinel, I wanted to make those traps visible and traceable.'],
    ['J’ai codé règles qualité et quarantaine en PySpark / Delta, le lineage, le suivi d’incidents et un agent enquêteur.', 'I built quality rules and quarantine in PySpark / Delta, lineage, incident tracking and a detective agent.'],
    ['87 tests plus tard, chaque anomalie piégée est retrouvée. La DataOps, j’adore !', '87 tests later, every planted anomaly gets caught. I love DataOps!']
  ],
  'p-fhir': [
    ['Imagine des mesures de tension qui arrivent en continu, au format FHIR.', 'Picture blood-pressure readings streaming in nonstop, as FHIR.'],
    ['En binôme, on devait repérer les alertes en temps réel.', 'As a pair, we had to catch alerts in real time.'],
    ['On a monté le producteur et le consommateur Python, le routage Kafka, et Elasticsearch avec Kibana.', 'We built the Python producer and consumer, Kafka routing, and Elasticsearch with Kibana.'],
    ['Les 4 cas d’alerte s’affichent dans Kibana. Mon premier vrai pipeline streaming !', 'The 4 alert cases pop up in Kibana. My first real streaming pipeline!'] // à vérifier : premier pipeline streaming ?
  ],
  'p-classicmodels': [
    ['Un grossiste de maquettes voulait booster ses ventes.', 'A scale-model wholesaler wanted to boost sales.'],
    ['Mon job : trouver ce qui rapporte vraiment, produits, clients, pays, saisons.', 'My job: find what really pays off, products, customers, countries, seasons.'],
    ['J’ai sorti beaucoup de SQL, puis un dashboard Power BI.', 'I wrote a lot of SQL, then a Power BI dashboard.'],
    ['Les marchés stars sont sortis (USA, Espagne), avec des recos concrètes. Le SQL, mon langage préféré !', 'Star markets came out (USA, Spain), with concrete recommendations. SQL, my favourite language!']
  ],
  'p-roadsafe': [
    ['Chicago, 2024 : 112 056 accidents de la route. Ça fait réfléchir…', 'Chicago, 2024: 112,056 road crashes. Food for thought…'],
    ['Je voulais comprendre ce qui les rend plus graves.', 'I wanted to understand what makes them more severe.'],
    ['Collecte par API, qualité tracée, tests statistiques, régression logistique et carte.', 'API collection, traceable quality, statistical tests, logistic regression and a map.'],
    ['Avec un piéton, c’est environ 8 fois plus souvent grave. Et j’ai appris à raisonner en taux, pas en volumes !', 'With a pedestrian, it’s about 8 times more often severe. And I learned to think in rates, not volumes!']
  ],
  'p-dansmarue': [
    ['Paris, 2025 : environ 225 000 signalements citoyens !', 'Paris, 2025: about 225,000 citizen reports!'],
    ['L’idée : savoir où, quoi, et par quoi commencer.', 'The idea: know where, what, and where to start.'],
    ['J’ai construit un rapport Power BI avec carte par arrondissement, types d’anomalies et tendance mensuelle.', 'I built a Power BI report with a district map, issue types and a monthly trend.'],
    ['Les points chauds sautent aux yeux. Power BI, mon fidèle compagnon !', 'Hotspots jump right out. Power BI, my trusty sidekick!']
  ],
  'p-arbres': [
    ['Des données de plantation d’arbres perdues dans un fichier Excel…', 'Tree-planting data lost in an Excel file…'],
    ['Il fallait les rendre lisibles pour suivre la reforestation.', 'It had to become readable to follow reforestation.'],
    ['J’ai monté un rapport Power BI avec une vue de synthèse et des filtres pour fouiller.', 'I built a Power BI report with a summary view and slicers to dig in.'],
    ['Les projets qui plantent le plus se repèrent en un clic. Des données qui font pousser des arbres !', 'The biggest planting projects stand out in one click. Data that grows trees!']
  ],
  'p-loreal': [
    ['L’Oréal, de 2019 à 2023 : cinq exercices, Covid compris.', 'L’Oréal, 2019 to 2023: five years, Covid included.'],
    ['En binôme, on a décortiqué sa performance financière.', 'As a pair, we broke down its financial performance.'],
    ['États financiers, emplois-ressources et ratios : ROE, ROA, gearing, liquidité.', 'Statements, sources and uses of funds, and ratios: ROE, ROA, gearing, liquidity.'],
    ['Une lecture claire du choc Covid et du rebond. La finance raconte aussi des histoires !', 'A clear read of the Covid shock and the rebound. Finance tells stories too!']
  ],
  'p-pixelmind': [
    ['Deux images satellites, et des bâtiments qui apparaissent… ou disparaissent !', 'Two satellite images, and buildings that appear… or vanish!'],
    ['Avec Pixelmind, je veux détecter ces changements et les expliquer.', 'With Pixelmind, I want to detect those changes and explain them.'],
    ['Pour l’instant : qualité des données, baselines, API, RAG avec citations et agents LangGraph.', 'So far: data quality, baselines, API, cited RAG and LangGraph agents.'],
    ['C’est une v0.1, et l’entraînement U-Net arrive au prochain sprint. Affaire à suivre !', 'It’s a v0.1, and U-Net training lands next sprint. Stay tuned!']
  ],
  'p-transformers': [
    ['Les Transformers sont partout… mais qui sait vraiment comment ils marchent ?', 'Transformers are everywhere… but who really knows how they work?'],
    ['En binôme, on a voulu relier la théorie de l’attention à un vrai résumé en français.', 'As a pair, we linked attention theory to a real French summary.'],
    ['On a fait tourner BARThez et observé sa cross-attention.', 'We ran BARThez and watched its cross-attention.'],
    ['Résumés notés par ROUGE et BERTScore : la boîte noire s’entrouvre !', 'Summaries scored with ROUGE and BERTScore: the black box opens up!']
  ],
  'p-films': [
    ['Un grand catalogue de films, avec synopsis, budgets et recettes.', 'A big film catalogue, with synopses, budgets and revenue.'],
    ['Je voulais découvrir les thèmes des synopsis et ce qui va avec le box-office.', 'I wanted to uncover synopsis themes and what goes with box-office success.'],
    ['J’ai entraîné un Word2Vec, puis PCA, t-SNE, K-Means et des modèles de régression.', 'I trained a Word2Vec, then PCA, t-SNE, K-Means and regression models.'],
    ['Des univers thématiques bien nets en sont sortis. Silence, on analyse !', 'Clear-cut thematic worlds came out. Quiet on set, we’re analysing!']
  ],
  'p-segmentation': [
    ['Une banque voulait mieux connaître ses demandeurs de prêt.', 'A bank wanted to know its loan applicants better.'],
    ['Il fallait faire apparaître des profils de risque et de comportement.', 'Risk and behaviour profiles had to emerge.'],
    ['J’ai créé des variables financières (DTI, capacité d’épargne), puis ACP et clustering.', 'I built financial features (DTI, savings capacity), then PCA and clustering.'],
    ['Des segments prêts à servir pour cibler les offres. Chaque client a son profil !', 'Ready-to-use segments to target offers. Every customer has a profile!']
  ],
  'p-emotional': [
    ['Et si la webcam pouvait lire une émotion sur un visage ?', 'What if the webcam could read an emotion on a face?'],
    ['Avec Emotional Lab, je construis ça pas à pas.', 'With Emotional Lab, I’m building that step by step.'],
    ['Détection de visage et traitement d’images avec OpenCV et NumPy, une brique à la fois.', 'Face detection and image processing with OpenCV and NumPy, one block at a time.'],
    ['C’est en cours, et j’apprends chaque notion avant de l’intégrer. Souriez !', 'It’s in progress, and I learn each concept before adding it. Smile!']
  ],
  'p-flashcards': [
    ['SQL, DAX, M, PySpark, Scala… ça s’entretient tous les jours !', 'SQL, DAX, M, PySpark, Scala… they need daily practice!'],
    ['Je voulais un outil de révision au quotidien, même hors ligne.', 'I wanted a daily revision tool, even offline.'],
    ['Alors j’ai codé une PWA sans dépendance, avec répétition espacée SM-2.', 'So I built a dependency-free PWA with SM-2 spaced repetition.'],
    ['592 cartes du débutant au pro, et je m’en sers tous les jours !', '592 cards from beginner to pro, and I use it every day!'] // à vérifier : usage quotidien
  ],
  'p-pagerank': [
    ['PageRank classe les pages web… mais comment, concrètement ?', 'PageRank ranks web pages… but how, exactly?'],
    ['Je voulais passer de la théorie à un vrai site.', 'I wanted to go from theory to a real website.'],
    ['Graphe aléatoire d’abord, puis crawl en douceur d’un site universitaire avec NetworkX.', 'A random graph first, then a gentle crawl of a university site with NetworkX.'],
    ['21 pages, 199 liens : les pages du menu raflent la mise, comme prévu !', '21 pages, 199 links: menu pages take the lead, as expected!']
  ],
  'p-huffman': [
    ['Combien d’information un texte porte-t-il vraiment ?', 'How much information does a text really carry?'],
    ['Je voulais la mesurer, puis compresser au plus près de la limite.', 'I wanted to measure it, then compress as close to the limit as possible.'],
    ['Entropie de Shannon, puis codage de Huffman avec une file de priorité.', 'Shannon entropy, then Huffman coding with a priority queue.'],
    ['4,59 bits par caractère pour une entropie de 4,58 : on frôle la borne !', '4.59 bits per character against an entropy of 4.58: right at the bound!']
  ],
  'p-crypto': [
    ['La cryptographie à clé publique protège nos messages tous les jours.', 'Public-key cryptography protects our messages every day.'],
    ['Pour vraiment la comprendre, je l’ai codée moi-même.', 'To truly understand it, I coded it myself.'],
    ['Diffie-Hellman, RSA et ECDSA en Python pur, sans bibliothèque crypto.', 'Diffie-Hellman, RSA and ECDSA in pure Python, no crypto library.'],
    ['Les trois marchent de bout en bout. Pour apprendre, pas pour la banque !', 'All three work end to end. For learning, not for your bank!']
  ]
};
