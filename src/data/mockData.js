// Données fictives réalistes pour les tests
export const MEETINGS = [
  {
    id: 1,
    title: "Revue Sprint Q1 — Équipe Produit",
    date: "2026-03-01",
    time: "09:00",
    duration: "1h 45min",
    participants: ["Sophie Martin", "Karim Benali", "Léa Rousseau", "Thomas Andrieu"],
    tags: ["sprint", "produit", "Q1"],
    status: "completed",
    summary:
      "Discussion autour des objectifs du Q1. Validation du roadmap produit et arbitrages sur les priorités fonctionnelles. Décision de reporter le module Analytics SDK au prochain sprint.",
    keyDecisions: [
      "Report du module Analytics SDK au Sprint 8",
      "Validation du nouveau design system pour mobile",
      "Budget Q1 validé à 87 000€",
    ],
    sentiment: "positif",
  },
  {
    id: 2,
    title: "Kickoff Projet NeoBridge",
    date: "2026-02-28",
    time: "14:30",
    duration: "2h 10min",
    participants: ["Marc Duval", "Anais Petit", "Romain Leclerc", "Sophie Martin", "David Kim"],
    tags: ["kickoff", "client", "stratégie"],
    status: "completed",
    summary:
      "Lancement officiel du projet NeoBridge. Présentation des enjeux business, des livrables attendus et de l'équipe projet. Accord sur la méthodologie Agile avec sprints de 2 semaines.",
    keyDecisions: [
      "Adoption de la méthodologie Agile Scrum",
      "Livraison MVP prévue pour le 15 avril 2026",
      "Réunions hebdomadaires tous les lundi à 9h",
    ],
    sentiment: "excellent",
  },
  {
    id: 3,
    title: "Comité Sécurité & Conformité RGPD",
    date: "2026-02-25",
    time: "11:00",
    duration: "55min",
    participants: ["Claire Morin", "Fabien Garnier", "Yasmine Touati"],
    tags: ["sécurité", "RGPD", "conformité"],
    status: "completed",
    summary:
      "Audit des pratiques de collecte de données utilisateurs. Identification de 3 zones à risque dans le module d'inscription. Plan d'action défini pour mise en conformité avant fin mars.",
    keyDecisions: [
      "Anonymisation des logs de connexion sous 30 jours",
      "Audit externe programmé pour le 20 mars 2026",
      "Mise à jour de la politique de confidentialité",
    ],
    sentiment: "neutre",
  },
  {
    id: 4,
    title: "Point OKR Trimestriel — Direction",
    date: "2026-03-03",
    time: "16:00",
    duration: "1h 20min",
    participants: ["Sophie Martin", "Marc Duval", "Claire Morin", "Karim Benali"],
    tags: ["OKR", "stratégie", "direction"],
    status: "ongoing",
    summary: "Revue des OKR du trimestre. Analyse des métriques clés et réajustement des objectifs.",
    keyDecisions: [],
    sentiment: "positif",
  },
];

export const TASKS = [
  {
    id: 1,
    title: "Mettre à jour la politique de confidentialité RGPD",
    meetingId: 3,
    meetingTitle: "Comité Sécurité & Conformité RGPD",
    assignee: "Claire Morin",
    dueDate: "2026-03-20",
    priority: "high",
    done: false,
    description: "Réviser et publier la nouvelle politique de confidentialité en conformité avec les recommandations de l'audit.",
  },
  {
    id: 2,
    title: "Implémenter l'anonymisation des logs de connexion",
    meetingId: 3,
    meetingTitle: "Comité Sécurité & Conformité RGPD",
    assignee: "Fabien Garnier",
    dueDate: "2026-03-15",
    priority: "high",
    done: false,
    description: "Développer le pipeline d'anonymisation automatique des logs après 30 jours de rétention.",
  },
  {
    id: 3,
    title: "Planifier l'audit externe de sécurité",
    meetingId: 3,
    meetingTitle: "Comité Sécurité & Conformité RGPD",
    assignee: "Yasmine Touati",
    dueDate: "2026-03-10",
    priority: "medium",
    done: true,
    description: "Contacter les prestataires et confirmer la date d'audit avant le 10 mars.",
  },
  {
    id: 4,
    title: "Reporter la démo Analytics SDK à l'équipe",
    meetingId: 1,
    meetingTitle: "Revue Sprint Q1 — Équipe Produit",
    assignee: "Léa Rousseau",
    dueDate: "2026-03-08",
    priority: "medium",
    done: true,
    description: "Envoyer un email récapitulatif du report et préparer les slides pour le Sprint 8.",
  },
  {
    id: 5,
    title: "Valider le design system mobile avec UI/UX",
    meetingId: 1,
    meetingTitle: "Revue Sprint Q1 — Équipe Produit",
    assignee: "Thomas Andrieu",
    dueDate: "2026-03-12",
    priority: "medium",
    done: false,
    description: "Organiser un atelier design avec l'équipe UX pour valider les composants mobile.",
  },
  {
    id: 6,
    title: "Rédiger la charte projet NeoBridge",
    meetingId: 2,
    meetingTitle: "Kickoff Projet NeoBridge",
    assignee: "Marc Duval",
    dueDate: "2026-03-07",
    priority: "high",
    done: false,
    description: "Documenter les objectifs, livrables, équipes et jalons du projet dans Confluence.",
  },
  {
    id: 7,
    title: "Créer le board Jira pour NeoBridge",
    meetingId: 2,
    meetingTitle: "Kickoff Projet NeoBridge",
    assignee: "Romain Leclerc",
    dueDate: "2026-03-06",
    priority: "low",
    done: true,
    description: "Configurer le projet Jira avec les workflows Scrum et inviter toute l'équipe.",
  },
];

