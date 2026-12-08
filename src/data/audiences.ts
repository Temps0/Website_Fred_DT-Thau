import type { IconName } from '../lib/icons';

/**
 * The three audiences of the CAP TRANSITION programmes, with the wording of the client's
 * catalogue (docs/V1 Ntebook Synthèse catalogue). A no-break space ties "&" to the word
 * before it, so it never stands alone at the start of a line.
 */

export interface Audience {
  /** Anchor on the programmes page. */
  id: string;
  name: string;
  icon: IconName;
  summary: string;
}

export const audiences: Audience[] = [
  {
    id: 'ecoles',
    name: 'Écoles, universités\u00a0& CFA',
    icon: 'graduation-cap',
    summary: 'Programme « CAP TRANSITION Étudiants » : donner les clés de l’action en entreprise.',
  },
  {
    id: 'pme',
    name: 'TPE / PME',
    icon: 'building-complex',
    summary: 'Engager les collaborateurs dans une stratégie RSE pragmatique.',
  },
  {
    id: 'collectivites',
    name: 'Collectivités\u00a0& associations',
    icon: 'users-round-collaboration',
    summary: 'Sensibiliser et structurer l’action territoriale et grand public.',
  },
];

/** Delivery modes listed in the catalogue, for every audience. */
export const modalities: { icon: IconName; label: string }[] = [
  { icon: 'monitor', label: 'Présentiel ou distanciel' },
  { icon: 'users', label: 'Inter ou intra-entreprise' },
];
