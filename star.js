// Commentaires STAR du petit bonhomme (Situation, Tâche, Action, Résultat), lus par mascotte.js.
// Chaque entrée : 4 bulles [français, anglais], dans l'ordre S, T, A, R. Le libellé est ajouté par mascotte.js.
// Clés : expériences (début du titre), missions (id m-x), projets (id p-x).
// « à vérifier » : résultat rédigé sans chiffre réel, à compléter ou corriger avant publication.
window.STAR = {
  // ---- Expériences ----
  'Yaka Farm': [
    ['Une vingtaine de membres, un projet agricole… et des tableurs partout !', 'About twenty members, one farming project… and spreadsheets everywhere!'],
    ['Leur offrir un outil commun, fiable, qui marche même au fond du champ.', 'Give them one shared, reliable tool that works even out in the field.'],
    ['Besoins cadrés, app conçue, et bascule depuis Excel en douceur.', 'Needs framed, app designed, and a gentle move away from Excel.'],
    ['Un seul outil, les mêmes chiffres pour tous. La suite en mission A !', 'One tool, the same numbers for everyone. More in mission A!'] // à vérifier : app en production ? nombre d'utilisateurs actifs ?
  ],
  'Colas Digital Solutions': [
    ['Stage Data Analyst dans l’équipe BI de la Direction Data & IA. Grosse aventure !', 'Data Analyst internship in the BI team, Data & AI department. Big adventure!'],
    ['Faire vivre les produits BI, du besoin métier jusqu’au rapport.', 'Run BI products end to end, from business need to report.'],
    ['Gouvernance Power BI, CI/CD, modèle sémantique, migration, pipelines Azure… en sprints Agile !', 'Power BI governance, CI/CD, semantic model, migration, Azure pipelines… in Agile sprints!'],
    ['Cinq chantiers livrés : on les déroule en missions B à F !', 'Five workstreams delivered: let’s walk through missions B to F!'] // à vérifier
  ],
  'DrNIKO': [
    ['Choisir une IA médicale au feeling ? Pas terrible…', 'Picking a medical AI on gut feeling? Not great…'],
    ['Rendre ce choix clair et défendable.', 'Make that choice clear and defensible.'],
    ['Besoins cadrés, critères posés, benchmarks et grilles de notation.', 'Needs framed, criteria set, benchmarks and scoring grids.'],
    ['Des recommandations limpides, pour les techs comme pour les non-techs !', 'Crystal-clear recommendations, for techies and non-techies alike!']
  ],

  // ---- Missions ----
  'm-a': [
    ['Apports, achats, ventes, stocks… tout vivait dans des tableurs partagés.', 'Inputs, purchases, sales, stock… everything lived in shared spreadsheets.'],
    ['Tout réunir dans un seul outil, même sans réseau sur le terrain.', 'Bring it all into one tool, even with no signal in the field.'],
    ['Rôles cadrés, app installable sur Firebase, règles de gestion intégrées, import Excel contrôlé.', 'Roles framed, installable app on Firebase, business rules built in, checked Excel import.'],
    ['Historique gardé et plus de débat : tout le monde lit les mêmes chiffres !', 'History kept and no more arguments: everyone reads the same numbers!'] // à vérifier : nombre de membres embarqués ?
  ],
  'm-b': [
    ['Une revue Power BI dépendait de qui la faisait. Pas idéal !', 'A Power BI review depended on who did it. Not ideal!'],
    ['Rendre les revues cohérentes, explicables et traçables.', 'Make reviews consistent, explainable and traceable.'],
    ['59 règles posées, et un prototype Python / PowerShell qui lit les métadonnées PBIP / TMDL.', '59 rules written down, plus a Python / PowerShell prototype reading PBIP / TMDL metadata.'],
    ['OK, KO ou NA, preuve à l’appui : on sait enfin quoi corriger, et pourquoi !', 'OK, KO or NA, with evidence: now you know what to fix, and why!'] // à vérifier : nombre de rapports audités ?
  ],
  'm-c': [
    ['Des évolutions BI patientaient dans plusieurs environnements… sans que personne ne le voie.', 'BI changes sat waiting across environments… and nobody could see it.'],
    ['Voir d’un coup d’œil les Pull Requests en attente, et depuis quand.', 'Spot pending Pull Requests at a glance, and how long they’ve waited.'],
    ['API Azure DevOps dans Power Query, fenêtres 48 h / semaine en DAX, drill-through.', 'Azure DevOps API in Power Query, 48 h / week windows in DAX, drill-through.'],
    ['Les retards sautent aux yeux avant de bloquer une livraison !', 'Delays jump out before they block a release!'] // à vérifier : adopté par combien d'équipes ?
  ],
  'm-d': [
    ['Une filiale voulait analyser ses facteurs d’émission carbone.', 'A subsidiary wanted to analyse its carbon emission factors.'],
    ['Les ajouter au modèle partagé… sans rien casser !', 'Add them to the shared model… without breaking anything!'],
    ['Nouvelle dimension, clés uniques et orphelines contrôlées, noms FR / EN, RLS vérifiée.', 'New dimension, unique and orphan keys checked, FR / EN names, RLS verified.'],
    ['Le carbone en libre-service, dans un modèle toujours stable et sécurisé. Beau projet !', 'Carbon in self-service, in a model still stable and secure. A great project!']
  ],
  'm-e': [
    ['Le datalake a fait peau neuve sous un rapport déjà en service.', 'The data lake got a makeover under a report already in use.'],
    ['Tout rebrancher sans que les utilisateurs voient la différence.', 'Reconnect everything without users noticing a thing.'],
    ['Requêtes natives Databricks avec query folding, paramètres centralisés, tests avant / après.', 'Native Databricks queries with query folding, central parameters, before / after tests.'],
    ['Mêmes chiffres, validés par les tests de non-régression. Migration réussie !', 'Same numbers, confirmed by regression tests. Migration done!']
  ],
  'm-f': [
    ['Des données brutes sur Azure, pas encore prêtes pour l’analyse.', 'Raw data on Azure, not yet ready for analysis.'],
    ['Les faire grimper jusqu’aux couches prêtes à l’emploi, contrôlées à chaque marche.', 'Lift it up to ready-to-use layers, checked at every step.'],
    ['Data Factory pour l’ingestion, Databricks en PySpark / Scala : Bronze, Silver, Gold !', 'Data Factory for ingestion, Databricks in PySpark / Scala: Bronze, Silver, Gold!'],
    ['Des couches Gold fiables et documentées, suivies dans Azure DevOps.', 'Reliable, documented Gold layers, tracked in Azure DevOps.'] // à vérifier : volumes ou nombre de sources ?
  ],
  'm-g': [
    ['Des clients comparaient des IA médicales sans critères communs.', 'Clients compared medical AIs with no shared criteria.'],
    ['Les aider à choisir avec de vrais critères, pas à l’instinct.', 'Help them choose with real criteria, not instinct.'],
    ['Cadrage, critères d’évaluation, benchmarks et grilles de notation.', 'Framing, evaluation criteria, benchmarks and scoring grids.'],
    ['Des recommandations argumentées, claires pour chaque public. Très enrichissant !', 'Well-argued recommendations, clear for every audience. Very rewarding!']
  ],

  // ---- Projets ----
  'p-datasentinel': [
    ['Un pipeline peut tourner au vert… et sortir des chiffres faux !', 'A pipeline can go green… and still output wrong numbers!'],
    ['Rendre ces pièges visibles, traçables et faciles à traiter.', 'Make those traps visible, traceable and easy to handle.'],
    ['Règles qualité et quarantaine en PySpark / Delta, lineage, incidents MTTD / MTTR, et un agent enquêteur.', 'Quality rules and quarantine in PySpark / Delta, lineage, MTTD / MTTR incidents, and a detective agent.'],
    ['87 tests et une CI : chaque anomalie piégée est retrouvée, et rejouer ne casse rien !', '87 tests and CI: every planted anomaly is caught, and reruns break nothing!']
  ],
  'p-fhir': [
    ['Des mesures de tension arrivent en continu, au format FHIR.', 'Blood-pressure readings stream in nonstop, as FHIR.'],
    ['Repérer les alertes en temps réel, au milieu des mesures normales.', 'Catch alerts in real time among the normal readings.'],
    ['Python, routage Kafka, alertes dans Elasticsearch et Kibana, le tout sous Docker.', 'Python, Kafka routing, alerts in Elasticsearch and Kibana, all on Docker.'],
    ['Les normales filent aux archives, les 4 cas d’alerte s’affichent dans Kibana !', 'Normal readings go to the archive, the 4 alert cases pop up in Kibana!']
  ],
  'p-classicmodels': [
    ['Un grossiste de maquettes veut booster ses ventes.', 'A scale-model wholesaler wants to boost sales.'],
    ['Trouver ce qui rapporte vraiment : produits, clients, pays, saisons.', 'Find what really pays: products, customers, countries, seasons.'],
    ['Plein de SQL (jointures, CA par commande), puis un dashboard Power BI.', 'Lots of SQL (joins, revenue per order), then a Power BI dashboard.'],
    ['Les marchés stars repérés (USA, Espagne) et des recos concrètes à la clé !', 'Star markets found (USA, Spain) and concrete recommendations to boot!']
  ],
  'p-roadsafe': [
    ['Chicago, 2024 : 112 056 accidents de la route.', 'Chicago, 2024: 112,056 road crashes.'],
    ['Comprendre ce qui les rend plus fréquents, et surtout plus graves.', 'Understand what makes them more frequent, and above all more severe.'],
    ['Collecte API, qualité tracée par flags, tests statistiques, régression logistique, carte Folium.', 'API collection, flag-based quality, statistical tests, logistic regression, Folium map.'],
    ['Avec un piéton, un accident est environ 8 fois plus souvent grave. Tout est sur Streamlit !', 'With a pedestrian involved, a crash is about 8 times more likely to be severe. All on Streamlit!']
  ],
  'p-dansmarue': [
    ['Paris, 2025 : environ 225 000 signalements citoyens !', 'Paris, 2025: about 225,000 citizen reports!'],
    ['Savoir où, quoi, et par quoi commencer.', 'Know where, what, and where to start.'],
    ['Rapport Power BI : carte par arrondissement, types d’anomalies, tendance mensuelle, canaux.', 'Power BI report: map by district, issue types, monthly trend, channels.'],
    ['Les points chauds sautent aux yeux : de quoi organiser les tournées terrain.', 'Hotspots jump out: enough to plan field rounds.']
  ],
  'p-arbres': [
    ['Des données de plantation d’arbres perdues dans un fichier Excel.', 'Tree-planting data lost in an Excel file.'],
    ['Les rendre lisibles pour suivre la reforestation.', 'Make it readable to follow reforestation.'],
    ['Un rapport Power BI : une vue de synthèse et des filtres pour fouiller.', 'A Power BI report: a summary view and slicers to dig in.'],
    ['Les projets qui font pousser le plus d’arbres se repèrent en un clic !', 'The projects growing the most trees stand out in one click!']
  ],
  'p-loreal': [
    ['L’Oréal, 2019-2023 : cinq exercices, Covid compris.', 'L’Oréal, 2019-2023: five years, Covid included.'],
    ['Décortiquer sa performance financière.', 'Break down its financial performance.'],
    ['États financiers, emplois-ressources et ratios (ROE, ROA, gearing, liquidité), en binôme.', 'Statements, sources and uses of funds, ratios (ROE, ROA, gearing, liquidity), as a pair.'],
    ['Une lecture claire du choc Covid et du rebond qui a suivi.', 'A clear read of the Covid shock and the rebound that followed.']
  ],
  'p-pixelmind': [
    ['Deux images satellites, des bâtiments qui apparaissent… ou disparaissent !', 'Two satellite images, buildings that appear… or vanish!'],
    ['Détecter ces changements, puis les expliquer de façon traçable.', 'Detect those changes, then explain them traceably.'],
    ['Manifeste qualité LEVIR-CD, baselines, API, RAG avec citations, agents LangGraph et revue humaine.', 'LEVIR-CD quality manifest, baselines, API, cited RAG, LangGraph agents and human review.'],
    ['Une v0.1 de démo, et l’entraînement U-Net arrive au prochain sprint !', 'A v0.1 demo, and U-Net training lands next sprint!']
  ],
  'p-transformers': [
    ['Les Transformers sont partout… mais qui sait vraiment comment ils marchent ?', 'Transformers are everywhere… but who really knows how they work?'],
    ['Relier la théorie de l’attention à un vrai résumé en français.', 'Link attention theory to a real French summary.'],
    ['BARThez pré-entraîné et exploration de la cross-attention, en binôme.', 'Pretrained BARThez and cross-attention exploration, as a pair.'],
    ['Des résumés notés par ROUGE, BERTScore et taux de compression. La boîte noire s’ouvre !', 'Summaries scored with ROUGE, BERTScore and compression ratio. The black box opens up!']
  ],
  'p-films': [
    ['Un grand catalogue de films, avec synopsis, budgets et recettes.', 'A big film catalogue, with synopses, budgets and revenue.'],
    ['Découvrir les thèmes des synopsis et ce qui va avec le box-office.', 'Uncover synopsis themes and what goes with box-office success.'],
    ['Word2Vec skip-gram, PCA / t-SNE, K-Means, puis régression linéaire et Random Forest.', 'Word2Vec skip-gram, PCA / t-SNE, K-Means, then linear regression and Random Forest.'],
    ['Des univers thématiques bien nets, et un modèle sur le log des recettes. Moteur !', 'Clear-cut thematic worlds, and a model on log revenue. Action!']
  ],
  'p-segmentation': [
    ['Une banque veut mieux connaître ses demandeurs de prêt.', 'A bank wants to know its loan applicants better.'],
    ['Faire apparaître des profils de risque et de comportement.', 'Bring out risk and behaviour profiles.'],
    ['Variables financières créées (DTI, capacité d’épargne), ACP puis clustering.', 'Financial features built (DTI, savings capacity), PCA, then clustering.'],
    ['Des segments prêts à servir pour cibler les offres et ajuster l’octroi.', 'Ready-to-use segments to target offers and adjust lending.']
  ],
  'p-emotional': [
    ['Lire une émotion sur un visage, en direct depuis la webcam !', 'Read an emotion on a face, live from the webcam!'],
    ['Construire l’app pas à pas, en maîtrisant chaque notion.', 'Build the app step by step, mastering each concept.'],
    ['Détection de visage et traitement d’images avec OpenCV et NumPy.', 'Face detection and image processing with OpenCV and NumPy.'],
    ['En cours : chaque brique est validée avant d’entrer dans l’app. Souriez !', 'In progress: each block is validated before it goes in. Smile!']
  ],
  'p-flashcards': [
    ['SQL, DAX, M, PySpark, Scala… ça s’entretient tous les jours !', 'SQL, DAX, M, PySpark, Scala… they need daily practice!'],
    ['Avoir un outil de révision au quotidien, même hors ligne.', 'Have a daily revision tool, even offline.'],
    ['Une PWA sans dépendance, avec répétition espacée SM-2.', 'A dependency-free PWA with SM-2 spaced repetition.'],
    ['592 cartes, du débutant au pro, et je m’en sers tous les jours !', '592 cards, beginner to pro, and I use it every day!'] // à vérifier : usage quotidien
  ],
  'p-pagerank': [
    ['PageRank classe les pages web… mais comment, concrètement ?', 'PageRank ranks web pages… but how, exactly?'],
    ['Passer de la théorie à un vrai site.', 'Go from theory to a real website.'],
    ['Graphe aléatoire, puis crawl en douceur d’un site universitaire avec NetworkX.', 'Random graph, then a gentle crawl of a university site with NetworkX.'],
    ['21 pages, 199 liens : les pages du menu raflent la mise, comme prévu !', '21 pages, 199 links: menu pages take the lead, as expected!']
  ],
  'p-huffman': [
    ['Combien d’information un texte porte-t-il vraiment ?', 'How much information does a text really carry?'],
    ['La mesurer, puis compresser au plus près de la limite.', 'Measure it, then compress as close to the limit as possible.'],
    ['Entropie de Shannon, puis codage de Huffman avec une file de priorité.', 'Shannon entropy, then Huffman coding with a priority queue.'],
    ['4,59 bits par caractère pour une entropie de 4,58 : on frôle la borne !', '4.59 bits per character against an entropy of 4.58: right at the bound!']
  ],
  'p-crypto': [
    ['La cryptographie à clé publique protège nos messages tous les jours.', 'Public-key cryptography protects our messages every day.'],
    ['La comprendre en la codant soi-même.', 'Understand it by coding it yourself.'],
    ['Diffie-Hellman, RSA et ECDSA en Python pur, sans bibliothèque crypto.', 'Diffie-Hellman, RSA and ECDSA in pure Python, no crypto library.'],
    ['Les trois briques marchent de bout en bout. Pour apprendre, pas pour la banque !', 'All three work end to end. For learning, not for your bank!']
  ]
};