export const TRANSCRIPTS = {
  1: [
    { id: 1, time: "09:02", speaker: "Sophie Martin", text: "Bonjour à tous, démarrons cette revue de sprint. Karim, peux-tu nous faire le point sur les indicateurs de la semaine dernière ?" },
    { id: 2, time: "09:04", speaker: "Karim Benali", text: "Bien sûr. On a livré 87% des user stories planifiées. La vélocité est stable à 42 points. Le principal blocage reste l'intégration de l'API externe pour le module Analytics." },
    { id: 3, time: "09:07", speaker: "Léa Rousseau", text: "Sur l'Analytics SDK, j'ai eu un retour du fournisseur hier. Les changements de leur API vont nécessiter 3 jours de dev supplémentaires minimum." },
    { id: 4, time: "09:09", speaker: "Thomas Andrieu", text: "Du coup, est-ce qu'on arbitre pour reporter ça au Sprint 8 ? On a déjà beaucoup de charge avec le design system mobile." },
    { id: 5, time: "09:11", speaker: "Sophie Martin", text: "Je suis d'accord. Votons pour le report. Tout le monde est pour ? Parfait. Léa, tu informes l'équipe par email." },
    { id: 6, time: "09:14", speaker: "Karim Benali", text: "Concernant le budget Q1, on est à 73 000€ engagés sur 87 000€ validés. On devrait terminer dans les clous si on n'a pas d'imprévus majeurs." },
    { id: 7, time: "09:18", speaker: "Sophie Martin", text: "Très bien. Thomas, où en est-on avec le design system mobile ?" },
    { id: 8, time: "09:20", speaker: "Thomas Andrieu", text: "Les composants core sont à 80%. Il me faut une session de validation avec l'équipe UX cette semaine pour les composants avancés." },
    { id: 9, time: "09:28", speaker: "Sophie Martin", text: "Je te bloque un créneau mercredi 14h. On clôture cette réunion. Bon travail à tous. N'oubliez pas le stand-up demain à 9h30." },
  ],
  2: [
    { id: 1, time: "14:32", speaker: "Marc Duval", text: "Bienvenue à tous pour le lancement officiel du projet NeoBridge. Je suis Marc, je serai votre chef de projet tout au long de cette aventure." },
    { id: 2, time: "14:35", speaker: "Anais Petit", text: "Bonjour, Anaïs du côté client. On est très enthousiastes à l'idée de travailler avec votre équipe. Nos attentes sont élevées mais je suis confiante." },
    { id: 3, time: "14:38", speaker: "Marc Duval", text: "Pour résumer les enjeux : NeoBridge doit permettre à vos équipes d'accéder à un hub centralisé de données inter-systèmes. Le MVP visé pour le 15 avril inclut les 5 connecteurs prioritaires." },
    { id: 4, time: "14:45", speaker: "Romain Leclerc", text: "Du côté technique, on va travailler avec une architecture microservices sur Kubernetes. Je configure le board Jira cette semaine." },
    { id: 5, time: "14:52", speaker: "David Kim", text: "Pour la partie design, on a déjà des wireframes pour les 3 interfaces principales. Je peux partager le Figma en fin de réunion." },
    { id: 6, time: "15:10", speaker: "Marc Duval", text: "Parfait. On valide donc : sprints de 2 semaines, réunions lundi 9h, MVP le 15 avril. Quelqu'un a des questions ?" },
    { id: 7, time: "15:18", speaker: "Anais Petit", text: "Une question sur la gouvernance des données. Qui aura accès aux tableaux de bord en temps réel ?" },
    { id: 8, time: "15:22", speaker: "Marc Duval", text: "On définira les rôles et permissions lors du Sprint 1. Je l'ajoute à notre backlog comme user story prioritaire." },
  ],
};

