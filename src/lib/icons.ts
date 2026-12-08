/**
 * Pictograms used on the site, from Lucide (ISC licence, lucide-static). Only the icons
 * imported here end up in the build: add an import to use a new one.
 */
import briefcase from 'lucide-static/icons/briefcase.svg?raw';
import buildingComplex from 'lucide-static/icons/building-complex.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import clock from 'lucide-static/icons/clock.svg?raw';
import doorOpen from 'lucide-static/icons/door-open.svg?raw';
import footprints from 'lucide-static/icons/footprints.svg?raw';
import graduationCap from 'lucide-static/icons/graduation-cap.svg?raw';
import handshake from 'lucide-static/icons/handshake.svg?raw';
import mail from 'lucide-static/icons/mail.svg?raw';
import mapPin from 'lucide-static/icons/map-pin.svg?raw';
import monitor from 'lucide-static/icons/monitor.svg?raw';
import phone from 'lucide-static/icons/phone.svg?raw';
import slidersHorizontal from 'lucide-static/icons/sliders-horizontal.svg?raw';
import thermometerSun from 'lucide-static/icons/thermometer-sun.svg?raw';
import users from 'lucide-static/icons/users.svg?raw';
import usersRoundCollaboration from 'lucide-static/icons/users-round-collaboration.svg?raw';

export const icons = {
  briefcase,
  'building-complex': buildingComplex,
  check,
  clock,
  'door-open': doorOpen,
  footprints,
  'graduation-cap': graduationCap,
  handshake,
  mail,
  'map-pin': mapPin,
  monitor,
  phone,
  'sliders-horizontal': slidersHorizontal,
  'thermometer-sun': thermometerSun,
  'users-round-collaboration': usersRoundCollaboration,
  users,
} as const;

export type IconName = keyof typeof icons;
