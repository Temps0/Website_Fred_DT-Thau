/**
 * The CAP TRANSITION programmes for companies and for local authorities, from the client's
 * decks (docs/Cap_Transition_PME_V1, docs/Cap_Transition_Territoire_V1). The students'
 * programme lives in cap-transition-etudiants.ts and its modules in src/content/modules.
 * Prices are not published on the site.
 */

export interface ProgrammeStake {
  title: string;
  text?: string;
}

export interface ProgrammeModule {
  title: string;
  /** What participants can do afterwards, when the source gives it. */
  objective?: string;
  points: string[];
  /** Public information the Qualiopi framework asks for (prerequisites, methods…). */
  details?: { term: string; value: string }[];
}

export interface Programme {
  /** Audience id, as in audiences.ts: also the anchor of the section. */
  audienceId: string;
  name: string;
  promise: string;
  /** Who takes part in the sessions. */
  participants: string;
  /** Heading of the three reasons below. */
  stakesTitle: string;
  /** Why the audience should get involved: three reasons. */
  stakes: ProgrammeStake[];
  /** A statement from the client's deck, set beside the reasons. */
  quote?: string;
  /**
   * The three modules of 3 hours, in order. Give an objective or details to all of a
   * programme's modules or to none: side by side, the cards share their rows.
   */
  modules: ProgrammeModule[];
}

export const pmeProgramme: Programme = {
  audienceId: 'pme',
  name: 'CAP TRANSITION PME',
  promise:
    'Sensibiliser, former et accompagner les TPE et PME vers la transition écologique et la sobriété.',
  participants: 'Dirigeants et équipes des TPE et PME du Bassin de Thau.',
  stakesTitle: 'Pourquoi engager sa PME',
  stakes: [
    {
      title: 'Sobriété et réduction des coûts',
      text: 'Repérer les économies d’énergie et de ressources à gain rapide, et protéger les marges face à la hausse durable des coûts.',
    },
    {
      title: 'Conformité et exigences climat',
      text: 'Anticiper la réglementation (CSRD, décret tertiaire, bilans carbone) et répondre aux critères RSE des donneurs d’ordres et des banques.',
    },
    {
      title: 'Attractivité et ancrage local',
      text: 'Mobiliser les équipes autour d’un projet engagé, valoriser la marque employeur et affirmer son rôle d’acteur responsable du territoire.',
    },
  ],
  modules: [
    {
      title: 'Comprendre les enjeux du dérèglement climatique pour son entreprise',
      points: [
        'Les fondamentaux du climat : effet de serre, changement climatique et limites planétaires',
        'Les impacts sur l’entreprise : risques physiques, évolution des coûts et exigences réglementaires',
        'Les enjeux du territoire : ressource en eau, biodiversité et vulnérabilité du Bassin de Thau',
        'Du constat à l’action : identifier ses enjeux prioritaires et définir ses trois premières actions',
      ],
    },
    {
      title: 'Construire sa stratégie de transition écologique',
      points: [
        'Diagnostic de départ : cartographie des activités, des impacts et des dépendances aux ressources',
        'Identification des priorités : empreinte carbone, consommations d’énergie et gestion des déchets',
        'Feuille de route : objectifs réalistes, actions ciblées et calendrier',
        'Mobilisation et pilotage : impliquer les équipes, suivre les indicateurs et ajuster le plan',
      ],
    },
    {
      title: 'Sobriété énergétique : réduire ses consommations sans dégrader son activité',
      points: [
        'Cartographie des consommations : électricité, combustibles et carburants',
        'Économies rapides à coût nul ou faible : écogestes, réglages d’usage et entretien des équipements',
        'Actions sur les équipements : chauffage, climatisation, éclairage et procédés professionnels',
        'Plan d’action énergie : hiérarchiser les investissements selon leur temps de retour',
      ],
    },
  ],
};

export const territoryProgramme: Programme = {
  audienceId: 'collectivites',
  name: 'CAP TRANSITION Territoire',
  promise:
    'Sensibiliser, outiller et engager les collectivités et associations du Bassin de Thau dans la transition écologique.',
  participants: 'Élus, agents territoriaux, dirigeants et bénévoles associatifs.',
  stakesTitle: 'Pourquoi engager sa collectivité ou son association',
  stakes: [
    {
      title: 'Cadre réglementaire et obligations',
      text: 'Répondre aux exigences applicables aux acteurs publics et associatifs : PCAET, CRTE, ZAN, loi AGEC, SPASER.',
    },
    {
      title: 'Résilience du territoire et sobriété',
      text: 'Anticiper les vulnérabilités locales (eau, submersion, biodiversité lagunaire) et réduire durablement les consommations d’énergie.',
    },
    {
      title: 'Mobilisation citoyenne et ancrage',
      text: 'Créer une dynamique collective avec les élus, les agents, les citoyens, les bénévoles et les partenaires du territoire.',
    },
  ],
  modules: [
    {
      title: 'Comprendre la vulnérabilité et les enjeux du territoire',
      points: [
        'Fondamentaux du climat et limites planétaires à l’échelle locale',
        'Vulnérabilités du Bassin de Thau : eau, biodiversité, submersion',
        'Cadre réglementaire : PCAET, CRTE, ZAN, loi AGEC',
        'Atelier : cartographie des vulnérabilités et trois leviers d’action',
      ],
    },
    {
      title: 'Co-construire la démarche et mobiliser les acteurs',
      points: [
        'Diagnostic partagé : pratiques actuelles et dépendances',
        'Gouvernance : mobiliser élus, agents, citoyens et bénévoles',
        'Feuille de route locale : objectifs, calendrier et indicateurs',
        'Financements : ADEME, Région Occitanie, Agence de l’eau',
      ],
    },
    {
      title: 'Sobriété, ressources et éco-responsabilité opérationnelle',
      points: [
        'Sobriété énergétique des bâtiments publics et associatifs',
        'Commande publique et achats éco-responsables (SPASER)',
        'Gestion raisonnée de l’eau et réduction des déchets',
        'Établissement d’un plan d’action d’urgence à faible coût',
      ],
    },
  ],
};