export const AI_CONVERSATIONS = [
  {
    id: "ai-1",
    role: "assistant",
    content: "Bonjour ! Je suis MeetSync AI, votre assistant de réunion intelligent. J'ai analysé vos 4 dernières réunions. Que souhaitez-vous savoir ?",
    time: "10:00",
  },
  {
    id: "ai-2",
    role: "user",
    content: "Quels sont les points critiques identifiés cette semaine ?",
    time: "10:01",
  },
  {
    id: "ai-3",
    role: "assistant",
    content: `D'après l'analyse de vos réunions récentes, j'ai identifié **3 points critiques** :

**1. 🔒 Conformité RGPD urgente** — Le comité sécurité a identifié des zones à risque. 2 tâches à haute priorité sont en attente (deadline : 15-20 mars).

**2. ⚡ Blocage technique Analytics SDK** — Le report au Sprint 8 crée un risque pour les OKR Q1. Il faudra réévaluer la dépendance avec le fournisseur.

**3. 📋 Charte NeoBridge non finalisée** — Tâche critique non commencée (assignée à Marc Duval, deadline : 7 mars). Risque de désalignement équipe.

Voulez-vous que je génère un plan d'action prioritaire ?`,
    time: "10:01",
  },
];

export const WIKI_ARTICLES = [
  {
    id: 1,
    title: "Guide d'utilisation MeetSync",
    category: "Démarrage",
    content: `## Comment démarrer avec MeetSync

MeetSync vous permet de gérer vos réunions de A à Z. Commencez par créer votre première réunion depuis l'onglet **Accueil**, puis uploadez une transcription ou textez directement votre résumé.

### Fonctionnalités principales
- **Transcription** : Importez ou dictez votre transcription de réunion
- **Analyse IA** : L'assistant analyse automatiquement les points clés et décisions
- **Tâches** : Les action items sont extraits automatiquement
- **Compte rendu** : Générez un PDF professionnel en un clic

### Raccourcis clavier
- \`Ctrl+N\` : Nouvelle réunion
- \`Ctrl+P\` : Imprimer le compte rendu
- \`Ctrl+S\` : Sauvegarder
`,
    tags: ["guide", "démarrage"],
    updatedAt: "2026-02-20",
  },
  {
    id: 2,
    title: "Bonnes pratiques pour des réunions efficaces",
    category: "Méthodologie",
    content: `## Les 5 règles d'or de la réunion productive

**1. L'ordre du jour est obligatoire** — Envoyez-le 24h avant. Une réunion sans agenda est une réunion qui dérive.

**2. La règle des 3 décisions** — Chaque réunion doit aboutir à au moins 3 décisions actionnables.

**3. Limitez les participants** — Idéalement entre 4 et 7 personnes. Au-delà, cela devient une conférence.

**4. Le time-boxing** — Allouez un temps précis à chaque point et respectez-le.

**5. Le compte rendu en 24h** — Un compte rendu non envoyé dans les 24h suivant la réunion perd 60% de sa valeur.`,
    tags: ["méthodologie", "productivité"],
    updatedAt: "2026-02-15",
  },
  {
    id: 3,
    title: "Glossaire des termes MeetSync",
    category: "Référence",
    content: `## Glossaire

**Action Item** : Tâche concrète assignée à une personne suite à une réunion, avec deadline.

**Compte rendu** : Document formel résumant les décisions, actions et participants d'une réunion.

**OKR** (Objectives and Key Results) : Cadre de fixation d'objectifs liant ambitions stratégiques et mesures concrètes.

**Sprint** : Période de travail itérative de 1 à 4 semaines en méthodologie Agile.

**Sentiment Analysis** : Analyse automatique par IA du ton émotionnel d'une réunion (positif, neutre, négatif).

**Transcription** : Retranscription textuelle fidèle des échanges oraux d'une réunion.`,
    tags: ["glossaire", "référence"],
    updatedAt: "2026-01-30",
  },
  {
    id: 4,
    title: "Intégrations disponibles",
    category: "Technique",
    content: `## Connectez MeetSync à vos outils

MeetSync s'intègre nativement avec les outils de votre écosystème :

### Communication
- **Microsoft Teams** — Import automatique des transcriptions
- **Zoom** — Récupération des enregistrements
- **Google Meet** — Synchronisation du calendrier

### Gestion de projet
- **Jira** — Création automatique de tickets depuis les action items
- **Notion** — Export des comptes rendus
- **Trello** — Création de cartes depuis les tâches

### Productivité
- **Google Calendar / Outlook** — Synchronisation des réunions
- **Slack** — Notifications de résumés post-réunion`,
    tags: ["intégrations", "technique"],
    updatedAt: "2026-02-28",
  },
];
